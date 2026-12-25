import "server-only";
import type { BetterAuthPlugin } from "better-auth";
import { APIError, createAuthEndpoint } from "better-auth/api";
import { setSessionCookie } from "better-auth/cookies";
import { handleOAuthUserInfo } from "better-auth/oauth2";
import { createRemoteJWKSet, jwtVerify, type JWTPayload } from "jose";
import * as z from "zod";

// Google sign-in goes through Firebase: the browser signs in with Firebase's Google
// popup and sends us the Firebase ID token. We check it here and give the person a
// normal Better Auth session, so everything after sign-in (sessions, member linking)
// is the same as for email codes. Firebase keeps no session of its own.

// Google's public keys for Firebase ID tokens (cached by jose).
const firebaseKeys = createRemoteJWKSet(
  new URL("https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com"),
);

/** Only accept tokens from a sign-in that just happened, not an old token replayed. */
const MAX_SIGN_IN_AGE_SECONDS = 5 * 60;

interface FirebaseClaims extends JWTPayload {
  email?: string;
  email_verified?: boolean;
  name?: string;
  picture?: string;
  auth_time?: number;
  firebase?: {
    sign_in_provider?: string;
    identities?: Record<string, string[] | undefined>;
  };
}

/** Checks a Firebase ID token the way Firebase documents it. Returns its claims. */
async function verifyFirebaseIdToken(token: string, projectId: string): Promise<FirebaseClaims> {
  const { payload } = await jwtVerify<FirebaseClaims>(token, firebaseKeys, {
    issuer: `https://securetoken.google.com/${projectId}`,
    audience: projectId,
    algorithms: ["RS256"],
  });
  const now = Math.floor(Date.now() / 1000);
  if (!payload.sub) throw new Error("token has no subject");
  if (!payload.auth_time || payload.auth_time > now + 60) throw new Error("bad auth_time");
  if (now - payload.auth_time > MAX_SIGN_IN_AGE_SECONDS) throw new Error("sign-in is too old");
  return payload;
}

export function firebaseGoogle(options: { projectId: string | undefined }) {
  return {
    id: "firebase-google",
    endpoints: {
      signInFirebaseGoogle: createAuthEndpoint(
        "/sign-in/firebase-google",
        { method: "POST", body: z.object({ idToken: z.string().min(1).max(4096) }) },
        async (ctx) => {
          if (!options.projectId) {
            throw new APIError("NOT_FOUND", { message: "Google sign-in isn't set up." });
          }

          // Only this site (and trusted origins) may exchange tokens for a session.
          const origin = ctx.headers?.get("origin");
          if (!origin || !ctx.context.isTrustedOrigin(origin)) {
            throw new APIError("FORBIDDEN", { message: "Untrusted origin." });
          }

          let claims: FirebaseClaims;
          try {
            claims = await verifyFirebaseIdToken(ctx.body.idToken, options.projectId);
          } catch {
            throw new APIError("UNAUTHORIZED", { message: "Google sign-in failed. Please try again." });
          }

          const googleId = claims.firebase?.identities?.["google.com"]?.[0];
          if (claims.firebase?.sign_in_provider !== "google.com" || !googleId) {
            throw new APIError("UNAUTHORIZED", { message: "Please sign in with Google." });
          }
          if (!claims.email || claims.email_verified !== true) {
            throw new APIError("UNAUTHORIZED", { message: "Your Google account's email isn't verified." });
          }

          // Same path Better Auth uses for its own Google sign-in: finds the account,
          // links it to an existing user with the same email, or creates a new user.
          const result = await handleOAuthUserInfo(ctx, {
            userInfo: {
              id: googleId,
              email: claims.email,
              emailVerified: true,
              name: claims.name ?? "",
              image: claims.picture ?? null,
            },
            account: { providerId: "google", accountId: googleId },
            isTrustedProvider: true,
            source: { method: "oauth", oauth: { providerId: "google" } },
          });
          if (result.error || !result.data) {
            throw new APIError("UNAUTHORIZED", { message: "Google sign-in failed. Please try again." });
          }

          await setSessionCookie(ctx, result.data);
          return ctx.json({ ok: true });
        },
      ),
    },
  } satisfies BetterAuthPlugin;
}
