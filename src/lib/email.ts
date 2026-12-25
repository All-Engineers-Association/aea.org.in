import "server-only";
import { Resend } from "resend";
import { signInCodeEmail, welcomeEmail, type Email } from "./email-templates";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;
const from = process.env.EMAIL_FROM ?? "All Engineers Association <no-reply@aea.org.in>";

async function send(to: string, { subject, html, text }: Email) {
  if (!resend) {
    // Local development without a Resend key: print instead of sending.
    if (process.env.NODE_ENV !== "production") {
      console.info(`\n[email] to ${to}: ${subject}\n${text}\n`);
      return;
    }
    throw new Error("RESEND_API_KEY is not set, so emails can't be sent.");
  }
  const { error } = await resend.emails.send({ from, to, subject, html, text });
  if (error) throw new Error(`Resend: ${error.message}`);
}

export async function sendSignInCode(email: string, code: string) {
  await send(email, signInCodeEmail(code));
}

export async function sendWelcome(email: string, name: string, memberId: string) {
  await send(email, welcomeEmail(name, memberId));
}
