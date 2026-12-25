import "server-only";
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { emailOTP } from "better-auth/plugins";
import { after } from "next/server";
import { firebaseConfig } from "./auth-config";
import { sendSignInCode } from "./email";
import { firebaseGoogle } from "./firebase-google";
import { linkMemberByEmail } from "./members";
import { prisma } from "./prisma";

// Set AUTH_COOKIE_DOMAIN=aea.org.in in production so the session is shared with
// subdomains (projects.aea.org.in) later. Leave it unset locally.
const cookieDomain = process.env.AUTH_COOKIE_DOMAIN;

export const auth = betterAuth({
  appName: "All Engineers Association",
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,
  database: prismaAdapter(prisma, { provider: "postgresql", transaction: true }),
  trustedOrigins: (process.env.AUTH_TRUSTED_ORIGINS ?? "")
    .split(",")
    .map((o) => o.trim())
    .filter(Boolean),
  plugins: [
    emailOTP({
      otpLength: 6,
      expiresIn: 10 * 60,
      allowedAttempts: 5,
      // Sent after responding, so response time doesn't reveal whether sending
      // worked. `after` keeps the serverless function alive until the send
      // finishes; a bare unawaited promise is frozen mid-request on Vercel.
      sendVerificationOTP({ email, otp }) {
        after(() =>
          sendSignInCode(email, otp).catch((error: unknown) => {
            console.error("Failed to send sign-in code:", error instanceof Error ? error.message : error);
          }),
        );
        return Promise.resolve();
      },
    }),
    // Google sign-in: checks Firebase's token, then starts a normal session.
    firebaseGoogle({ projectId: firebaseConfig.projectId }),
    // Lets server actions and route handlers set auth cookies. Keep it last.
    nextCookies(),
  ],
  databaseHooks: {
    user: {
      create: {
        // Someone signing in for the first time whose email matches an existing
        // member (for example one imported from the old site) gets that record.
        after: async (user) => {
          if (user.emailVerified) await linkMemberByEmail(user.id, user.email);
        },
      },
    },
  },
  advanced: cookieDomain ? { crossSubDomainCookies: { enabled: true, domain: cookieDomain } } : undefined,
});
