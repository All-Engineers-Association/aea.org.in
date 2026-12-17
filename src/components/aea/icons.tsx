// Decorative SVGs and small UI icons used across the page.
import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function HeroRings(props: IconProps) {
  return (
    <svg viewBox="0 0 820 820" fill="none" aria-hidden="true" {...props}>
      <g stroke="#FFFFFF" strokeOpacity="0.09">
        <circle cx="410" cy="410" r="120" />
        <circle cx="410" cy="410" r="190" />
        <circle cx="410" cy="410" r="260" />
        <circle cx="410" cy="410" r="330" />
        <circle cx="410" cy="410" r="400" />
      </g>
      <path d="M410 10a400 400 0 0 1 400 400" stroke="#C6F432" strokeWidth="2" />
      <circle cx="810" cy="410" r="6" fill="#C6F432" />
    </svg>
  );
}

export function CtaRings(props: IconProps) {
  return (
    <svg viewBox="0 0 640 640" fill="none" aria-hidden="true" {...props}>
      <g stroke="#FFFFFF" strokeOpacity="0.16">
        <circle cx="320" cy="320" r="100" />
        <circle cx="320" cy="320" r="170" />
        <circle cx="320" cy="320" r="240" />
        <circle cx="320" cy="320" r="310" />
      </g>
    </svg>
  );
}

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function MenuIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path {...stroke} d="M3.75 7.5h16.5M3.75 12h16.5M3.75 16.5h16.5" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path {...stroke} d="M18.75 5.25 5.25 18.75M18.75 18.75 5.25 5.25" />
    </svg>
  );
}
