"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { buttonClass } from "./primitives";

// There is no backend in this project, so submissions are validated by the browser
// and acknowledged locally. Wire onSubmit to a real endpoint before going live.
function useLocalSubmit() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.currentTarget.reset();
    setSent(true);
    window.setTimeout(() => setSent(false), 4000);
  };
  return { sent, onSubmit };
}

const field =
  "aea-hairline flex w-full items-center rounded-[14px] bg-white/5 [--aea-line:rgba(255,255,255,0.16)] focus-within:[--aea-line:#c6f432]";
const control =
  "w-full bg-transparent text-[16px] leading-[1.2] text-white outline-none placeholder:text-white/45";
const labelText = "text-[14px] leading-[1.45] text-white";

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

export function JoinForm({ departments, years }: { departments: string[]; years: string[] }) {
  const { sent, onSubmit } = useLocalSubmit();
  return (
    <form
      onSubmit={onSubmit}
      className="aea-hairline flex w-full flex-col gap-5 rounded-[28px] bg-aea-surface p-6 [--aea-line:rgba(255,255,255,0.1)] tab:p-10 desk:flex-1"
    >
      <Field label="Full name">
        <span className={cn(field, "h-[52px] px-[18px]")}>
          <input name="name" type="text" required placeholder="Full name" className={control} />
        </span>
      </Field>
      <Field label="Email address">
        <span className={cn(field, "h-[52px] px-[18px]")}>
          <input name="email" type="email" required placeholder="Email address" className={control} />
        </span>
      </Field>
      <div className="grid grid-cols-1 gap-5 tab:grid-cols-2">
        <Field label="Department">
          <Select name="department" options={departments} />
        </Field>
        <Field label="Year of study">
          <Select name="year" options={years} />
        </Field>
      </div>
      <Field label="Message">
        <span className={cn(field, "h-40")}>
          <textarea
            name="message"
            placeholder="Why do you want to join AEA? (optional)"
            className={cn(control, "h-full resize-none px-[18px] py-4 leading-[1.4]")}
          />
        </span>
      </Field>
      <button type="submit" className={buttonClass("primary", "w-full cursor-pointer")}>
        {sent ? "Welcome aboard — we’ll be in touch" : "Join AEA ↗"}
      </button>
    </form>
  );
}
