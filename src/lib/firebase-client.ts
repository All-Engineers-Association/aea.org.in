"use client";

import { initializeApp, getApps } from "firebase/app";
import { GoogleAuthProvider, getAuth, signInWithPopup, signOut } from "firebase/auth";
import { firebaseConfig } from "./auth-config";

/**
 * Opens Google's sign-in popup through Firebase and returns a fresh Firebase ID token.
 * Signs out of Firebase straight away: the site's own session (Better Auth) is the
 * only one we keep. Loaded on demand by the join form.
 */
export async function getGoogleIdToken(): Promise<string> {
  const app = getApps()[0] ?? initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });
  const { user } = await signInWithPopup(auth, provider);
  try {
    return await user.getIdToken();
  } finally {
    await signOut(auth).catch(() => {});
  }
}

/** Firebase error code (e.g. "auth/popup-blocked"), if the error is one of Firebase's. */
export function firebaseErrorCode(error: unknown): string | undefined {
  if (typeof error === "object" && error !== null && "code" in error && typeof error.code === "string") return error.code;
  return undefined;
}
