import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import { Fragment, type ReactNode } from "react";
import { isGoogleSignInEnabled } from "@/lib/auth-config";
import { cn } from "@/lib/utils";
import * as c from "./content";
import { JoinForm } from "./forms";
import { CountUp } from "./effects";
import { CtaRings, HeroRings } from "./icons";
import { ButtonLink, Chip, Eyebrow, Section, SectionTitle, SmartLink, text } from "./primitives";
import { Reveal } from "./reveal";
import { Logo } from "./site-nav";

/* ------------------------------------------------------------------ Hero */

export function Hero() {
  const h = c.hero;
  return (
    <section
      id="top"
      className="relative flex flex-col items-center overflow-hidden bg-aea-bg px-5 pt-[120px] pb-14 tab:px-8 tab:pt-[140px] tab:pb-[72px] desk:px-10 desk:pt-[168px] desk:pb-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-360px] left-[-300px] h-[560px] w-[760px] rounded-full bg-aea-cobalt opacity-45 blur-[160px] animate-[aea-float_14s_ease-in-out_infinite] tab:top-[-420px] tab:left-[120px] tab:h-[720px] tab:w-[960px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-size-[64px_64px] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_40%,transparent_100%)]"
      />
      <HeroRings className="motion-safe-spin pointer-events-none absolute animate-[aea-spin_90s_linear_infinite] opacity-25 tab:opacity-100 top-[60px] right-[-360px] size-[560px] tab:top-10 tab:size-[820px] desk:right-[-260px]" />

      <div className="relative flex w-full max-w-[1280px] flex-col gap-10">
        <Reveal onMount delay={0.05} duration={0.9} y={20}>
          <Eyebrow>
            {h.badge.split(" · ")[0]}
            <span className="hidden tab:inline"> · {h.badge.split(" · ").slice(1).join(" · ")}</span>
          </Eyebrow>
        </Reveal>
        <h1 className="max-w-[980px] font-display text-[clamp(44px,13.5vw,56px)] leading-[0.95] font-normal text-balance text-white uppercase tab:text-[80px] desk:text-[102px]">
          {h.title.split(" ").map((word, i) => (
            <Fragment key={i}>
              {i > 0 && " "}
              <span className="aea-word" style={{ ["--i" as string]: i }}>
                <span>{word}</span>
              </span>
            </Fragment>
          ))}
        </h1>

        <Reveal onMount delay={0.3} duration={0.9} y={24} className="flex flex-col gap-8 tab:max-w-[560px]">
          <p className={text.bodyLg}>{h.lead}</p>
          <div className="flex flex-wrap items-center gap-3">
            <ButtonLink href={c.links.join}>Enter the network</ButtonLink>
            <ButtonLink href={c.links.story} variant="secondary">
              Explore AEA
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal
          as="figure"
          onMount
          delay={0.45}
          duration={1}
          y={48}
          scale={0.98}
          className="relative flex h-[360px] w-full flex-col justify-end overflow-hidden rounded-[28px] p-5 tab:h-[440px] tab:p-8 desk:h-[560px]"
        >
          <Image
            src={h.image.src}
            alt={h.image.alt}
            fill
            preload
            sizes="(min-width: 1360px) 1280px, 100vw"
            className="object-cover object-[42%_30%] grayscale"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-aea-cobalt opacity-55 mix-blend-color" />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,11,20,0)_40%,rgba(7,11,20,0.85)_100%)]"
          />
          <ul className="relative flex flex-wrap items-center gap-2.5">
            {h.facts.map((f, i) => (
              // Phones show two chips so they don't cover the faces in the photo.
              <li key={f} className={i >= 2 ? "max-tab:hidden" : undefined}>
                <Chip>{f}</Chip>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------- Shared headers */

function SplitHeader({
  title,
  aside,
  titleClassName,
  asideClassName,
  className,
}: {
  title: ReactNode;
  aside?: ReactNode;
  titleClassName?: string;
  asideClassName?: string;
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-6 tab:flex-row tab:items-end tab:gap-x-12 tab:gap-y-8",
        className,
      )}
    >
      <div className={cn("flex min-w-0 flex-col gap-6 tab:flex-1", titleClassName)}>{title}</div>
      {aside && <div className={cn("flex shrink-0 flex-col items-start gap-6", asideClassName)}>{aside}</div>}
    </Reveal>
  );
}

/* ------------------------------------------------ Discipline strip */

export function DisciplineStrip() {
  return (
    <section className="relative flex flex-col items-center aea-rule-t aea-rule-b [--aea-rule:rgba(255,255,255,0.1)] bg-aea-bg px-5 py-14 tab:px-8 tab:py-[72px] desk:px-10 desk:py-[88px]">
      <div className="flex w-full max-w-[1280px] flex-col gap-12">
        <Reveal className="flex flex-col gap-6 tab:flex-row tab:items-end tab:gap-12">
          <h3 className="font-display text-[24px] leading-[1.05] font-normal text-balance text-white uppercase tab:flex-1 tab:text-[32px] desk:text-[40px]">
            {c.stripTitle}
          </h3>
          <p className={cn(text.body, "tab:w-[460px] tab:shrink-0")}>{c.stripBody}</p>
        </Reveal>
        <Reveal
          delay={0.1}
          className="aea-hairline aea-marquee-wrap overflow-hidden rounded-[20px] [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]"
        >
          <ul className="aea-marquee flex w-max">
          {[...c.departments.items, ...c.departments.items].map((d, i) => (
            <li
              key={d.name + i}
              aria-hidden={i >= c.departments.items.length}
              className="flex items-center justify-center gap-2.5 px-10 py-[22px] tab:py-8"
            >
              <span aria-hidden="true" className="inline-flex h-5 w-7 shrink-0 items-center justify-center overflow-hidden text-[15px] leading-none font-semibold whitespace-nowrap text-aea-accent">
                {d.glyph}
              </span>
              <span className="text-[18px] leading-[1.35] font-semibold whitespace-nowrap text-aea-muted">{d.name}</span>
              <span aria-hidden="true" className="ml-10 text-aea-muted/40">✦</span>
            </li>
          ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- About */

export function About() {
  const a = c.about;
  return (
    <Section id="story" className="pt-4 pb-16 tab:pt-6 tab:pb-[88px] desk:pt-10 desk:pb-[120px]">
      <Reveal className="flex flex-col gap-8 rounded-[32px] bg-aea-paper px-6 py-7 tab:gap-10 tab:p-12 desk:flex-row desk:items-center desk:gap-16 desk:p-16">
        <div className="flex flex-col items-start gap-7 desk:flex-1">
          <Eyebrow tone="light">{a.eyebrow}</Eyebrow>
          <SectionTitle as="h2" className="text-aea-ink">
            {a.title}
          </SectionTitle>
          <div className="flex flex-col gap-4">
            {a.body.map((p) => (
              <p key={p} className="text-[16px] leading-[1.6] text-pretty text-aea-paper-muted">
                {p}
              </p>
            ))}
          </div>
          <ButtonLink href={c.links.departments} variant="dark">
            {a.cta}
          </ButtonLink>
        </div>
        <figure className="relative h-[280px] w-full overflow-hidden rounded-[20px] tab:h-[420px] desk:h-[520px] desk:flex-1">
          <Image
            src={a.image.src}
            alt={a.image.alt}
            fill
            sizes="(min-width: 1200px) 544px, 100vw"
            className="object-cover object-[30%_50%]"
          />
        </figure>
      </Reveal>
    </Section>
  );
}

/* ------------------------------------------------------------- Stats */

export function Stats() {
  const s = c.stats;
  return (
    <Section className="bg-[linear-gradient(180deg,#070b14_0%,#0f1d4a_55%,#070b14_100%)]">
      <SplitHeader
        className="tab:gap-x-16"
        title={
          <>
            <Eyebrow>{s.eyebrow}</Eyebrow>
            <SectionTitle>{s.title}</SectionTitle>
          </>
        }
        aside={<p className={text.bodyLg}>{s.body}</p>}
        asideClassName="tab:w-[440px] tab:shrink"
      />
      <Reveal delay={0.1} className="aea-stagger grid grid-cols-2 gap-6 tab:gap-8 desk:grid-cols-4">
        {s.items.map((item) => (
          <div key={item.label} className="flex flex-col gap-2 aea-rule-t [--aea-rule:rgba(255,255,255,0.18)] pt-6">
            <p className="bg-[linear-gradient(180deg,#fff_30%,#94a3b8)] bg-clip-text font-display text-[52px] leading-none text-transparent uppercase tab:text-[64px] desk:text-[84px]">
              <CountUp value={item.value} />
            </p>
            <p className={cn(text.label, "text-aea-muted")}>{item.label}</p>
          </div>
        ))}
      </Reveal>
    </Section>
  );
}

/* ------------------------------------------- Numbered rows */

function NumberedRow({ marker, title, body }: { marker: string; title: string; body?: string }) {
  return (
    <li className="group/row flex flex-row gap-4 aea-rule-b py-5 transition-[padding,background-color] duration-500 ease-aea hover:bg-[linear-gradient(90deg,rgba(198,244,50,0.06),transparent_70%)] tab:flex-row tab:gap-8 tab:py-6 tab:hover:pl-4">
      <span className="w-9 shrink-0 pt-0.5 font-display text-[22px] leading-[1.05] text-aea-accent uppercase transition-[text-shadow] duration-500 group-hover/row:[text-shadow:0_0_24px_rgba(198,244,50,0.7)] tab:w-[120px] tab:pt-0 tab:shrink-0 tab:text-[32px] desk:text-[40px]">
        {marker}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-1.5 tab:gap-2 tab:pt-1.5">
        <h3 className={text.cardTitle}>{title}</h3>
        {body && <p className={text.body}>{body}</p>}
      </div>
    </li>
  );
}

/* --------------------------------------------------------- Departments */

export function Departments() {
  const d = c.departments;
  return (
    <Section id="departments" className="bg-aea-surface">
      <div className="flex flex-col gap-10 desk:flex-row desk:items-start desk:gap-20">
        <Reveal className="flex flex-col items-start gap-6 desk:sticky desk:top-[120px] desk:w-[420px] desk:shrink-0">
          <Eyebrow>{d.eyebrow}</Eyebrow>
          <SectionTitle>{d.title}</SectionTitle>
          <p className={text.body}>{d.body}</p>
          <ButtonLink href={c.links.join} variant="secondary">
            Join Us
          </ButtonLink>
        </Reveal>
        <Reveal as="ul" delay={0.1} className="aea-stagger flex min-w-0 flex-1 flex-col aea-rule-t">
          {d.items.map((item, i) => (
            <NumberedRow key={item.name} marker={String(i + 1).padStart(2, "0")} title={item.name} body={item.body} />
          ))}
        </Reveal>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------- Event */

export function Event() {
  const e = c.event;
  return (
    <Section id="events">
      <div className="grid grid-cols-1 gap-10 tab:gap-14 desk:grid-cols-[minmax(0,1fr)_420px] desk:items-start desk:gap-16">
        <div className="flex flex-col gap-10 tab:gap-12">
          <Reveal className="flex flex-col items-start gap-6">
            <Eyebrow>{e.eyebrow}</Eyebrow>
            <div className="flex flex-col gap-3">
              <SectionTitle>{e.title}</SectionTitle>
              <p className={cn(text.displaySm, "text-aea-accent")}>{e.subtitle}</p>
            </div>
            <p className={cn(text.body, "max-w-[560px]")}>{e.body}</p>
            <ul className="flex flex-wrap gap-2">
              {e.badges.map((b) => (
                <li key={b}>
                  <Chip>{b}</Chip>
                </li>
              ))}
            </ul>
            <ButtonLink href={c.links.notify} variant="secondary">
              {e.cta}
            </ButtonLink>
          </Reveal>
          <Reveal delay={0.1} className="aea-stagger grid grid-cols-1 gap-6 tab:grid-cols-2 tab:gap-x-8 tab:gap-y-10">
            {e.details.map((d) => (
              <div key={d.label} className="flex flex-col gap-2 aea-rule-t [--aea-rule:rgba(198,244,50,0.6)] pt-5 tab:gap-3 tab:pt-6">
                <p className={cn(text.label, "text-aea-accent")}>{d.label}</p>
                <p className={cn(text.displaySm, "text-white")}>{d.value}</p>
                {"note" in d && d.note ? <p className={cn(text.small, "text-aea-muted")}>{d.note}</p> : null}
              </div>
            ))}
          </Reveal>
          <p className={cn(text.small, "-mt-4 text-aea-muted tab:-mt-6")}>{e.speakerCredentials}</p>
        </div>
        <Reveal delay={0.15} as="figure" className="mx-auto w-full max-w-[420px] desk:sticky desk:top-[120px]">
          <Image
            src={e.poster.src}
            alt={e.poster.alt}
            width={e.poster.width}
            height={e.poster.height}
            sizes="(min-width: 1200px) 420px, (min-width: 810px) 420px, 100vw"
            className="h-auto w-full rounded-[24px] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]"
          />
        </Reveal>
      </div>
      <Reveal delay={0.15} className="flex flex-col gap-4">
        <p className={cn(text.label, "text-aea-muted")}>{e.past.label}</p>
        <ul className="grid grid-cols-1 gap-4 tab:grid-cols-2 tab:gap-5 desk:grid-cols-3">
          {e.past.items.map((p) => {
            const hasImage = p.image ? existsSync(path.join(process.cwd(), "public", p.image.src.replace(/^\/+/, ""))) : false;
            return (
              <li
                key={p.title}
                className="aea-hairline aea-spot group/card flex flex-col gap-4 rounded-[20px] bg-aea-surface p-5 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.8)] [--aea-line:rgba(255,255,255,0.16)] hover:bg-aea-surface-hover tab:p-6"
              >
                {p.image ? (
                  hasImage ? (
                    <div className="overflow-hidden rounded-[14px] bg-aea-bg">
                      <Image
                        src={p.image.src}
                        alt={p.image.alt}
                        width={1022}
                        height={1280}
                        sizes="(min-width: 1200px) 420px, (min-width: 810px) 50vw, 100vw"
                        className="h-auto w-full"
                      />
                    </div>
                  ) : (
                    <div className="flex aspect-[4/5] w-full flex-col items-center justify-center gap-1 rounded-[14px] border border-dashed border-white/15 bg-aea-bg/60 p-4 text-center">
                      <span className={cn(text.label, "text-aea-muted")}>Event image</span>
                      <code className={cn(text.small, "text-aea-muted/80")}>{`public${p.image.src}`}</code>
                    </div>
                  )
                ) : null}
                <span className={cn(text.label, "w-fit rounded-full bg-white/8 px-3 py-1 text-aea-accent")}>
                  {p.kind}
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className={cn(text.cardTitle, "transition-colors duration-300 group-hover/card:text-aea-accent-bright")}>
                    {p.title}
                  </h3>
                  <p className={text.body}>{p.body}</p>
                </div>
                {p.details?.length ? (
                  <dl className="mt-auto grid grid-cols-2 gap-x-4 gap-y-4 aea-rule-t [--aea-rule:rgba(255,255,255,0.12)] pt-4">
                    {p.details.map((d) => (
                      <div key={d.label} className="flex flex-col gap-1">
                        <dt className={cn(text.label, "text-aea-accent")}>{d.label}</dt>
                        <dd className={text.itemTitle}>{d.value}</dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
              </li>
            );
          })}
        </ul>
      </Reveal>
    </Section>
  );
}

/* --------------------------------------------------------------- Team */

export function Team() {
  const t = c.team;
  return (
    <Section id="team">
      <SplitHeader
        title={
          <>
            <Eyebrow>{t.eyebrow}</Eyebrow>
            <SectionTitle>{t.title}</SectionTitle>
          </>
        }
        aside={
          <>
            <p className={text.body}>{t.body}</p>
            <ButtonLink href={c.links.join} variant="secondary">
              {t.cta}
            </ButtonLink>
          </>
        }
        asideClassName="tab:w-[420px]"
      />
      <p className={cn(text.small, "-mb-4 flex items-center gap-2 tab:hidden")}>
        Swipe to meet the team <span aria-hidden="true" className="text-aea-accent">→</span>
      </p>
      <Reveal
        delay={0.1}
        className="aea-stagger -mx-5 flex snap-x snap-mandatory scroll-pl-5 gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] tab:mx-0 tab:grid tab:snap-none tab:grid-cols-3 tab:gap-5 tab:overflow-visible tab:px-0 tab:pb-0 desk:grid-cols-5 [&::-webkit-scrollbar]:hidden"
      >
        {t.people.map((p) => (
          <article
            key={p.name}
            data-tilt
            className="aea-hairline aea-spot group/card flex w-[80%] shrink-0 snap-start flex-col overflow-hidden rounded-[20px] bg-aea-surface hover:bg-aea-surface-hover tab:w-auto"
          >
            <div
              aria-hidden="true"
              className="relative flex h-[150px] w-full items-center justify-center overflow-hidden bg-[linear-gradient(130deg,#3355ff,#1f2fb8,#0c1450,#2a3fd9,#3355ff)] bg-size-[300%_300%] animate-[aea-gradient_10s_ease-in-out_infinite] tab:h-[220px] desk:h-60"
            >
              <span className="font-display text-[72px] leading-none text-white/90 tab:text-[96px] transition-transform duration-700 ease-aea group-hover/card:scale-110 group-hover/card:-rotate-3">{p.initials}</span>
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,11,20,0)_55%,rgba(13,20,34,0.9)_100%)]" />
            </div>
            <div className="flex flex-1 flex-col gap-4 p-5 tab:p-6">
              <div className="flex flex-col gap-1">
                <span className={cn(text.label, "text-aea-accent")}>{p.role}</span>
                <h3 className={text.cardTitle}>{p.name}</h3>
              </div>
              <p className={text.body}>{p.bio}</p>
              <div className="mt-auto flex items-center justify-between gap-3 aea-rule-t [--aea-rule:rgba(255,255,255,0.12)] pt-4">
                <span className={text.small}>{p.tags.join(" · ")}</span>
                {p.linkedin && (
                  <SmartLink
                    href={p.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${p.name} on LinkedIn`}
                    className="text-[16px] leading-none font-medium text-white transition-colors duration-300 hover:text-aea-accent-bright"
                  >
                    ↗
                  </SmartLink>
                )}
              </div>
            </div>
          </article>
        ))}
      </Reveal>
    </Section>
  );
}

/* -------------------------------------------------------------- Roles */

export function Roles() {
  const r = c.roles;
  return (
    <Section className="bg-aea-surface">
      <SplitHeader
        title={
          <>
            <Eyebrow>{r.eyebrow}</Eyebrow>
            <SectionTitle>{r.title}</SectionTitle>
          </>
        }
        aside={<p className={text.body}>{r.body}</p>}
        asideClassName="tab:w-[420px] tab:shrink"
      />
      <Reveal delay={0.1} className="aea-stagger grid grid-cols-2 gap-3 tab:grid-cols-3 tab:gap-5 desk:grid-cols-5">
        {r.items.map((item, i) => (
          <SmartLink
            key={item.title}
            href={c.links.join}
            className="aea-hairline aea-spot flex flex-col gap-5 rounded-2xl bg-aea-bg p-4 last:col-span-2 hover:bg-aea-surface-hover tab:gap-8 tab:rounded-[20px] tab:p-6 tab:last:col-span-1"
          >
            <span className="font-display text-[28px] leading-none text-aea-accent tab:text-[40px]">{String(i + 1).padStart(2, "0")}</span>
            <div className="flex flex-col gap-2">
              <h3 className="flex flex-col text-[17px] leading-[1.25] font-semibold text-white tab:text-[24px]">
                {item.title}
                <span className="text-[13px] leading-[1.4] font-medium text-aea-muted tab:text-[15px]">Department</span>
              </h3>
              <p className="text-[12px] leading-[1.45] text-aea-muted tab:text-[14px]">{item.tags}</p>
            </div>
          </SmartLink>
        ))}
      </Reveal>
    </Section>
  );
}

/* ----------------------------------------------------------- Projects */

export function Projects() {
  const p = c.projects;
  return (
    <Section id="projects">
      <SplitHeader
        title={
          <>
            <Eyebrow>{p.eyebrow}</Eyebrow>
            <SectionTitle>{p.title}</SectionTitle>
            <p className={cn(text.body, "max-w-[560px]")}>{p.body}</p>
          </>
        }
        aside={
          <ButtonLink href={c.links.projects} variant="secondary">
            {p.cta}
          </ButtonLink>
        }
      />
      <Reveal delay={0.1} className="aea-stagger grid grid-cols-1 gap-4 tab:grid-cols-2 tab:gap-5">
        {p.items.map((item) => (
          <SmartLink
            key={item.title}
            href={c.links.projects}
            className="aea-hairline aea-spot flex flex-col gap-3.5 rounded-[20px] bg-aea-surface p-5 hover:bg-aea-surface-hover desk:p-8"
          >
            <div className="flex items-center gap-3">
              <span className={cn(text.label, "text-aea-accent")}>{item.category}</span>
              <span className={text.small}>{item.status}</span>
            </div>
            <h3 className={cn(text.cardTitle, "text-balance")}>{item.title}</h3>
            <p className={text.body}>{item.excerpt}</p>
            <div className="mt-auto flex items-center justify-between aea-rule-t [--aea-rule:rgba(255,255,255,0.12)] pt-3.5">
              <span className={text.small}>
                {item.stack} · {item.seats}
              </span>
              <span className="text-[16px] leading-[1.2] font-medium text-white">View project</span>
            </div>
          </SmartLink>
        ))}
      </Reveal>
    </Section>
  );
}

/* -------------------------------------------------------------- Final CTA */

export function FinalCta() {
  const f = c.finalCta;
  return (
    <Section className="pt-4 pb-16 tab:pt-6 tab:pb-[88px] desk:pt-10 desk:pb-[120px]">
      <Reveal className="relative flex flex-col items-center gap-8 overflow-hidden rounded-[32px] bg-[linear-gradient(160deg,#3355ff_0%,#1f2fb8_55%,#0c1450_100%)] px-6 py-16 text-center tab:px-10 tab:py-20 desk:px-12 desk:py-24">
        <CtaRings className="motion-safe-spin pointer-events-none absolute animate-[aea-spin_120s_linear_infinite] top-[-220px] right-[-220px] size-[640px]" />
        <SectionTitle className="relative max-w-[860px] text-center">{f.title}</SectionTitle>
        <p className="relative max-w-[538px] text-[18px] leading-[1.55] tracking-[0.08em] text-pretty text-white/86 uppercase">
          {f.body}
        </p>
        <div className="relative flex max-w-[202px] flex-wrap items-center justify-center gap-3">
          <ButtonLink href={c.links.join} variant="dark">
            Join Us
          </ButtonLink>
          <ButtonLink href={c.links.story} variant="secondary">
            Explore AEA
          </ButtonLink>
        </div>
      </Reveal>
    </Section>
  );
}

/* ------------------------------------------------------------------ Join */

export function Join() {
  const j = c.join;
  return (
    <Section id="join" className="aea-rule-t [--aea-rule:rgba(255,255,255,0.1)]">
      {/* Source order is the phone order (intro → form → contact tiles). On desktop the
          form moves to a right-hand column spanning both rows. */}
      <div className="grid grid-cols-1 gap-12 desk:grid-cols-[560px_minmax(0,1fr)] desk:grid-rows-[auto_1fr] desk:gap-x-20 desk:gap-y-7">
        <Reveal className="flex flex-col items-start gap-7">
          <Eyebrow>{j.eyebrow}</Eyebrow>
          <SectionTitle>{j.title}</SectionTitle>
          <p className={cn(text.body, "max-w-[520px]")}>{j.body}</p>
        </Reveal>
        <Reveal delay={0.1} className="flex min-w-0 desk:col-start-2 desk:row-span-2 desk:row-start-1 desk:self-start">
          <JoinForm departments={j.departments} years={j.years} copy={j.form} googleEnabled={isGoogleSignInEnabled} />
        </Reveal>
        <Reveal delay={0.15} className="desk:col-start-1 desk:row-start-2 desk:self-start">
          <ul className="grid w-full grid-cols-2 gap-3">
            {j.details.map((d) => (
              <li key={d.label} className={cn("aea-hairline aea-spot flex flex-col gap-1.5 rounded-2xl bg-aea-surface p-4 tab:p-5", d.href && "col-span-2 tab:col-span-1")}>
                <p className={cn(text.label, "text-aea-muted")}>{d.label}</p>
                {d.href ? (
                  <SmartLink
                    href={d.href}
                    className="w-fit text-[16px] leading-[1.2] font-medium text-white transition-colors duration-300 hover:text-aea-accent-bright"
                  >
                    {d.value}
                  </SmartLink>
                ) : (
                  <p className="text-[16px] leading-[1.2] font-medium text-white">{d.value}</p>
                )}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}

/* ----------------------------------------------------------------- Footer */

export function SiteFooter() {
  const f = c.footer;
  return (
    <footer className="relative flex flex-col items-center gap-10 overflow-clip bg-[linear-gradient(180deg,#070b14_0%,#070b14_45%,#13235e_100%)] px-5 pt-[72px] tab:gap-14 tab:px-8 tab:pt-20 desk:px-10 desk:pt-24">
      <div className="flex w-full max-w-[1280px] flex-col gap-14">
        <div className="flex flex-col gap-10 tab:flex-row tab:flex-wrap tab:gap-x-12 desk:flex-nowrap desk:gap-12">
          <div className="flex flex-col items-start gap-5 tab:w-full desk:w-auto desk:flex-1">
            <Logo className="h-16" />
            <h3 className={cn(text.displaySm, "text-white")}>{f.tagline}</h3>
            <p className={cn(text.body, "max-w-[320px]")}>{f.body}</p>
          </div>
          <nav aria-label="Explore" className="flex w-40 flex-col gap-3.5">
            <p className={cn(text.label, "text-aea-muted")}>Explore</p>
            {c.navLinks.map((l) => (
              <SmartLink
                key={l.label}
                href={l.href}
                className="w-fit text-[16px] leading-[1.2] font-medium text-white transition-colors duration-300 hover:text-aea-accent-bright"
              >
                {l.label}
              </SmartLink>
            ))}
          </nav>
          <div className="flex flex-col gap-3.5 tab:w-[240px]">
            <p className={cn(text.label, "text-aea-muted")}>Contact</p>
            {f.contact.map((item) =>
              item.href ? (
                <SmartLink
                  key={item.label}
                  href={item.href}
                  className="w-fit text-[16px] leading-[1.2] font-medium text-white transition-colors duration-300 hover:text-aea-accent-bright"
                >
                  {item.label} ↗
                </SmartLink>
              ) : (
                <p key={item.label} className="text-[16px] leading-[1.2] font-medium text-white">
                  {item.label}
                </p>
              ),
            )}
          </div>
          <div className="flex w-full flex-col items-start gap-4 tab:w-[300px]">
            <h3 className={text.cardTitle}>AEA // Entry point</h3>
            <p className={text.body}>Status: open. Access: everyone.</p>
            <ButtonLink href={c.links.join}>Join Us</ButtonLink>
          </div>
        </div>
        <div className="h-px w-full bg-white/14" />
        <div className="flex flex-col gap-4 tab:flex-row tab:items-center tab:justify-between">
          <p className={cn(text.label, "text-aea-muted")}>{f.motto}</p>
          <div className="flex items-center gap-6">
            <p className={text.small}>{f.copyright}</p>
            <SmartLink
              href="/#top"
              className="text-[14px] leading-[1.45] text-aea-muted transition-colors duration-300 hover:text-white"
            >
              Back to top ↑
            </SmartLink>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="w-full [container-type:inline-size]">
        <p className="text-center font-display text-[calc(100cqw/10.4)] leading-[0.86] whitespace-nowrap text-white select-none">
          ALL ENGINEERS ASSOCIATION
        </p>
      </div>
    </footer>
  );
}
