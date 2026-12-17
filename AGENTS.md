<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AEA Club website — agent guide

Single-page marketing site for AEA Club (All Engineers Association), built with Next.js 16 (App Router), React 19, TypeScript (strict) and Tailwind CSS v4. Read `README.md` and `docs/` before making changes.

## Commands
- `pnpm dev` — dev server on http://localhost:3000
- `pnpm check` — lint + typecheck + production build (run before every commit)

## Where things live
- `src/components/aea/content.ts` — **all page copy**. Content edits go here, not in components.
- `src/components/aea/sections.tsx` — page sections (server components).
- `src/components/aea/{site-nav,forms,reveal,effects}.tsx` — client components (menu, forms, scroll reveal, pointer/count-up effects).
- `src/components/aea/primitives.tsx` — shared building blocks (`Section`, `Eyebrow`, `Chip`, buttons, type scale).
- `src/app/globals.css` — design tokens (`--color-aea-*`), breakpoints (`tab:` 810px, `desk:` 1200px) and all custom CSS (`aea-*` utilities, keyframes).
- `public/{brand,fonts,images}` — logo files, self-hosted fonts, photos.

## Conventions
- Mobile-first Tailwind; use the `tab:` / `desk:` variants, not `md:` / `lg:`.
- Use the `--color-aea-*` tokens (`bg-aea-surface`, `text-aea-accent`, …); don't hard-code new colours.
- Every animation must respect `prefers-reduced-motion` (see the block at the end of `globals.css`).
- Named exports, PascalCase components, 2-space indentation, no `any`.
- Local links (`/#team`) go through `SmartLink`; external links stay plain anchors.
