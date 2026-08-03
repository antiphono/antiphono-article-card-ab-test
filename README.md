# Article Card A/B Test — 3 Variations

Three layout variations of an article card, built to test which structure performs best
with a live audience. Each lives in its own standalone, independently-deployable folder.

All three use the same content (title, description, image, read time, category, "Article"
format) and the same design tokens — the **only** variable under test is layout structure.

## Variations

| Folder | Layout | Hypothesis |
| --- | --- | --- |
| [`variation-a-classic-grid/`](variation-a-classic-grid) | 3-col grid, image on top, chip overlaid on the image, content below | Familiar "card" pattern — safe baseline, strong visual scanning via imagery |
| [`variation-b-horizontal-list/`](variation-b-horizontal-list) | Single-column rows, image left / content right | Denser — more headlines visible above the fold, better for scanning many articles quickly |
| [`variation-c-editorial-overlay/`](variation-c-editorial-overlay) | Full-bleed image background, text on a gradient scrim overlaid on the image | More visual/editorial feel, imagery-led — tests whether a bolder magazine-style treatment drives more clicks |

Every card includes: **image, title, description, read time, category (chip), and content
format** ("Article", shown with a small document icon).

## Design system foundation

All three apps are themed with `getAntiphonoTheme()`, copied from the Antiphono DEMO Design
System (`src/theme/antiphonoTheme.ts` — real MUI theme tokens extracted from Figma: palette,
Roboto type scale, 8px spacing, 4px border radius, custom breakpoints). Components used are
real `@mui/material` components (`Card`, `CardActionArea`, `CardMedia`, `CardContent`, `Chip`,
`Stack`, `Typography`), matching the live reference at
https://web-production-8face.up.railway.app.

Source of truth: https://github.com/antiphono/DEMO-design-system

## Running a variation locally

```bash
cd variation-a-classic-grid   # or variation-b-horizontal-list / variation-c-editorial-overlay
npm install
npm run dev
```

## Deploying a variation

Each folder is a self-contained Vite + React app with its own `package.json`,
`vite.config.ts`, and `railway.json` — deploy any one independently (Railway, Vercel,
Netlify, etc.) without touching the others:

```bash
npm run build   # outputs to dist/
npm run start   # serves the production build (used by railway.json)
```

Point your A/B testing tool / traffic splitter at each deployed URL to route a share of
live traffic to each variation.

## Content

Placeholder article data lives in `src/data/articles.ts` in each folder — identical across
all three variations. Images are placeholder photos from picsum.photos, seeded so the same
image shows up for the same article in every variation. Swap in real article data by editing
`articles.ts`, or wiring it up to a CMS/API, in each folder.
