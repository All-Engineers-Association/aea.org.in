"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ClipboardEvent, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";
import type { join } from "./content";
import { SmartLink, buttonClass } from "./primitives";

type FormCopy = (typeof join)["form"];

interface Member {
  aeaMemberId: string;
  name: string;
  department: string;
  year: string;
  joinedAt: string;
}

type CardCopy = FormCopy["done"]["card"];

const sinceFormat = new Intl.DateTimeFormat("en-IN", { month: "short", year: "numeric", timeZone: "Asia/Kolkata" });

/** The member's AEA card: ID, name and details on a blueprint-grid card. */
function MemberCard({ member, copy }: { member: Member; copy: CardCopy }) {
  const details = [
    { label: copy.departmentLabel, value: member.department },
    { label: copy.yearLabel, value: member.year },
    { label: copy.sinceLabel, value: sinceFormat.format(new Date(member.joinedAt)) },
  ];
  return (
    <div className="aea-hairline aea-spot aea-member-card relative isolate flex w-full flex-col gap-8 overflow-hidden rounded-[22px] p-5 [--aea-line:rgba(255,255,255,0.16)] tab:gap-10 tab:p-7">
      <div aria-hidden="true" className="aea-card-grid pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-20 -z-10 size-72 rounded-full bg-aea-cobalt/35 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -left-16 -z-10 size-56 rounded-full bg-aea-accent/10 blur-3xl" />

      <div className="flex items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <Image src="/brand/logo-badge.png" alt="" width={40} height={40} className="size-10 shrink-0 rounded-full" />
          <div className="flex min-w-0 flex-col">
            <span className="text-[14px] leading-[1.2] font-medium text-balance text-white">{copy.org}</span>
            <span className="text-[11px] leading-[1.45] font-semibold tracking-[0.14em] text-aea-muted uppercase">{copy.kind}</span>
          </div>
        </div>
        <span className="flex shrink-0 items-center gap-2 rounded-full bg-aea-accent/10 px-3 py-1.5 text-[12px] leading-none font-semibold tracking-[0.08em] text-aea-accent uppercase">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-aea-accent shadow-[0_0_10px_2px_rgba(198,244,50,0.7)]" />
          {copy.status}
        </span>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-[11px] leading-[1.45] font-semibold tracking-[0.14em] text-aea-muted uppercase">{copy.idLabel}</span>
        <span className="font-display text-[clamp(28px,10vw,44px)] leading-none tracking-[0.02em] whitespace-nowrap text-aea-accent [text-shadow:0_0_32px_rgba(198,244,50,0.35)] tab:text-[60px]">
          {member.aeaMemberId}
        </span>
        <span className="mt-1 text-[20px] leading-[1.2] font-medium text-white tab:text-[22px]">
          <span className="sr-only">{copy.nameLabel}: </span>
          {member.name}
        </span>
      </div>

      <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-white/10 pt-5 tab:grid-cols-3">
        {details.map((d) => (
          <div key={d.label} className="flex min-w-0 flex-col gap-1 first:col-span-2 tab:first:col-span-1">
            <dt className="text-[11px] leading-[1.45] font-semibold tracking-[0.14em] text-aea-muted uppercase">{d.label}</dt>
            <dd className="truncate text-[15px] leading-[1.3] text-white">{d.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

type Step = "loading" | "email" | "code" | "details" | "done";

const field =
  "aea-hairline flex w-full items-center rounded-[14px] bg-white/5 [--aea-line:rgba(255,255,255,0.16)] focus-within:[--aea-line:#c6f432]";
const control =
  "w-full bg-transparent text-[16px] leading-[1.2] text-white outline-none placeholder:text-white/45";
const labelText = "text-[14px] leading-[1.45] text-white";
const muted = "text-[15px] leading-[1.5] text-aea-muted";
const linkButton =
  "w-fit cursor-pointer text-[14px] leading-[1.45] text-aea-muted underline underline-offset-4 transition-colors duration-300 hover:text-aea-accent-bright disabled:cursor-not-allowed disabled:opacity-60";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="flex flex-col gap-2">
      <span className={labelText}>{label}</span>
      {children}
    </label>
  );
}

function Select({ name, options }: { name: string; options: string[] }) {
  return (
    <span className={cn(field, "h-[52px]")}>
      <select
        name={name}
        required
        defaultValue={options[0]}
        className={cn(control, "h-full cursor-pointer appearance-none px-[18px] pr-12")}
      >
        {options.map((o) => (
          <option key={o} value={o} className="bg-aea-surface text-white">
            {o}
          </option>
        ))}
      </select>
      <svg aria-hidden="true" viewBox="0 0 16 16" className="pointer-events-none absolute right-[18px] size-4 text-[#999]">
        <path
          d="M3.5 6 8 10.5 12.5 6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function GoogleIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5">
      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5a5.6 5.6 0 0 1-2.4 3.7v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8Z" />
      <path fill="#34A853" d="M12 24c3.2 0 6-1.1 7.9-2.9l-3.9-3c-1.1.7-2.4 1.1-4 1.1-3.1 0-5.7-2.1-6.6-4.9h-4v3.1A12 12 0 0 0 12 24Z" />
      <path fill="#FBBC05" d="M5.4 14.3a7.2 7.2 0 0 1 0-4.6V6.6h-4a12 12 0 0 0 0 10.8l4-3.1Z" />
      <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.4 6.6l4 3.1C6.3 6.9 8.9 4.8 12 4.8Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0 text-aea-muted">
      <rect x="3" y="5" width="18" height="14" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Spinner() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[18px] animate-spin motion-reduce:animate-none">
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2.5" />
      <path d="M21 12a9 9 0 0 0-9-9" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

/** Button label that swaps to a spinner while working, keeping the button's width steady. */
function BusyLabel({ busy, label, working }: { busy: boolean; label: string; working: string }) {
  return busy ? (
    <span className="flex items-center gap-2.5">
      <Spinner />
      {working}
    </span>
  ) : (
    label
  );
}

/** Two-step progress bar shown above the sign-in, code and details steps. */
function Steps({ labels, current }: { labels: string[]; current: number }) {
  return (
    <ol aria-label="Progress" className="grid grid-cols-2 gap-3">
      {labels.map((label, i) => {
        const state = i < current ? "done" : i === current ? "current" : "todo";
        return (
          <li key={label} aria-current={state === "current" ? "step" : undefined} className="flex flex-col gap-2">
            <span
              className={cn(
                "h-1 rounded-full transition-colors duration-500",
                state === "todo" ? "bg-white/10" : "bg-aea-accent",
                state === "current" && "shadow-[0_0_12px_rgba(198,244,50,0.55)]",
              )}
            />
            <span
              className={cn(
                "flex items-center gap-1.5 text-[12px] leading-[1.3] font-semibold tracking-[0.12em] uppercase",
                state === "todo" ? "text-aea-muted" : "text-white",
              )}
            >
              <span className={state === "todo" ? "text-aea-muted" : "text-aea-accent"}>{state === "done" ? "✓" : `0${i + 1}`}</span>
              {label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

const CODE_LENGTH = 6;
const RESEND_SECONDS = 30;

/** Six single-digit boxes: typing moves forward, Backspace moves back, pasting fills all. */
function CodeInput({
  label,
  disabled,
  onComplete,
  resetKey,
}: {
  label: string;
  disabled: boolean;
  onComplete: (code: string) => void;
  resetKey: number;
}) {
  const [digits, setDigits] = useState<string[]>(() => Array(CODE_LENGTH).fill(""));
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const [lastReset, setLastReset] = useState(resetKey);

  // Clear the boxes when the parent asks (wrong code, new code sent).
  if (resetKey !== lastReset) {
    setLastReset(resetKey);
    setDigits(Array(CODE_LENGTH).fill(""));
  }
  useEffect(() => {
    refs.current[0]?.focus();
  }, [resetKey]);

  function update(next: string[], focusIndex: number) {
    setDigits(next);
    refs.current[Math.min(focusIndex, CODE_LENGTH - 1)]?.focus();
    if (next.every((d) => d !== "")) onComplete(next.join(""));
  }

  function fill(from: number, text: string) {
    const chars = text.replace(/\D/g, "").slice(0, CODE_LENGTH - from).split("");
    if (!chars.length) return;
    const next = [...digits];
    chars.forEach((ch, i) => (next[from + i] = ch));
    update(next, from + chars.length);
  }

  function onKeyDown(i: number, e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace" && !digits[i] && i > 0) {
      e.preventDefault();
      const next = [...digits];
      next[i - 1] = "";
      setDigits(next);
      refs.current[i - 1]?.focus();
    } else if (e.key === "ArrowLeft" && i > 0) refs.current[i - 1]?.focus();
    else if (e.key === "ArrowRight" && i < CODE_LENGTH - 1) refs.current[i + 1]?.focus();
  }

  function onPaste(i: number, e: ClipboardEvent<HTMLInputElement>) {
    e.preventDefault();
    fill(i, e.clipboardData.getData("text"));
  }

  return (
    <fieldset className="flex flex-col gap-2" disabled={disabled}>
      <legend className={cn(labelText, "mb-2")}>{label}</legend>
      <div className="grid grid-cols-6 gap-2 tab:gap-3">
        {digits.map((d, i) => (
          <input
            key={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            value={d}
            onChange={(e) => {
              const v = e.target.value.replace(/\D/g, "");
              if (v.length > 1) return fill(i, v); // autofill / SMS-style paste into one box
              const next = [...digits];
              next[i] = v;
              update(next, v ? i + 1 : i);
            }}
            onKeyDown={(e) => onKeyDown(i, e)}
            onPaste={(e) => onPaste(i, e)}
            onFocus={(e) => e.target.select()}
            inputMode="numeric"
            autoComplete={i === 0 ? "one-time-code" : "off"}
            maxLength={CODE_LENGTH}
            aria-label={`Digit ${i + 1}`}
            className={cn(
              "aea-hairline h-14 w-full min-w-0 rounded-[14px] bg-white/5 text-center font-display text-[26px] leading-none text-white outline-none [--aea-line:rgba(255,255,255,0.16)] transition-[background-color] duration-300 focus:bg-white/10 focus:[--aea-line:#c6f432] disabled:opacity-60 tab:h-16 tab:text-[30px]",
              d && "[--aea-line:rgba(198,244,50,0.45)]",
            )}
          />
        ))}
      </div>
    </fieldset>
  );
}

function CodeStep({
  copy,
  steps,
  email,
  busy,
  error,
  working,
  card,
  heading,
  onVerify,
  onResend,
  onChangeEmail,
}: {
  copy: FormCopy["code"];
  steps: string[];
  email: string;
  busy: boolean;
  error: ReactNode;
  working: string;
  card: string;
  heading: string;
  onVerify: (code: string) => Promise<boolean>;
  onResend: () => Promise<boolean>;
  onChangeEmail: () => void;
}) {
  const [code, setCode] = useState("");
  const [resetKey, setResetKey] = useState(0);
  const [resendAt, setResendAt] = useState(() => Date.now() + RESEND_SECONDS * 1000);
  const [now, setNow] = useState(() => Date.now());
  const [resent, setResent] = useState(false);
  const secondsLeft = Math.max(0, Math.ceil((resendAt - now) / 1000));

  useEffect(() => {
    if (secondsLeft === 0) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [secondsLeft]);

  async function verify(value: string) {
    if (busy || value.length !== CODE_LENGTH) return;
    const ok = await onVerify(value);
    if (!ok) {
      setCode("");
      setResetKey((k) => k + 1);
    }
  }

  async function resend() {
    if (await onResend()) {
      setResendAt(Date.now() + RESEND_SECONDS * 1000);
      setNow(Date.now());
      setResent(true);
      setCode("");
      setResetKey((k) => k + 1);
    }
  }

  return (
    <form
      key="code"
      onSubmit={(e) => {
        e.preventDefault();
        void verify(code);
      }}
      className={card}
    >
      <Steps labels={steps} current={0} />
      <div className="flex flex-col gap-2">
        <h3 className={heading}>{copy.title}</h3>
        <p className={muted}>
          {copy.body} <span className="font-medium text-white">{email}</span>{" "}
          <button type="button" onClick={onChangeEmail} disabled={busy} className={cn(linkButton, "inline")}>
            {copy.changeEmail}
          </button>
        </p>
      </div>
      <CodeInput
        label={copy.label}
        disabled={busy}
        resetKey={resetKey}
        onComplete={(value) => {
          setCode(value);
          void verify(value);
        }}
      />
      {error}
      {resent && !error && (
        <p role="status" className="text-[14px] leading-[1.45] text-aea-accent">
          {copy.resent}
        </p>
      )}
      <button type="submit" disabled={busy} className={buttonClass("primary", "w-full cursor-pointer disabled:opacity-60")}>
        <BusyLabel busy={busy} label={copy.verify} working={working} />
      </button>
      <div className="flex flex-col items-center gap-3 text-center">
        <button type="button" disabled={busy || secondsLeft > 0} onClick={() => void resend()} className={linkButton}>
          {secondsLeft > 0 ? copy.resendIn.replace("{s}", String(secondsLeft)) : copy.resend}
        </button>
        <p className="text-[13px] leading-[1.45] text-aea-muted">{copy.hint}</p>
      </div>
    </form>
  );
}

async function readError(res: Response, fallback: string): Promise<string> {
  const data = (await res.json().catch(() => null)) as { error?: string } | null;
  return data?.error ?? fallback;
}

/**
 * Join flow: verify an email (6-digit code or Google), then fill in a few details.
 * Members are approved at once and get their AEA ID on screen and by email.
 */
export function JoinForm({
  departments,
  years,
  copy,
  googleEnabled,
}: {
  departments: string[];
  years: string[];
  copy: FormCopy;
  googleEnabled: boolean;
}) {
  const { data: session, isPending, refetch: refetchSession } = authClient.useSession();
  // Signed-out part of the flow: enter email, then enter the code.
  const [signInStep, setSignInStep] = useState<"email" | "code">("email");
  const [email, setEmail] = useState("");
  // Membership of the signed-in user, once looked up.
  const [lookup, setLookup] = useState<{ userId: string; member: Member | null } | null>(null);
  const [isNewMember, setIsNewMember] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const userId = session?.user.id;
  const member = lookup && lookup.userId === userId ? lookup.member : null;

  let step: Step;
  if (isPending) step = "loading";
  else if (!userId) step = signInStep;
  else if (lookup?.userId !== userId) step = "loading";
  else step = member ? "done" : "details";

  // Once we know who is signed in, look up their membership.
  useEffect(() => {
    if (!userId) return;
    let cancelled = false;
    fetch("/api/members/me", { cache: "no-store" })
      .then(async (res) => {
        if (!res.ok) throw new Error(await readError(res, copy.genericError));
        return (await res.json()) as { member: Member | null };
      })
      .then(({ member: found }) => {
        if (!cancelled) setLookup({ userId, member: found });
      })
      .catch((e: unknown) => {
        if (cancelled) return;
        setError(e instanceof Error ? e.message : copy.genericError);
        setLookup({ userId, member: null });
      });
    return () => {
      cancelled = true;
    };
  }, [userId, copy.genericError]);

  /** Runs a step, showing a spinner and any error. Resolves to whether it worked. */
  async function run(task: () => Promise<void>): Promise<boolean> {
    setBusy(true);
    setError(null);
    try {
      await task();
      return true;
    } catch (e) {
      setError(e instanceof Error ? e.message : copy.genericError);
      return false;
    } finally {
      setBusy(false);
    }
  }

  const sendCode = (address: string) =>
    run(async () => {
      const { error: err } = await authClient.emailOtp.sendVerificationOtp({ email: address, type: "sign-in" });
      if (err) throw new Error(err.message ?? copy.genericError);
      setEmail(address);
      setSignInStep("code");
    });

  function onEmailSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const address = String(new FormData(e.currentTarget).get("email") ?? "").trim().toLowerCase();
    void sendCode(address);
  }

  const verifyCode = (otp: string) =>
    run(async () => {
      const { error: err } = await authClient.signIn.emailOtp({ email, otp });
      if (err) {
        const friendly = copy.code.errors[err.code as keyof typeof copy.code.errors];
        throw new Error(friendly ?? err.message ?? copy.genericError);
      }
      setSignInStep("email"); // the session updates and the membership lookup takes over
    });

  function onGoogle() {
    const errors = copy.signIn.googleErrors;
    void run(async () => {
      const { getGoogleIdToken, firebaseErrorCode } = await import("@/lib/firebase-client");
      let idToken: string;
      try {
        idToken = await getGoogleIdToken();
      } catch (e) {
        const code = firebaseErrorCode(e);
        // Closing the Google window isn't an error worth showing.
        if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") return;
        if (code === "auth/popup-blocked") throw new Error(errors.popupBlocked);
        if (code === "auth/unauthorized-domain") throw new Error(errors.unauthorizedDomain);
        throw new Error(errors.failed);
      }
      const res = await fetch("/api/auth/sign-in/firebase-google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { message?: string } | null;
        throw new Error(data?.message ?? errors.failed);
      }
      await refetchSession(); // the membership lookup takes over from here
    });
  }

  function onDetailsSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    void run(async () => {
      const res = await fetch("/api/members/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          department: data.get("department"),
          year: data.get("year"),
          motivation: data.get("motivation"),
        }),
      });
      if (!res.ok) throw new Error(await readError(res, copy.genericError));
      const result = (await res.json()) as { member: Member; alreadyRegistered: boolean };
      if (userId) setLookup({ userId, member: result.member });
      setIsNewMember(!result.alreadyRegistered);
    });
  }

  function onSignOut() {
    void run(async () => {
      await authClient.signOut();
      setLookup(null);
      setIsNewMember(false);
      setEmail("");
      setSignInStep("email");
    });
  }

  const card =
    "aea-hairline flex w-full flex-col gap-5 rounded-[28px] bg-aea-surface p-6 [--aea-line:rgba(255,255,255,0.1)] tab:p-10 desk:flex-1";
  const heading = "text-[20px] leading-[1.2] font-medium text-white";
  const errorLine = error ? (
    <p role="alert" className="text-[14px] leading-[1.45] text-[#ff8a8a]">
      {error}
    </p>
  ) : null;

  if (step === "loading") {
    // Same blocks and heights as the sign-in step, so the card doesn't jump when it loads.
    const c = copy.signIn;
    const bone = "aea-skeleton box-decoration-clone text-transparent select-none";
    return (
      <div className={card} role="status" aria-busy="true" aria-live="polite">
        <span className="sr-only">{copy.working}</span>
        <div aria-hidden="true" className="contents">
          <div className="grid grid-cols-2 gap-3">
            {copy.steps.map((label) => (
              <div key={label} className="flex flex-col gap-2">
                <span className="aea-skeleton h-1" />
                <span className="flex text-[12px] leading-[1.3] font-semibold tracking-[0.12em] uppercase">
                  <span className={bone}>00 {label}</span>
                </span>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-2">
            <p className="text-[20px] leading-[1.2] font-medium">
              <span className={bone}>{c.title}</span>
            </p>
            <p className={muted}>
              <span className={bone}>{c.body}</span>
            </p>
          </div>
          <span className="aea-skeleton h-[52px] w-full" />
          <div className="flex items-center gap-4 text-[13px] leading-[1.45]">
            <span className="h-px flex-1 bg-white/10" />
            <span className={bone}>{c.or}</span>
            <span className="h-px flex-1 bg-white/10" />
          </div>
          <div className="flex flex-col gap-2">
            <span className={labelText}>
              <span className={bone}>{c.emailLabel}</span>
            </span>
            <span className="aea-skeleton h-[52px] w-full rounded-[14px]" />
          </div>
          <span className={buttonClass("primary", "aea-skeleton w-full text-transparent! shadow-none!")}>{c.sendCode}</span>
          <div className="flex flex-col gap-3 border-t border-white/10 pt-5 text-[13px] leading-[1.5]">
            <p className="flex items-start gap-2.5">
              <span className="aea-skeleton mt-[3px] size-4 shrink-0" />
              <span>
                <span className={bone}>{c.oldMemberHint}</span>
              </span>
            </p>
            <p className="flex items-start gap-2.5">
              <span className="aea-skeleton mt-[2px] size-4 shrink-0" />
              <span>
                <span className={bone}>{c.privacy}</span>
              </span>
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (step === "email") {
    const c = copy.signIn;
    return (
      <form key="email" onSubmit={onEmailSubmit} className={card}>
        <Steps labels={copy.steps} current={0} />
        <div className="flex flex-col gap-2">
          <h3 className={heading}>{c.title}</h3>
          <p className={muted}>{c.body}</p>
        </div>
        <button
          type="button"
          onClick={onGoogle}
          disabled={busy || !googleEnabled}
          aria-describedby={googleEnabled ? undefined : "google-soon"}
          className="group relative flex h-[52px] w-full cursor-pointer items-center justify-center gap-3 rounded-full bg-white px-5 text-[16px] leading-[1.2] font-medium text-aea-ink transition-[transform,box-shadow,opacity] duration-500 ease-aea enabled:hover:-translate-y-0.5 enabled:hover:shadow-[0_14px_40px_-12px_rgba(255,255,255,0.45)] enabled:active:translate-y-0 enabled:active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-55"
        >
          <GoogleIcon />
          {c.google}
          {!googleEnabled && (
            <span
              id="google-soon"
              className="absolute right-3 rounded-full bg-aea-ink/10 px-2.5 py-1 text-[11px] leading-none font-semibold tracking-[0.06em] text-aea-ink/70 uppercase max-tab:hidden"
            >
              {c.googleSoon}
            </span>
          )}
        </button>
        {!googleEnabled && <p className="-mt-2 text-center text-[12px] leading-[1.45] text-aea-muted tab:hidden">{`Google · ${c.googleSoon}`}</p>}
        <div className="flex items-center gap-4 text-[13px] leading-[1.45] text-aea-muted">
          <span className="h-px flex-1 bg-white/10" />
          {c.or}
          <span className="h-px flex-1 bg-white/10" />
        </div>
        <Field label={c.emailLabel}>
          <span className={cn(field, "h-[52px] gap-3 px-[18px]")}>
            <MailIcon />
            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              defaultValue={email}
              placeholder={c.emailPlaceholder}
              className={control}
            />
          </span>
        </Field>
        {errorLine}
        <button type="submit" disabled={busy} className={buttonClass("primary", "w-full cursor-pointer disabled:opacity-60")}>
          <BusyLabel busy={busy} label={c.sendCode} working={copy.working} />
        </button>
        <div className="flex flex-col gap-3 border-t border-white/10 pt-5">
          <p className="flex items-start gap-2.5 text-[13px] leading-[1.5] text-aea-muted">
            <span aria-hidden="true" className="mt-[3px] flex size-4 shrink-0 items-center justify-center rounded-full bg-aea-accent/15 text-[10px] font-bold text-aea-accent">
              i
            </span>
            {c.oldMemberHint}
          </p>
          <p className="flex items-start gap-2.5 text-[13px] leading-[1.5] text-aea-muted">
            <svg aria-hidden="true" viewBox="0 0 16 16" className="mt-[2px] size-4 shrink-0 text-aea-muted">
              <rect x="3" y="7" width="10" height="7" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
              <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" fill="none" stroke="currentColor" strokeWidth="1.3" />
            </svg>
            {c.privacy}
          </p>
        </div>
      </form>
    );
  }

  if (step === "code") {
    return (
      <CodeStep
        copy={copy.code}
        steps={copy.steps}
        email={email}
        busy={busy}
        error={errorLine}
        working={copy.working}
        card={card}
        heading={heading}
        onVerify={verifyCode}
        onResend={() => sendCode(email)}
        onChangeEmail={() => {
          setError(null);
          setSignInStep("email");
        }}
      />
    );
  }

  if (step === "details") {
    const c = copy.details;
    const suggestedName = session?.user.name && !session.user.name.includes("@") ? session.user.name : "";
    return (
      <form key="details" onSubmit={onDetailsSubmit} className={card}>
        <Steps labels={copy.steps} current={1} />
        <div className="flex flex-col gap-2">
          <h3 className={heading}>{c.title}</h3>
          <p className={muted}>
            {c.signedInAs} <span className="text-white">{session?.user.email}</span>
          </p>
        </div>
        <Field label={c.nameLabel}>
          <span className={cn(field, "h-[52px] px-[18px]")}>
            <input
              name="name"
              type="text"
              required
              maxLength={100}
              autoComplete="name"
              defaultValue={suggestedName}
              placeholder={c.namePlaceholder}
              className={control}
            />
          </span>
        </Field>
        <div className="grid grid-cols-1 gap-5 tab:grid-cols-2">
          <Field label={c.departmentLabel}>
            <Select name="department" options={departments} />
          </Field>
          <Field label={c.yearLabel}>
            <Select name="year" options={years} />
          </Field>
        </div>
        <Field label={c.messageLabel}>
          <span className={cn(field, "h-40")}>
            <textarea
              name="motivation"
              maxLength={1000}
              placeholder={c.messagePlaceholder}
              className={cn(control, "h-full resize-none px-[18px] py-4 leading-[1.4]")}
            />
          </span>
        </Field>
        {errorLine}
        <button type="submit" disabled={busy} className={buttonClass("primary", "w-full cursor-pointer disabled:opacity-60")}>
          <BusyLabel busy={busy} label={c.submit} working={copy.working} />
        </button>
        <button type="button" disabled={busy} onClick={onSignOut} className={linkButton}>
          {copy.done.signOut}
        </button>
      </form>
    );
  }

  const c = copy.done;
  const firstName = member?.name.split(" ")[0] ?? "";
  return (
    <div className={card}>
      <div className="flex flex-col gap-2">
        <h3 className={heading}>{(isNewMember ? c.welcomeTitle : c.memberTitle).replace("{name}", firstName)}</h3>
        <p className={muted}>{isNewMember ? c.welcomeBody : c.memberBody}</p>
      </div>
      {member && <MemberCard member={member} copy={c.card} />}
      {errorLine}
      <div className="flex items-center justify-between gap-4">
        {member && <CopyButton text={member.aeaMemberId} label={c.copyId} done={c.copied} />}
        <button type="button" disabled={busy} onClick={onSignOut} className={cn(linkButton, "whitespace-nowrap")}>
          {c.signOut}
        </button>
      </div>
      <nav aria-label={c.exploreLabel} className="@container flex flex-col gap-3 border-t border-white/10 pt-5">
        <span className="text-[11px] leading-[1.45] font-semibold tracking-[0.14em] text-aea-muted uppercase">{c.exploreLabel}</span>
        <ul className="grid grid-cols-1 gap-2 @xl:grid-cols-3">
          {c.next.map((n) => (
            <li key={n.href}>
              <SmartLink
                href={n.href}
                className="group aea-hairline flex h-full items-center justify-between gap-3 rounded-[14px] bg-white/[0.03] px-4 py-3.5 text-[14px] leading-[1.3] text-white [--aea-line:rgba(255,255,255,0.12)] transition-colors duration-300 hover:bg-white/[0.06] hover:text-aea-accent-bright hover:[--aea-line:rgba(198,244,50,0.45)]"
              >
                {n.label}
                <span aria-hidden="true" className="text-aea-muted transition-[color,transform] duration-300 group-hover:translate-x-0.5 group-hover:text-aea-accent-bright motion-reduce:transition-none">
                  →
                </span>
              </SmartLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

function CopyButton({ text, label, done }: { text: string; label: string; done: string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard.writeText(text).then(() => setCopied(true), () => {});
      }}
      className={buttonClass("secondary", "cursor-pointer px-4! py-2.5! text-[14px]!")}
    >
      <span aria-live="polite" className="flex items-center gap-2">
        {copied ? (
          <span aria-hidden="true" className="text-aea-accent">✓</span>
        ) : (
          <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4">
            <rect x="5" y="5" width="8.5" height="8.5" rx="1.8" fill="none" stroke="currentColor" strokeWidth="1.4" />
            <path d="M3 10.5V4a1.5 1.5 0 0 1 1.5-1.5H11" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        )}
        {copied ? done : label}
      </span>
    </button>
  );
}
