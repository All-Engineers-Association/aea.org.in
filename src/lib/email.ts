import "server-only";
import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;
const from = process.env.EMAIL_FROM ?? "All Engineers Association <no-reply@aea.org.in>";

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

async function send(to: string, subject: string, html: string, text: string) {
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

const shell = (body: string) =>
  `<div style="font-family:Arial,sans-serif;max-width:480px;margin:auto;padding:32px;background:#070b14;color:#ffffff;border-radius:16px">${body}<p style="margin-top:32px;color:#8b93a7;font-size:12px">All Engineers Association (AEA) · Siliguri</p></div>`;

export async function sendSignInCode(email: string, code: string) {
  await send(
    email,
    `${code} is your AEA sign-in code`,
    shell(
      `<p style="margin:0 0 16px">Your AEA sign-in code:</p><p style="font-size:32px;letter-spacing:8px;font-weight:bold;color:#c6f432;margin:0 0 16px">${escapeHtml(code)}</p><p style="margin:0;color:#c3c9d6">It expires in 10 minutes. If you didn't ask for it, ignore this email.</p>`,
    ),
    `Your AEA sign-in code is ${code}. It expires in 10 minutes. If you didn't ask for it, ignore this email.`,
  );
}

export async function sendWelcome(email: string, name: string, memberId: string) {
  await send(
    email,
    `Welcome to the All Engineers Association, ${name}`,
    shell(
      `<p style="margin:0 0 16px">Hi ${escapeHtml(name)}, welcome to the All Engineers Association.</p><p style="margin:0 0 8px;color:#c3c9d6">Your member ID:</p><p style="font-size:24px;font-weight:bold;color:#c6f432;margin:0 0 16px">${escapeHtml(memberId)}</p><p style="margin:0;color:#c3c9d6">Sign in with this email address any time to see your membership.</p>`,
    ),
    `Hi ${name}, welcome to the All Engineers Association. Your member ID is ${memberId}. Sign in with this email address any time to see your membership.`,
  );
}
