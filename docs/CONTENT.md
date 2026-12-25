# Updating content

Every piece of text on the page lives in **`src/components/aea/content.ts`**. Components never hard-code copy, so most updates are a one-file change. After editing, run `pnpm dev` to preview and `pnpm check` before committing.

## Page map

The page renders top to bottom in this order (`src/app/page.tsx`). Anchors can be linked from anywhere as `/#id`.

| # | Section | Export in `content.ts` | Anchor |
|---|---|---|---|
| 1 | Hero | `hero` | `#top` |
| 2 | Discipline marquee | `departments.items`, `stripTitle`, `stripBody` | — |
| 3 | Who we are | `about` | `#story` |
| 4 | Stats band | `stats` | — |
| 5 | Departments | `departments` | `#departments` |
| 6 | Upcoming event | `event` | `#events` |
| 7 | Leadership | `team` | `#team` |
| 8 | Open roles | `roles` | — |
| 9 | Projects | `projects` | `#projects` |
| 10 | Closing banner | `finalCta` | — |
| 11 | Join form | `join` | `#join` |
| — | Navigation | `navLinks`, `links` | — |
| — | Footer | `footer` | — |

## Common tasks

### Change the upcoming event

Edit `event`:

```ts
export const event = {
  eyebrow: "On the radar · Upcoming event",
  title: "Vision to Venture",
  body: "…",
  cta: "Get notified",
  details: [
    { label: "When", value: "TBA · 2026" },
    { label: "Format", value: "Showcase + live demos" },
  ],
};
```

The "Get notified" button opens an email to the AEA address with a pre-filled subject — update `links.notify` if the event name changes.

### Add, remove or edit a team member

Edit `team.people`. Each entry:

```ts
{
  initials: "AD",                 // shown large on the card
  name: "Arkajyoti Das",
  role: "01 / President",         // number / title
  tags: ["Direction", "Culture"], // short focus areas, shown in the card footer
  bio: "One or two sentences.",
  linkedin: "https://www.linkedin.com/in/…", // optional — omit to hide the ↗ link
}
```

The grid shows 5 columns on desktop, 3 on tablet, and a swipeable carousel on phones, so any number of people works.

### Departments

`departments.items` drives both the scrolling marquee under the hero and the numbered Departments list. Each item has a `name`, a short `body`, and a decorative `glyph` (any short text character, shown in lime in the marquee).

### Stats

`stats.items` — `value` is animated as a count-up when it scrolls into view. Use a number with an optional suffix (`"500+"`, `"50+"`). A leading zero (`"06"`) is kept while counting.

### Open roles

`roles.items` — each has a `title` and `tags` (a `·`-separated string). Every role card links to the join form.

### Projects

`projects.items` — `category`, `status`, `title`, `excerpt`, `stack`, `seats`. All cards link to the members-only projects page (`links.projects`).

### Join form options

The two dropdowns come from `DEPARTMENTS` and `YEARS` in `src/lib/member-options.ts` — edit them there, because the server checks submissions against the same lists. Every label, heading and message in the join flow is in `join.form`. `join.details` are the four info tiles beside the form; give a tile an `href` to make it a link (it then spans the full width on phones).

> Signing in and joining need a database — see "Getting started" and "Members" in the README.

### Navigation

`navLinks` controls both the desktop links and the mobile menu. Use `/#anchor` for on-page sections or a full URL for external pages.

## Images

| File | Used for | Recommended size |
|---|---|---|
| `public/images/hero-team.jpg` | Hero photo (greyscale with cobalt tint, wide crop framed on the faces) | ≥ 2048 × 900, landscape |
| `public/images/event-vision-to-venture.jpg` | Upcoming event poster (shown as is, portrait) | 1022 × 1280 or larger, 4:5 |
| `public/images/about-presentation.jpg` | "Who we are" photo (full colour, cropped to a near-square box, framed left of centre on the presenter) | ≥ 1100 × 1040 |

The hero photo is shown in greyscale with a cobalt tint to match the theme; the "Who we are" photo is shown in full colour. To replace one, overwrite the file with the same name, or add a new file and update `img("…")` (and the `alt` text) in `content.ts`. Keep files under ~400 KB; Next.js serves resized, modern formats automatically.

## Logo and icons

| File | Used for |
|---|---|
| `public/brand/logo-lockup.png` | Nav and footer (gear mark + ΛEΛ wordmark, transparent background, 1071 × 391) |
| `public/brand/logo-badge.png` | Social-share image (512 × 512, round, transparent corners) |
| `public/brand/apple-touch-icon.png` | iOS home-screen icon (180 × 180) |
| `public/brand/favicon-64.png` | Browser tab icon |
| `docs/brand/aea-logo-original.png` | Original artwork (1254 × 1254, black background) the above were cut from |

The lockup is 1071 × 391 px with the dark background removed. If the artwork changes, regenerate the files from the original and update `width`/`height` in `Logo` (`site-nav.tsx`) to the new size. An SVG version would be ideal if one is ever made.

## Page title and sharing preview

Title, description, favicon and the Open Graph image are set in `metadata` in `src/app/layout.tsx`.
