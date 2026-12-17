"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { links, navLinks } from "./content";
import { CloseIcon, MenuIcon } from "./icons";
import { ButtonLink, SmartLink } from "./primitives";

export function Logo({ className }: { className?: string }) {
  return (
    <SmartLink href="/#top" aria-label="AEA Club — All Engineers Association, home" className={cn("flex h-10 items-center", className)}>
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

export function SiteNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed inset-x-0 top-0 z-50">
      <nav
        aria-label="Main navigation"
        className={cn(
          "relative overflow-clip bg-aea-bg/82 px-5 backdrop-blur-[16px] transition-[height] duration-500 ease-aea desk:h-20! desk:px-10",
          open ? "h-[414px] tab:h-[435px]" : "h-[72px]",
        )}
      >
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-white/8" />

        {/* Desktop ≥1200px */}
        <div className="hidden h-20 items-center justify-between desk:flex">
          <Logo />
          <ul className="flex items-center gap-8">
            {navLinks.map((l) => (
              <li key={l.label}>
                <SmartLink
                  href={l.href}
                  className={cn(
                    "text-[16px] leading-[1.2] font-medium transition-colors duration-300 hover:text-white",
                    "text-aea-muted",
                  )}
                >
                  {l.label}
                </SmartLink>
              </li>
            ))}
          </ul>
          <ButtonLink href={links.join}>Join the club ↗</ButtonLink>
        </div>

        {/* Tablet + phone */}
        <div className="desk:hidden">
          <div className="flex h-[72px] items-center justify-between">
            <Logo />
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="aea-hairline flex size-11 items-center justify-center rounded-full text-white [--aea-line:rgba(255,255,255,0.2)]"
            >
              {open ? <CloseIcon className="size-[22px]" /> : <MenuIcon className="size-[22px]" />}
            </button>
          </div>
          <ul
            className={cn(
              "flex flex-col gap-[18px] pt-4 pb-7 transition-opacity duration-300",
              open ? "opacity-100" : "pointer-events-none opacity-0",
            )}
            aria-hidden={!open}
          >
            {navLinks.map((l) => (
              <li key={l.label}>
                <SmartLink
                  href={l.href}
                  tabIndex={open ? 0 : -1}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "block w-fit font-display text-[28px] leading-[1.05] uppercase transition-colors duration-300 hover:text-white tab:text-[32px]",
                    "text-aea-muted",
                  )}
                >
                  {l.label}
                </SmartLink>
              </li>
            ))}
          </ul>
          <div className={cn("pb-7 transition-opacity duration-300", open ? "opacity-100" : "pointer-events-none opacity-0")}>
            <ButtonLink href={links.join} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)} className="w-full">
              Join the club ↗
            </ButtonLink>
          </div>
        </div>
      </nav>
    </div>
  );
}
