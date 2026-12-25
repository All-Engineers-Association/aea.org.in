// HTML + plain-text emails. Table layout and inline styles so they render in Gmail,
// Outlook and Apple Mail. No "server-only" here, so they can be previewed outside Next.

/** Public site address for links and images (email clients can't load localhost). */
function siteUrl(): string {
  const configured = process.env.BETTER_AUTH_URL;
  if (configured && URL.canParse(configured) && !/localhost|127\.0\.0\.1/.test(configured)) return configured.replace(/\/$/, "");
  return "https://aeaorgin.vercel.app";
}

const c = {
  page: "#04070d",
  card: "#0b111e",
  panel: "#111a2c",
  line: "#1e2a42",
  text: "#ffffff",
  body: "#c3c9d6",
  muted: "#8b93a7",
  accent: "#c6f432",
  accentInk: "#070b14",
};
const font = "'Helvetica Neue',Helvetica,Arial,sans-serif";
const mono = "'SFMono-Regular',Menlo,Consolas,'Courier New',monospace";

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (ch) => `&#${ch.charCodeAt(0)};`);
}

export type Email = { subject: string; html: string; text: string };

function eyebrow(label: string) {
  return `<p style="margin:0 0 14px;font-family:${font};font-size:12px;line-height:16px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:${c.accent}">&#9679;&nbsp; ${label}</p>`;
}

function heading(textHtml: string) {
  return `<h1 style="margin:0 0 14px;font-family:${font};font-size:30px;line-height:34px;font-weight:800;letter-spacing:-0.5px;color:${c.text}">${textHtml}</h1>`;
}

function paragraph(textHtml: string, extra = "") {
  return `<p style="margin:0 0 24px;font-family:${font};font-size:16px;line-height:25px;color:${c.body};${extra}">${textHtml}</p>`;
}

function button(href: string, label: string) {
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 8px"><tr><td bgcolor="${c.accent}" style="border-radius:999px">
<a href="${href}" style="display:inline-block;padding:15px 28px;font-family:${font};font-size:16px;line-height:20px;font-weight:700;color:${c.accentInk};text-decoration:none;border-radius:999px">${label}</a>
</td></tr></table>`;
}

/** Outer page, header with logo, card body, footer. */
function layout({ preheader, body }: { preheader: string; body: string }) {
  const site = siteUrl();
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="dark">
<meta name="supported-color-schemes" content="dark">
<title>All Engineers Association</title>
</head>
<body style="margin:0;padding:0;background:${c.page};-webkit-text-size-adjust:100%">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent">${preheader}&#8199;&#65279;&#847;&#8199;&#65279;&#847;&#8199;&#65279;&#847;&#8199;&#65279;&#847;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${c.page}" style="background:${c.page}">
<tr><td align="center" style="padding:32px 12px 40px">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:520px">
    <tr><td style="padding:0 8px 24px">
      <a href="${site}" style="text-decoration:none"><img src="${site}/brand/logo-lockup.png" width="132" height="48" alt="AEA — All Engineers Association" style="display:block;border:0;height:48px;width:132px;color:${c.text};font-family:${font};font-size:16px;font-weight:700"></a>
    </td></tr>
    <tr><td bgcolor="${c.card}" style="background:${c.card};border:1px solid ${c.line};border-radius:24px;overflow:hidden">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
        <tr><td height="4" bgcolor="${c.accent}" style="height:4px;line-height:4px;font-size:0;background:${c.accent}">&nbsp;</td></tr>
        <tr><td style="padding:36px 32px 32px">${body}</td></tr>
      </table>
    </td></tr>
    <tr><td style="padding:28px 8px 0;font-family:${font};font-size:12px;line-height:19px;color:${c.muted}">
      <p style="margin:0 0 6px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:${c.body}">Unite &middot; Build &middot; Rise &middot; Lead</p>
      <p style="margin:0 0 6px">All Engineers Association (AEA) &middot; Siliguri, West Bengal</p>
      <p style="margin:0"><a href="${site}" style="color:${c.muted};text-decoration:underline">${new URL(site).host}</a> &middot; <a href="mailto:supportaeac@gmail.com" style="color:${c.muted};text-decoration:underline">supportaeac@gmail.com</a></p>
    </td></tr>
  </table>
</td></tr>
</table>
</body>
</html>`;
}

