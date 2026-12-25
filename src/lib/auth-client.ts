"use client";

import { createAuthClient } from "better-auth/react";
import { emailOTPClient } from "better-auth/client/plugins";

// Talks to /api/auth on this same site. The address is given explicitly so the client
// never reads BETTER_AUTH_URL: during the build that can be Vercel's "[SENSITIVE]"
// placeholder. On the server the client is never called, so any valid URL will do.
export const authClient = createAuthClient({
  baseURL: typeof window === "undefined" ? "http://localhost" : window.location.origin,
  plugins: [emailOTPClient()],
});
