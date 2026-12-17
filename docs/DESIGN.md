# Design system

The visual theme is **"Blueprint"**: midnight navy, an electric-lime accent and cobalt-blue gradients, with heavy condensed display type. Everything below is defined in `src/app/globals.css` and `src/components/aea/primitives.tsx`.

## Colour tokens

Defined in the `@theme` block of `globals.css`; use them as Tailwind utilities (`bg-aea-surface`, `text-aea-accent`, …).

| Token | Value | Use |
|---|---|---|
| `aea-bg` | `#070b14` | Page background |
| `aea-surface` | `#0d1422` | Cards, alternate section bands |
| `aea-surface-hover` | `#141e33` | Card hover |
| `aea-paper` | `#eef2f8` | Light "Who we are" card |
| `aea-ink` | `#0a1020` | Text on light surfaces, dark button |
| `aea-muted` | `#94a3b8` | Secondary text on dark |
| `aea-paper-muted` | `#475569` | Secondary text on light |
| `aea-accent` | `#c6f432` | Lime accent: primary buttons, numbers, labels |
| `aea-accent-bright` | `#d9ff66` | Accent hover |
| `aea-cobalt` | `#3355ff` | Gradients, glows, photo tint |
| `aea-cobalt-deep` | `#0c1450` | Gradient ends |

Lime is a light colour: **text on lime must be `aea-ink`, never white.**

## Typography

| Role | Font | Phone → tablet → desktop |
|---|---|---|
| Hero headline (`h1`) | Anton, uppercase | 44–56 → 80 → 102 px (scales with viewport on small phones) |
| Section title (`SectionTitle`) | Anton, uppercase | 38 → 56 → 72 px |
| Small display (`text.displaySm`) | Anton, uppercase | 28 → 32 → 40 px |
| Card title (`text.cardTitle`) | Geist 600 | 20 → 24 px |
| Body (`text.body` / `text.bodyLg`) | Geist 400 | 15 → 16 px / 16 → 18 px |
| Label (`text.label`) | Geist 500, uppercase, tracked | 12 → 14 px |

Headings use `text-wrap: balance`, paragraphs `text-wrap: pretty`.

## Layout

- **Breakpoints:** mobile-first, with custom variants `tab:` (≥ 810 px) and `desk:` (≥ 1200 px). Don't use Tailwind's `md:`/`lg:`.
- **Container:** 1280 px max, side gutters 20 / 32 / 40 px — use the `Section` primitive.
- **Section rhythm:** 64 / 88 / 120 px vertical padding.
- **Dividers:** `aea-rule-t` / `aea-rule-b` draw 1 px lines with pseudo-elements so they take no layout space; colour via `[--aea-rule:…]`.
- **Card borders:** `aea-hairline` draws a border overlay that follows `border-radius`; colour via `[--aea-line:…]`.

## Components (`primitives.tsx`)

| Component | Purpose |
|---|---|
| `Section` | Full-bleed section with container and gutters |
| `SectionTitle` | Anton section heading |
| `Eyebrow` | Section label pill — travelling lime→cobalt gradient border, glowing pulse dot, text sheen. `tone="light"` for the paper card |
| `Chip` | Smaller glass pill used on top of photos |
| `ButtonLink` / `buttonClass` | `primary` (lime), `secondary` (outline glass), `dark` |
| `SmartLink` | Uses `next/link` for local paths, a plain `<a>` otherwise |
| `text` | Shared type-scale class strings |

## Motion

All motion is disabled under `prefers-reduced-motion: reduce` (block at the end of `globals.css`). Keep it that way when adding new animation.

| Effect | Where | How |
|---|---|---|
| Scroll reveal (fade, rise, de-blur) | Most section blocks | `<Reveal>` adds `data-shown` via IntersectionObserver; **replays** each time a block re-enters the viewport |
| Staggered children | Card grids and lists | Add `aea-stagger` to a `<Reveal>`; each child animates 90 ms after the previous |
| Word-by-word headline | Hero `h1` | `.aea-word` masks, CSS keyframes on load |
| Cursor spotlight + glowing border + lift | Team, role, project and join cards | Add `aea-spot` (plus `aea-hairline`); `PointerFX` feeds cursor position |
| 3D tilt | Team cards | `data-tilt` attribute on an `aea-spot` card |
| Count-up | Stats | `<CountUp value="500+" />`, replays on re-entry |
| Marquee | Discipline strip | `.aea-marquee` on a duplicated list; pauses on hover |
| Orbiting rings, drifting glow | Hero, closing banner | CSS keyframes |
| Scroll progress bar | Top of the viewport | `<ScrollProgress />` |
| Film grain | Whole page | `body::after` noise overlay |

The shared easing is `--ease-aea: cubic-bezier(0.22, 1, 0.36, 1)` (Tailwind: `ease-aea`).

## Photos

Photos are rendered greyscale with a cobalt `mix-blend-color` overlay so any image sits in the palette. See `Hero` and `About` in `sections.tsx`.
