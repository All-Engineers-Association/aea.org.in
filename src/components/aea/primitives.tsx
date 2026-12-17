import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Local routes/anchors go through next/link; out-of-scope source pages stay plain anchors. */
export function SmartLink({ href = "", ...props }: ComponentProps<"a">) {
  if (href.startsWith("/")) return <Link href={href} {...props} />;
  return <a href={href} {...props} />;
}

/** Section shell: full-bleed background, 20/32/40px side gutters (phone/tablet/desktop), 1280px container. */
export function Section({
  className,
  containerClassName,
  children,
  ...props
}: ComponentProps<"section"> & { containerClassName?: string }) {
  return (
    <section
      className={cn(
        "relative flex flex-col items-center bg-aea-bg px-5 py-16 tab:px-8 tab:py-[88px] desk:px-10 desk:py-[120px]",
        className,
      )}
      {...props}
    >
      <div className={cn("relative flex w-full max-w-[1280px] flex-col gap-10 tab:gap-14", containerClassName)}>{children}</div>
    </section>
  );
}

/**
 * Section label pill: travelling lime→cobalt gradient border, glass body,
 * pulsing glow dot and a periodic sheen across the text. `light` tunes the
 * border/shadow for use on the pale paper card.
 */
export function Eyebrow({
  children,
  tone = "dark",
  className,
}: {
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div data-tone={tone} className={cn("aea-pill", className)}>
      <span className="aea-pill-body">
        <span aria-hidden="true" className="aea-pill-dot" />
        <span className="aea-sheen min-w-0 truncate text-[11px] leading-[1.45] font-semibold tracking-[0.12em] whitespace-nowrap uppercase tab:text-[13px] tab:tracking-[0.14em]">{children}</span>
      </span>
    </div>
  );
}

/** Smaller glass chip used on top of photos. */
export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="aea-pill [animation-duration:9s]">
      <span className="aea-pill-body bg-[linear-gradient(180deg,rgba(19,28,49,0.75),rgba(9,15,28,0.75))]! px-3.5 py-2 backdrop-blur-md">
        <span aria-hidden="true" className="aea-pill-dot size-1.5! shadow-[0_0_10px_2px_rgba(198,244,50,0.7)]!" />
        <span className="text-[13px] leading-[1.3] font-medium text-white tab:text-[14px]">{children}</span>
      </span>
    </span>
  );
}

type ButtonVariant = "primary" | "secondary" | "dark";

const buttonVariants: Record<ButtonVariant, string> = {
  primary:
    "relative overflow-hidden bg-aea-accent text-aea-ink! shadow-[0_0_0_0_rgba(198,244,50,0)] before:pointer-events-none before:absolute before:inset-y-0 before:left-0 before:w-1/3 before:-translate-x-[120%] before:bg-white/50 before:blur-[6px] hover:-translate-y-0.5 hover:bg-aea-accent-bright hover:shadow-[0_14px_40px_-12px_rgba(198,244,50,0.75)] hover:before:animate-[aea-shine_0.9s_ease-out]",
  secondary:
    "aea-hairline bg-white/0 backdrop-blur-sm [--aea-line:rgba(255,255,255,0.35)] hover:-translate-y-0.5 hover:bg-white/10 hover:[--aea-line:rgba(255,255,255,0.9)]",
  dark: "bg-aea-ink hover:-translate-y-0.5 hover:bg-aea-cobalt hover:shadow-[0_14px_40px_-12px_rgba(51,85,255,0.8)]",
};

export function buttonClass(variant: ButtonVariant, className?: string) {
  return cn(
    "inline-flex shrink-0 items-center justify-center rounded-full px-5 py-3.5 text-[15px] leading-[1.2] tab:px-7 tab:py-4 tab:text-[16px] font-medium whitespace-nowrap text-white transition-[color,background-color,box-shadow,transform] duration-500 ease-aea active:translate-y-0 active:scale-[0.98]",
    buttonVariants[variant],
    className,
  );
}

export function ButtonLink({
  variant = "primary",
  className,
  ...props
}: ComponentProps<"a"> & { variant?: ButtonVariant }) {
  return <SmartLink className={buttonClass(variant, className)} {...props} />;
}

/** Anton section heading (72 / 56 / 44px). */
export function SectionTitle({ className, as: Tag = "h2", ...props }: ComponentProps<"h2"> & { as?: "h2" | "h3" | "span" }) {
  return (
    <Tag
      className={cn(
        "font-display text-[38px] leading-[1] font-normal text-balance text-white uppercase tab:text-[56px] tab:leading-[0.98] desk:text-[72px]",
        className,
      )}
      {...props}
    />
  );
}

export const text = {
  body: "text-[15px] leading-[1.6] text-pretty text-aea-muted tab:text-[16px]",
  bodyLg: "text-[16px] leading-[1.6] text-pretty text-aea-muted tab:text-[18px] tab:leading-[1.55]",
  small: "text-[14px] leading-[1.45] text-aea-muted",
  label: "text-[12px] leading-[1.3] font-medium tracking-[0.08em] uppercase tab:text-[14px]",
  cardTitle: "text-[20px] leading-[1.25] font-semibold tracking-[-0.01em] text-white tab:text-[24px]",
  itemTitle: "text-[17px] leading-[1.35] font-semibold text-white tab:text-[18px]",
  displaySm: "font-display font-normal uppercase text-[28px] leading-[1.05] tab:text-[32px] desk:text-[40px]",
};
