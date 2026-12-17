<div align="center">

<img src="public/brand/logo-lockup.png" alt="AEA — All Engineers Association" height="72" />

# aea.org.in

Official website of **AEA Club — All Engineers Association**, Siliguri, West Bengal.
*Voice of Engineers. Built for what's next.*

</div>

---

## Overview

A single-page site that introduces the club, its six engineering departments, upcoming events, leadership, open roles and member projects, and lets students apply to join.

| | |
|---|---|
| **Framework** | [Next.js 16](https://nextjs.org) (App Router) · React 19 · TypeScript (strict) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com) with custom design tokens |
| **Fonts** | Anton (display) and Geist (text), self-hosted via `next/font/local` |
| **Hosting** | [Vercel](https://vercel.com), deployed from GitHub Actions on every push to `main` |

## Getting started

Requirements: **Node.js 24+** and **pnpm 11** (`corepack enable` will pick up the version pinned in `package.json`).

```bash
git clone https://github.com/All-Engineers-Association/aea.org.in.git
cd aea.org.in
pnpm install
pnpm dev
```

Open http://localhost:3000.

### Scripts

| Command | What it does |
|---|---|
| `pnpm dev` | Start the development server with hot reload |
| `pnpm build` | Production build |
| `pnpm start` | Serve the production build |
| `pnpm lint` | ESLint |
| `pnpm typecheck` | TypeScript, no emit |
| `pnpm check` | Lint + typecheck + build — run before every commit (CI runs this too) |

## Project structure

```
src/
  app/
    layout.tsx          # <html>, fonts, metadata (title, description, icons, Open Graph)
    page.tsx            # Composes the page from sections
    globals.css         # Design tokens, breakpoints, custom utilities, animations
  components/aea/
    content.ts          # ALL page copy — edit text here
    sections.tsx        # Hero, Departments, Events, Team, Roles, Projects, Join, Footer…
    site-nav.tsx        # Fixed top nav + mobile menu (client)
    forms.tsx           # Join form (client)
    reveal.tsx          # Scroll-reveal wrapper (client)
    effects.tsx         # Cursor spotlight/tilt, count-up, scroll progress (client)
    primitives.tsx      # Section, Eyebrow pill, Chip, buttons, type scale
    icons.tsx           # Decorative SVGs and menu icons
  lib/utils.ts          # cn() class-name helper
public/
  brand/                # Logo lockup, round badge, favicon
  fonts/                # Anton + Geist woff2
  images/               # Photos
docs/
  CONTENT.md            # How to update text, people, events, images
  DESIGN.md             # Theme, layout, motion and component reference
  brand/                # Original logo artwork
```

## Updating the site

Most changes are text-only and happen in **`src/components/aea/content.ts`** — team members, departments, the upcoming event, open roles, projects, contact details. See **[docs/CONTENT.md](docs/CONTENT.md)** for a field-by-field guide, including how to swap photos and the logo.

For colours, spacing, animations and components, see **[docs/DESIGN.md](docs/DESIGN.md)**.

## Deployment

Production: **https://aeaorgin.vercel.app** (Vercel project `aea.org.in` under *Ayush CH's projects*).

**Every push to `main` deploys automatically.** The `deploy` job in `.github/workflows/ci.yml` runs after lint, typecheck and build pass, and ships the build to Vercel production with the Vercel CLI. Pull requests run the checks only.

> Why not Vercel's built-in GitHub integration? This repo is private and owned by an organization, which Vercel's free Hobby plan can't connect. Deploying from GitHub Actions avoids that; switching to the native integration would require Vercel Pro or a public repo.

**Setup (already done — only needed if it breaks):**

- Repository secret `VERCEL_TOKEN`: a token from https://vercel.com/account/tokens, scoped to *Ayush CH's projects*. Add or rotate it with `gh secret set VERCEL_TOKEN --repo All-Engineers-Association/aea.org.in`.
- `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID` are set in the workflow; they come from `.vercel/project.json` after `vercel link`.

**Manual deploy** (from a machine logged in with `vercel login`):

```bash
vercel deploy --prod
```

**Custom domain:** add `aea.org.in` in the Vercel project under *Settings → Domains* and create the DNS record Vercel shows at the domain registrar. `metadataBase` in `src/app/layout.tsx` is already set to `https://aea.org.in` so social-share images resolve once the domain is live.

## Known limitations

- **The join form doesn't send anywhere yet.** It validates in the browser and shows a confirmation, but there is no backend. Wire `onSubmit` in `src/components/aea/forms.tsx` to a service (Formspree, a Google Apps Script, a Next.js route handler, etc.) before relying on it.
- **Placeholder photos.** `public/images/hero-auditorium.jpg` and `about-mingling.jpg` are stock event photos, not AEA's. Replace them with club photos (see docs/CONTENT.md).
- **Projects** link out to the members-only portal on the previous site (`aea-club-website.vercel.app/projects.html`).

## Contributing

1. Create a branch from `main` (`feat/…`, `fix/…`, `content/…`).
2. Make your change and run `pnpm check`.
3. Open a pull request — CI runs the same check. Merging to `main` deploys to production.

Questions: **supportaeac@gmail.com**

## License

Code is released under the [MIT License](LICENSE) (the project was bootstrapped from an MIT-licensed Next.js template, whose notice is retained). Fonts are licensed under the SIL Open Font License. The AEA name and logo belong to AEA Club and are not covered by the code license.
