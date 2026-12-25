import { toNextJsHandler } from "better-auth/next-js";
import { auth } from "@/lib/auth";

// Better Auth's endpoints: email codes, Google sign-in, session, sign-out.
export const { GET, POST } = toNextJsHandler(auth);
