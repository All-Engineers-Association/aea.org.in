"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { join, links, navLinks } from "./content";
import { CloseIcon, MenuIcon } from "./icons";
import { ButtonLink, SmartLink } from "./primitives";

export function Logo({ className }: { className?: string }) {
  return (
    <SmartLink href="/#top" aria-label="AEA — All Engineers Association, home" className={cn("flex h-10 items-center", className)}>
      <Image
        src="/brand/logo-lockup.png"
        alt="AEA — All Engineers Association"
        width={1071}
        height={391}
        preload
        unoptimized
        className="h-full w-auto"
      />
    </SmartLink>
  );
}

const sectionIds = navLinks.map((l) => l.href.replace("/#", ""));

/** Which nav section is under the middle of the screen (null at the top / in the hero). */
function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target.id);
          else visible.delete(e.target.id);
        }
        // Several can overlap the band briefly; prefer the one furthest down the page.
        setActive([...sectionIds].reverse().find((id) => visible.has(id)) ?? null);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);
  return active;
}

/** `scrolled` once off the very top; `hidden` while scrolling down (reappears on scroll up). */
function useScrollState(paused: boolean) {
  const [state, setState] = useState({ scrolled: false, hidden: false });
  const pausedRef = useRef(paused);
  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);
  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const delta = y - lastY;
      setState((s) => {
        const scrolled = y > 16;
        let hidden = s.hidden;
        if (pausedRef.current || y < 120) hidden = false;
        else if (delta > 6) hidden = true;
        else if (delta < -6) hidden = false;
        return scrolled === s.scrolled && hidden === s.hidden ? s : { scrolled, hidden };
      });
      if (Math.abs(delta) > 6) lastY = y;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return state;
}

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  const { scrolled, hidden } = useScrollState(open);
  const listRef = useRef<HTMLUListElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);

  // Slide the highlight behind the active desktop link (written straight to the DOM).
  useEffect(() => {
    const place = () => {
      const list = listRef.current;
      const indicator = indicatorRef.current;
      if (!list || !indicator) return;
      const link = active ? list.querySelector<HTMLElement>(`[data-section="${active}"]`) : null;
      if (!link) {
        indicator.style.opacity = "0";
        return;
      }
      indicator.style.opacity = "1";
      indicator.style.width = `${link.offsetWidth}px`;
      indicator.style.transform = `translateX(${link.offsetLeft}px)`;
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active]);

  // Full-screen menu: lock page scroll and close on Escape.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const contact = join.details.find((d) => d.href?.startsWith("mailto:"));
  const place = join.details.find((d) => d.label === "Location");

  return (
    <>
      <div
        className={cn(
          "fixed inset-x-0 top-3 z-50 px-3 transition-transform duration-500 ease-aea motion-reduce:transition-none tab:px-4 desk:top-4 desk:px-6",
          hidden && "-translate-y-[calc(100%+1.5rem)]",
        )}
      >
        <nav
          aria-label="Main navigation"
          className={cn(
            "aea-hairline mx-auto flex h-14 max-w-[1328px] items-center justify-between gap-6 rounded-full pr-2 pl-4 backdrop-blur-xl backdrop-saturate-150 transition-[background-color,box-shadow] duration-500 ease-aea desk:h-16 desk:pl-6",
            scrolled || open
              ? "bg-aea-bg/80 shadow-[0_18px_50px_-24px_rgba(0,0,0,0.9)] [--aea-line:rgba(255,255,255,0.12)]"
              : "bg-aea-bg/40 [--aea-line:rgba(255,255,255,0.08)]",
          )}
        >
          <Logo className="h-8 shrink-0 desk:h-9" />

          {/* Desktop ≥1200px */}
          <ul
            ref={listRef}
            className="aea-hairline relative hidden items-center rounded-full bg-white/[0.03] p-1 [--aea-line:rgba(255,255,255,0.06)] desk:flex"
          >
            <span
              ref={indicatorRef}
              aria-hidden="true"
              className="pointer-events-none absolute top-1 bottom-1 left-0 rounded-full bg-white/[0.08] opacity-0 shadow-[inset_0_-1px_0_rgba(198,244,50,0.55)] transition-[transform,width,opacity] duration-500 ease-aea motion-reduce:transition-none"
            />
            {navLinks.map((l) => {
              const id = l.href.replace("/#", "");
              const isActive = active === id;
              return (
                <li key={l.label}>
                  <SmartLink
                    href={l.href}
                    data-section={id}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "relative block rounded-full px-4 py-2 text-[15px] leading-[1.2] font-medium transition-colors duration-300",
                      isActive ? "text-white" : "text-aea-muted hover:text-white",
                    )}
                  >
                    {l.label}
                  </SmartLink>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <ButtonLink href={links.join} className="hidden px-5! py-3! text-[15px]! desk:inline-flex">
              Join Us ↗
            </ButtonLink>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
              className={cn(
                "aea-hairline flex size-10 cursor-pointer items-center justify-center rounded-full text-white transition-colors duration-300 [--aea-line:rgba(255,255,255,0.18)] desk:hidden",
                open ? "bg-white/10" : "hover:bg-white/5",
              )}
            >
              {open ? <CloseIcon className="size-5" /> : <MenuIcon className="size-5" />}
            </button>
          </div>
        </nav>
      </div>

      {/* Tablet + phone: full-screen menu */}
      <div
        id="mobile-menu"
        aria-hidden={!open}
        inert={!open}
        className={cn(
          "fixed inset-0 z-40 flex flex-col bg-aea-bg/95 px-5 pt-24 pb-8 backdrop-blur-2xl transition-[opacity,visibility] duration-500 ease-aea motion-reduce:transition-none tab:px-8 desk:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <div aria-hidden="true" className="aea-card-grid pointer-events-none absolute inset-0 -z-10 opacity-60" />
        <ul className="flex flex-col">
          {navLinks.map((l, i) => {
            const id = l.href.replace("/#", "");
            const isActive = active === id;
            return (
              <li
                key={l.label}
                style={{ transitionDelay: open ? `${80 + i * 50}ms` : "0ms" }}
                className={cn(
                  "border-b border-white/[0.08] transition-[opacity,transform] duration-500 ease-aea motion-reduce:transition-none",
                  open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
                )}
              >
                <SmartLink
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive ? "location" : undefined}
                  className="group flex items-baseline gap-4 py-4"
                >
                  <span className={cn("w-6 text-[12px] font-semibold tracking-[0.1em]", isActive ? "text-aea-accent" : "text-aea-muted")}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={cn(
                      "font-display text-[40px] leading-none uppercase transition-colors duration-300 tab:text-[48px]",
                      isActive ? "text-aea-accent" : "text-white group-hover:text-aea-accent-bright",
                    )}
                  >
                    {l.label}
                  </span>
                  <span aria-hidden="true" className="ml-auto text-[20px] text-aea-muted transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </SmartLink>
              </li>
            );
          })}
        </ul>
        <div
          style={{ transitionDelay: open ? "380ms" : "0ms" }}
          className={cn(
            "mt-auto flex flex-col gap-5 transition-[opacity,transform] duration-500 ease-aea motion-reduce:transition-none",
            open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
          )}
        >
          <ButtonLink href={links.join} onClick={() => setOpen(false)} className="w-full">
            Join Us ↗
          </ButtonLink>
          {contact?.href && (
            <p className="text-center text-[14px] leading-[1.45] text-aea-muted">
              <a href={contact.href} className="text-white underline-offset-4 hover:underline">
                {contact.value}
              </a>
              {place ? ` · ${place.value}` : null}
            </p>
          )}
        </div>
      </div>
    </>
  );
}
