<div align="center">

<img src="public/brand/logo-lockup.png" alt="AEA — All Engineers Association" height="72" />

# aea.org.in

Official website of the **All Engineers Association (AEA)**, Siliguri, West Bengal.
*Voice of Engineers. Built for what's next.*

</div>

---

## Overview

A single-page site that introduces the association, its six engineering departments, upcoming events, leadership, open roles and member projects, and lets students join: they verify their email with a one-time code (or Google) and get an AEA member ID straight away.

| | |
|---|---|
| **Framework** | [Next.js 16](https://nextjs.org) (App Router) · React 19 · TypeScript (strict) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com) with custom design tokens |
| **Fonts** | Anton (display) and Geist (text), self-hosted via `next/font/local` |
| **Data** | PostgreSQL (Prisma Postgres) through [Prisma ORM 7](https://www.prisma.io/orm) |
| **Sign-in** | [Better Auth](https://www.better-auth.com) — email one-time code; Google through [Firebase Authentication](https://firebase.google.com/docs/auth) |
| **Email** | [Resend](https://resend.com) |
| **Hosting** | [Vercel](https://vercel.com), deployed from GitHub Actions on every push to `main` |

## Getting started

Requirements: **Node.js 24+** and **pnpm 11** (`corepack enable` will pick up the version pinned in `package.json`).

```bash
git clone https://github.com/All-Engineers-Association/aea.org.in.git
cd aea.org.in
pnpm install          # also generates the Prisma client
cp .env.example .env.local
```

Fill in `.env.local` (each variable is explained there). For the join form you need a PostgreSQL database — a free [Prisma Postgres](https://www.prisma.io/postgres) database, or a local PostgreSQL — and `BETTER_AUTH_SECRET`. Google (Firebase) and Resend are optional locally: without `RESEND_API_KEY`, sign-in codes are printed in the `pnpm dev` terminal.

```bash
pnpm db:migrate       # create the tables
pnpm dev
```

Open http://localhost:3000. The rest of the page works without a database.

### Scripts

| Command | What it does |
|---|---|
| `pnpm dev` | Start the development server with hot reload |
| `pnpm build` | Production build |
| `pnpm start` | Serve the production build |
| `pnpm lint` | ESLint |
| `pnpm typecheck` | TypeScript, no emit |
| `pnpm check` | Lint + typecheck + build — run before every commit (CI runs this too) |
| `pnpm db:migrate` | After editing `prisma/schema.prisma`: create a migration and apply it to your database |
| `pnpm db:deploy` | Apply committed migrations (CI does this before each production deploy) |
| `pnpm db:studio` | Browse the database in Prisma Studio |
| `pnpm import:members` | Import members from the old site's MongoDB export — see [Members](#members) |

## Project structure

```
src/
  app/
    api/auth/[...all]/  # Better Auth endpoints (codes, Google, session, sign-out)
    api/members/        # me (current membership), register (join form)
    layout.tsx          # <html>, fonts, metadata (title, description, icons, Open Graph)
    page.tsx            # Composes the page from sections
    globals.css         # Design tokens, breakpoints, custom utilities, animations
  components/aea/
    content.ts          # ALL page copy — edit text here
    sections.tsx        # Hero, Departments, Events, Team, Roles, Projects, Join, Footer…
    site-nav.tsx        # Fixed top nav + mobile menu (client)
    forms.tsx           # Join flow: email code / Google → details → member ID (client)
    reveal.tsx          # Scroll-reveal wrapper (client)
    effects.tsx         # Cursor spotlight/tilt, count-up, scroll progress (client)
    primitives.tsx      # Section, Eyebrow pill, Chip, buttons, type scale
    icons.tsx           # Decorative SVGs and menu icons
  lib/
    auth.ts             # Better Auth server config
    firebase-google.ts  # Google sign-in: checks the Firebase token, starts a Better Auth session
    firebase-client.ts  # Opens Google's popup through Firebase (loaded on click)
    auth-client.ts      # Better Auth browser client
    members.ts          # Registration, member IDs, linking accounts to members
    member-options.ts   # Departments and years (form, API and import share these)
    email.ts            # Resend emails (sign-in code, welcome)
    prisma.ts           # Database client
    utils.ts            # cn() class-name helper
  generated/prisma/     # Generated Prisma client (gitignored)
prisma/
  schema.prisma         # Database tables
  migrations/           # SQL migrations, applied in order
scripts/
  import-legacy-members.ts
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

Production: **https://aea.org.in** (Vercel project `aea.org.in` under *Ayush CH's projects*; also reachable at `aeaorgin.vercel.app`).

**Every push to `main` deploys automatically.** The `deploy` job in `.github/workflows/ci.yml` runs after lint, typecheck and build pass, and ships the build to Vercel production with the Vercel CLI. Pull requests run the checks only.

> Why not Vercel's built-in GitHub integration? This repo is private and owned by an organization, which Vercel's free Hobby plan can't connect. Deploying from GitHub Actions avoids that; switching to the native integration would require Vercel Pro or a public repo.

To deploy again without a code change (for example after changing environment variables), open *Actions → CI → Run workflow* on `main`. Vercel's own *Redeploy* button doesn't work here, because the deployments are built in GitHub Actions. Before deploying, the workflow applies any new database migrations (`pnpm db:deploy`). Vercel doesn't pass "Sensitive" variables to the workflow, so it reads the database URL from a **GitHub Actions secret**: add `DIRECT_DATABASE_URL` (or `DATABASE_URL`) under *Settings → Secrets and variables → Actions*. The step is skipped while neither secret is set.

**Environment variables on Vercel** (*Settings → Environment Variables*, Production): `DATABASE_URL` (pooled), `DIRECT_DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `RESEND_API_KEY`, `EMAIL_FROM`, and the four `NEXT_PUBLIC_FIREBASE_*` values for Google sign-in. The Firebase values are built into the page, so don't mark them Sensitive (the build would only see a placeholder) and redeploy after changing them. Server-only values (database, auth secret, Resend) can be Sensitive. See `.env.example` for what each one is.

**Setup (already done — only needed if it breaks):**

- Repository secret `VERCEL_TOKEN`: a token from https://vercel.com/account/tokens, scoped to *Ayush CH's projects*. Add or rotate it with `gh secret set VERCEL_TOKEN --repo All-Engineers-Association/aea.org.in`.
- `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID` are set in the workflow; they come from `.vercel/project.json` after `vercel link`.

**Manual deploy** (from a machine logged in with `vercel login`):

```bash
vercel deploy --prod
```

**Custom domain:** add `aea.org.in` in the Vercel project under *Settings → Domains* and create the DNS record Vercel shows at the domain registrar. `metadataBase` in `src/app/layout.tsx` is already set to `https://aea.org.in` so social-share images resolve once the domain is live.

## Known limitations

- **Photos.** `public/images/hero-team.jpg` and `about-presentation.jpg` are AEA's own. The hero photo is 1448 px wide, a little soft on large high-resolution screens; a ≥ 2048 px original would be sharper (see docs/CONTENT.md).
- **Projects** link out to the members-only portal on the previous site (`aea-club-website.vercel.app/projects.html`).

## Members

Joining has no approval step. A visitor verifies their email (6-digit code, or Google), fills in name, department, year and an optional message, and is a member at once with an ID like `AEA-2026-0099`. IDs are numbered per year without gaps, and a welcome email repeats the ID.

**Google sign-in** runs through Firebase Authentication, but only for the Google popup. The browser gets a Firebase ID token and sends it to `/api/auth/sign-in/firebase-google`, which checks it against Google's public keys (project, issuer, signature, a sign-in from the last 5 minutes, a verified email) and starts the same Better Auth session that email codes do. Firebase keeps no session and stores nothing we rely on; users, accounts and sessions all live in Postgres. Setup: in the Firebase console, enable *Authentication → Sign-in method → Google*, add the site's domains under *Authentication → Settings → Authorized domains*, register a web app, and copy its config into the `NEXT_PUBLIC_FIREBASE_*` variables.

Members imported from the old site keep their IDs. The first time they sign in with the same email, their account is linked to the existing record, so they are not asked to join again.

**Importing from the old site (MongoDB).** Export the `members` collection (`mongoexport --db aeaclub --collection members --jsonArray`), then:

```bash
pnpm import:members path/to/members.json --exclude AEA-2026-0082,AEA-2026-0083   # dry run: checks and counts
pnpm import:members path/to/members.json --exclude AEA-2026-0082,AEA-2026-0083 --apply
```

The dry run validates every record and prints counts and member IDs only — never names or emails. `--apply` writes everything in one transaction, skips members already in the database (so it is safe to re-run), turns `pending` members into approved ones, and moves the ID counter past the highest ID the old site issued, including excluded ones. Keep the export file out of the repository, and delete it once the import is checked: it contains members' personal data.

## Contributing

1. Create a branch from `main` (`feat/…`, `fix/…`, `content/…`).
2. Make your change and run `pnpm check`.
3. Open a pull request — CI runs the same check. Merging to `main` deploys to production.

Questions: **supportaeac@gmail.com**

## License

Code is released under the [MIT License](LICENSE) (the project was bootstrapped from an MIT-licensed Next.js template, whose notice is retained). Fonts are licensed under the SIL Open Font License. The AEA name and logo belong to the All Engineers Association and are not covered by the code license.
