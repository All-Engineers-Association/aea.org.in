"use client";

import { useEffect, useRef } from "react";

const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * One page-wide pointer listener: feeds --mx/--my to the hovered `.aea-spot` card
 * (cursor spotlight + glowing border) and --rx/--ry to `[data-tilt]` cards (3D tilt).
 */
export function PointerFX() {
  useEffect(() => {
    if (reducedMotion() || !window.matchMedia("(hover: hover)").matches) return;
    let active: HTMLElement | null = null;

    const reset = (el: HTMLElement) => {
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    };

    const onMove = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>(".aea-spot") ?? null;
      if (active && active !== el) reset(active);
      active = el;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
      if (el.hasAttribute("data-tilt")) {
        el.style.setProperty("--ry", `${((x / r.width) - 0.5) * 10}deg`);
        el.style.setProperty("--rx", `${(0.5 - y / r.height) * 8}deg`);
      }
    };
    const onLeave = () => {
      if (active) reset(active);
      active = null;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);
  return null;
}

/** Thin lime bar along the top edge showing how far down the page you are. */
export function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px]">
      <div
        ref={bar}
        className="h-full origin-left scale-x-0 bg-[linear-gradient(90deg,#3355ff,#c6f432)] shadow-[0_0_12px_rgba(198,244,50,0.8)]"
      />
    </div>
  );
}

/** Counts up to a value like "500+", "06" or "50+" when it scrolls into view. */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const m = value.match(/^(\d+)(.*)$/);
    if (!el || !m || reducedMotion()) return;
    const target = Number(m[1]);
    const width = m[1].startsWith("0") ? m[1].length : 1; // keep "06"-style padding only
    const suffix = m[2];
    const format = (n: number) => String(n).padStart(width, "0") + suffix;
    el.textContent = format(0);

    let frame = 0;
    let running = false;
    // Replays on every entry: counts up when half visible, resets once fully off screen.
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) {
            cancelAnimationFrame(frame);
            running = false;
            el.textContent = format(0);
          } else if (e.intersectionRatio >= 0.5 && !running) {
            running = true;
            const start = performance.now();
            const duration = 1800;
            const tick = (now: number) => {
              const t = Math.min(1, (now - start) / duration);
              const eased = 1 - Math.pow(2, -10 * t); // easeOutExpo
              el.textContent = format(Math.round(target * (t === 1 ? 1 : eased)));
              if (t < 1) frame = requestAnimationFrame(tick);
            };
            frame = requestAnimationFrame(tick);
          }
        }
      },
      { threshold: [0, 0.5] },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}