export function signInCodeEmail(code: string): Email {
  const safe = escapeHtml(code);
  const body = [
    eyebrow("Sign-in code"),
    heading("Here’s your code"),
    paragraph("Enter this code on the AEA site to finish signing in."),
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 24px"><tr>
<td align="center" bgcolor="${c.panel}" style="background:${c.panel};border:1px solid ${c.line};border-radius:16px;padding:26px 12px">
<p style="margin:0;font-family:${mono};font-size:40px;line-height:44px;font-weight:700;letter-spacing:12px;padding-left:12px;color:${c.accent}">${safe}</p>
<p style="margin:12px 0 0;font-family:${font};font-size:13px;line-height:18px;color:${c.muted}">Expires in 10 minutes</p>
</td></tr></table>`,
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td style="border-top:1px solid ${c.line};padding-top:20px;font-family:${font};font-size:14px;line-height:22px;color:${c.muted}">
Didn’t try to sign in? You can ignore this email — nobody can get in without the code. Never share it with anyone, including AEA team members.
</td></tr></table>`,
  ].join("\n");
  return {
    subject: `${code} is your AEA sign-in code`,
    html: layout({ preheader: `${code} — expires in 10 minutes.`, body }),
    text: `Your AEA sign-in code is ${code}\n\nIt expires in 10 minutes. If you didn't try to sign in, ignore this email. Never share this code with anyone.\n\nAll Engineers Association (AEA) · Siliguri, West Bengal`,
  };
}

export function welcomeEmail(name: string, memberId: string): Email {
  const site = siteUrl();
  const first = name.trim().split(/\s+/)[0] || name;
  const links = [
    { label: "Upcoming events", href: `${site}/#events` },
    { label: "Member projects", href: `${site}/#projects` },
    { label: "Meet the team", href: `${site}/#team` },
  ];
  const card = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 28px"><tr>
<td bgcolor="${c.panel}" style="background:${c.panel};border:1px solid ${c.line};border-radius:18px;padding:22px 24px">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
    <td style="font-family:${font};font-size:12px;line-height:16px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:${c.muted}">Member ID</td>
    <td align="right" style="font-family:${font};font-size:11px;line-height:16px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:${c.accent}">&#9679; Active</td>
  </tr></table>
  <p style="margin:10px 0 16px;font-family:${mono};font-size:30px;line-height:36px;font-weight:700;letter-spacing:1px;color:${c.accent}">${escapeHtml(memberId)}</p>
  <p style="margin:0;font-family:${font};font-size:12px;line-height:16px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:${c.muted}">Name</p>
  <p style="margin:4px 0 0;font-family:${font};font-size:17px;line-height:24px;font-weight:600;color:${c.text}">${escapeHtml(name)}</p>
</td></tr></table>`;
  const explore = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:28px 0 0;border-top:1px solid ${c.line}">
<tr><td style="padding:20px 0 6px;font-family:${font};font-size:12px;line-height:16px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:${c.muted}">Explore</td></tr>
${links
  .map(
    (l) =>
      `<tr><td style="padding:8px 0;font-family:${font};font-size:16px;line-height:22px"><a href="${l.href}" style="color:${c.text};text-decoration:none;font-weight:600">${l.label}&nbsp;<span style="color:${c.accent}">&rarr;</span></a></td></tr>`,
  )
  .join("\n")}
</table>`;
  const body = [
    eyebrow("You’re in"),
    heading(`Welcome to AEA, ${escapeHtml(first)}`),
    paragraph("You’re now a member of the All Engineers Association. Here’s your membership — keep your ID handy for events and projects."),
    card,
    button(`${site}/#join`, "View your membership &#8599;"),
    `<p style="margin:12px 0 0;font-family:${font};font-size:13px;line-height:20px;color:${c.muted}">Sign in with this email address any time — no password needed.</p>`,
    explore,
  ].join("\n");
  return {
    subject: `Welcome to the All Engineers Association, ${first}`,
    html: layout({ preheader: `Your member ID is ${memberId}.`, body }),
    text: `Welcome to AEA, ${first}!\n\nYou're now a member of the All Engineers Association.\nYour member ID: ${memberId}\n\nSee your membership any time by signing in with this email: ${site}/#join\n\nUpcoming events: ${site}/#events\nMember projects: ${site}/#projects\nMeet the team: ${site}/#team\n\nAll Engineers Association (AEA) · Siliguri, West Bengal`,
  };
}
