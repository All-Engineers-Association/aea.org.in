"use client";

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";

type RevealProps = {
  as?: ElementType;
  children?: ReactNode;
  className?: string;
  /** seconds */
  delay?: number;
  /** seconds */
  duration?: number;
  /** starting translateY in px */
  y?: number;
  /** starting scale */
  scale?: number;
  /** play on page load (hero entrance) instead of on scroll */
  onMount?: boolean;
  style?: CSSProperties;
  id?: string;
};

/**
 * Scroll reveal: fades/rises into view when 15% visible and replays each time the element re-enters the viewport.
 * Content stays visible without JS; the hidden start state is only applied after hydration.
 */
export function Reveal({
  as: Tag = "div",
  children,
  className,
  delay = 0,
  duration = 0.7,
  y = 32,
  scale = 1,
  onMount = false,
  style,
  ...rest
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const show = () => el.setAttribute("data-shown", "true");
    const hide = () => el.removeAttribute("data-shown");

    el.classList.add("aea-reveal");
    if (el.getBoundingClientRect().bottom < 0) show(); // loaded already scrolled past it
    if (onMount) {
      let inner = 0;
      const outer = requestAnimationFrame(() => {
        inner = requestAnimationFrame(show);
      });
      return () => {
        cancelAnimationFrame(outer);
        cancelAnimationFrame(inner);
      };
    }
    // Replays every time: shows once 15% is visible, resets only after it has fully
    // left the viewport, so it never flickers while partly on screen.
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.intersectionRatio >= 0.15 || (e.isIntersecting && e.intersectionRect.height >= 200)) show();
          else if (!e.isIntersecting) hide();
        }
      },
      { threshold: [0, 0.15] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [onMount]);

  return (
    <Tag
      ref={ref}
      className={className}
      style={
        {
          "--aea-reveal-delay": `${delay}s`,
          "--aea-reveal-duration": `${duration}s`,
          "--aea-reveal-y": `${y}px`,
          "--aea-reveal-scale": scale,
          ...style,
        } as CSSProperties
      }
      {...rest}
    >
      {children}
    </Tag>
  );
}
