import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { getMemberForUser } from "@/lib/members";

/** The signed-in visitor's membership, or `member: null` if they haven't joined yet. */
export async function GET() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return Response.json({ error: "Not signed in." }, { status: 401 });

  const member = await getMemberForUser(session.user);
  return Response.json({ email: session.user.email, member });
}
