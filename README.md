# Advance Academy website

Multi-page marketing website for Advance Academy. The homepage introduces the Advance Academy AI Career Toolkit;
the tools themselves run in the separate Advance Academy app (`PUBLIC_APP_URL`). The other pages cover coaching,
success stories, insights and resources.
Built with [Astro](https://astro.build) as a fully static site, deployed on Vercel.

The original single-page landing page is preserved at `docs/legacy/landing-page-v1.html`.

## Requirements

- Node.js 22 (Astro 7 needs ≥ 22.23.4; `engines` pins `22.x`)
- npm

## Getting started

```bash
npm ci
cp .env.example .env   # optional — every variable has a safe default
npm run dev            # http://localhost:4321
```

## Scripts

| Command           | What it does                                                                 |
| ----------------- | ---------------------------------------------------------------------------- |
| `npm run dev`     | Local dev server (drafts are shown in dev)                                   |
| `npm run build`   | Static build to `dist/`                                                      |
| `npm run preview` | Serve the built `dist/`                                                      |
| `npm run check`   | TypeScript + Astro type-check                                                |
| `npm run lint`    | Type-check + Prettier formatting check                                       |
| `npm run format`  | Apply Prettier formatting                                                    |
| `npm test`        | Validate the built site (links, headings, SEO meta, alt text, JSON-LD, sitemap). Run after `npm run build`. |

## Environment variables

See `.env.example`. None are secrets; `PUBLIC_*` values end up in the built HTML.

| Variable               | Purpose                                                                                     |
| ---------------------- | ------------------------------------------------------------------------------------------- |
| `SITE_URL`             | Canonical origin for canonical URLs, Open Graph and the sitemap                             |
| `PUBLIC_FORM_ENDPOINT` | JSON POST endpoint for the consultation form. Empty → form opens a pre-filled email instead |
| `PUBLIC_BOOKING_URL`   | Optional scheduling link; adds a "Choose a time" card on Book Consultation                  |
| `PUBLIC_APP_URL`       | Tools app the homepage links to (default `https://advanceacademy.vercel.app`)               |
| `SHOW_DRAFTS`          | `true` renders `draft: true` content in a build (review only)                               |

## Project structure

```
src/
  pages/            Routes (file-based)
  layouts/          BaseLayout — SEO, JSON-LD, header/footer
  components/       UI components
  content/          Markdown/YAML content collections (stories, insights, resources, events)
  content.config.ts Content schemas (validated at build time)
  data/             Site settings, programmes, founder, stats, taxonomy
  scripts/          Client-side TypeScript (filters, consultation form)
  styles/global.css Design tokens and base styles
public/             Static files served as-is (video, OG image, favicon)
scripts/            Build validation (npm test)
docs/               Technical assessment, content guide, outstanding items
```

## Content editing

See [`docs/CONTENT-GUIDE.md`](docs/CONTENT-GUIDE.md). Items still needed from the team are listed in
[`docs/OUTSTANDING-CONTENT.md`](docs/OUTSTANDING-CONTENT.md).

## Deployment

`vercel.json` sets the framework (Astro), `npm ci`, `npm run build`, output `dist/`, trailing slashes and
cache/security headers. Pushing a branch produces a Vercel preview (if the Git integration is connected);
merging to `main` deploys production. Set the environment variables above in
Vercel → Project → Settings → Environment Variables.
