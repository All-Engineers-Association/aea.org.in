import { after } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { sendWelcome } from "@/lib/email";
import { MemberConflictError, MemberInputError, parseRegistration, registerMember } from "@/lib/members";

/** Join form: registers the signed-in visitor as a member and returns their AEA ID. */
export async function POST(request: Request) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return Response.json({ error: "Sign in with your email first." }, { status: 401 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Send the form as JSON." }, { status: 400 });
  }

  try {
    const input = parseRegistration(body);
    const { member, alreadyRegistered } = await registerMember(session.user, input);
    if (!alreadyRegistered) {
      const email = session.user.email;
      // Send after responding, so a slow email service doesn't hold up the form.
      after(() =>
        sendWelcome(email, member.name, member.aeaMemberId).catch((error: unknown) => {
          console.error("Failed to send welcome email:", error instanceof Error ? error.message : error);
        }),
      );
    }
    return Response.json({ member, alreadyRegistered }, { status: alreadyRegistered ? 200 : 201 });
  } catch (error) {
    if (error instanceof MemberInputError) return Response.json({ error: error.message }, { status: 400 });
    if (error instanceof MemberConflictError) return Response.json({ error: error.message }, { status: 409 });
    throw error;
  }
}
