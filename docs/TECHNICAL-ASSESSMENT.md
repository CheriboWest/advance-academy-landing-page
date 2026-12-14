# Advance Academy website: technical assessment and implementation plan

_Phase 1 (investigation) and Phase 2 (requirements and architecture). Written before any code changes._

## 1. Current architecture

| Item | Finding |
| --- | --- |
| Structure | One file, `index.html` (875 lines), with inline `<style>` and `<script>`, plus `assets/` (12 JPGs and one MP4) |
| Framework | None. Static HTML, CSS and vanilla JS |
| Package manager and dependencies | None. No `package.json`, lockfile or build step |
| Backend, CMS, database | None |
| Routing | A single page with `#anchor` navigation |
| Forms | None. Contact is a `mailto:hello@advanceacademy.co.uk` link; "Book a call" buttons link to `#` |
| Env vars and config | None. No `vercel.json` and no `.env` files |
| Git | `main` (3 commits, July 2026) plus this working branch. Clean tree |
| Deployed site | `advance-academy-landing-page.vercel.app` serves exactly the `main` `index.html`. It sits behind Vercel bot protection, so plain `curl` gets a 403 challenge and a real browser gets 200. No `sitemap.xml` (404) |

## 2. Technology stack (as found)
Hand-written HTML5, CSS custom properties (`--ink`, `--teal`, and so on) and vanilla JS. The JS covers the sticky header, reveal-on-scroll and an auto-scrolling success-story carousel. Google Fonts are loaded at runtime (Bebas Neue and Montserrat).

## 3. Existing features and reusable material
- **Worth keeping (content and assets):**
  - The founder photos of Violet Dao and Conor Terry.
  - The founder story text.
  - **10 real mentee success summaries with photos.** These are genuine owner-supplied data, and they seed the new case-study collection.
  - The 2 min 42 s founder introduction video.
  - The stats 500+ and 65%+.
  - The contact address `hello@advanceacademy.co.uk`.
- **Worth keeping (patterns):** CSS-variable tokens, `prefers-reduced-motion` handling and the IntersectionObserver reveal.
- **Not reusable as-is:**
  - The positioning is B2B (universities and employers).
  - The colours are not the official brand palette.
  - The display font (Bebas Neue) has no Vietnamese diacritics.

## 4. Infrastructure and deployment
- The project is connected to Vercel, almost certainly through the Git integration with the "Other" preset (repo root served statically). No custom domain was discovered; production is the `*.vercel.app` URL.
- No Vercel credentials are available in this environment, so project settings cannot be inspected directly.
- With Git integration, pushing a non-`main` branch creates a **preview** deployment. Production changes only when `main` changes.

## 5. Technical limitations
- One HTML file cannot scale to about 60 case studies, an article hub with categories, and per-item SEO pages without heavy duplication.
- The hero video is **47 MB at 1080p60** and set to `autoplay`. It is the single largest performance problem.
- Mentee photos are up to 2048 px (800 KB) and shown at 84 px. There is no image optimisation.
- Mobile menu: the hamburger only scrolls to a section, so there is no real menu. Social icons link to `#` (decorative but presented as functional). The "500++" typo is live.
- Accessibility: there is no skip link, several images have weak alt text, and the carousel auto-scrolls without a pause control.
- Mentee data is half in Vietnamese and half in English.

## 6. Recommended improvements
Multi-page information architecture taken from the spec sitemap; the official brand palette and typography; data-driven content collections; optimised images; a click-to-play compressed video; a real consultation form; and SEO metadata, a sitemap and structured data.

## 7. Risks
| Risk | Mitigation |
| --- | --- |
| Vercel project preset "Other" would serve the repo root instead of the build output | Commit `vercel.json` with `framework: astro`, `buildCommand` and `outputDirectory: dist`. It overrides dashboard settings |
| Inventing business content | All unknown fields are optional in the schemas and pages render only what exists. Missing items are listed in `docs/OUTSTANDING-CONTENT.md` |
| No form backend or booking integration exists | A configurable endpoint (`PUBLIC_FORM_ENDPOINT`). Without it, the form falls back to a pre-filled email to the existing published address. An optional `PUBLIC_BOOKING_URL` covers a scheduler |
| The logo file is not in the repo (the spec refers to a "supplied" logo) | A text wordmark in one `Logo` component, replaced in one place when the file arrives |
| Node version: Astro 7 needs Node ≥ 22.23 | `engines.node: "22.x"` in `package.json` |

## 8. Recommended implementation architecture
**Astro (static output) + TypeScript + plain CSS design tokens.**

Why Astro: the current site is static HTML, and Astro also emits static HTML with zero client JS by default. That keeps the existing deployment model (static files on Vercel) while adding what the brief needs:
- typed Markdown and YAML content collections for stories, insights, resources and events;
- SEO-friendly per-item routes;
- build-time image optimisation (sharp);
- a sitemap.

No React or Tailwind, no database and no server functions.

Dependencies:
- **runtime:** none;
- **build:** `astro`, `@astrojs/sitemap`, self-hosted fonts (`@fontsource-variable/inter`, `@fontsource/be-vietnam-pro`, both with Vietnamese subsets);
- **dev:** `@astrojs/check` and `typescript`.

### Spec summary ("New Website" tab)
The tab is a sitemap diagram plus 6 reference screenshots and 2 comments.
- **Sitemap:** Home → About Me, Coaching Services, Success Stories, Career Insights, Free Resources, Book Consultation. "All pages should connect visitors to a relevant next step in the coaching journey."
- **Homepage**, 2 references. The richer one has these sections:
  - Hero: "Your Talent Deserves More Than an Opportunity", Book consultation / Explore programmes. Per comment [a], **the portrait is replaced by the existing intro video**.
  - Credibility stats: 500+, 65%+, 5+ years.
  - Client challenges: 6 items.
  - About the founder.
  - Methodology "Career Coaching Beyond Your CV": 6 pillars.
  - Services overview: Group, Premium 1-to-1 (Most Popular), Mentorship, plus Visa Sponsorship Job-Search Support.
  - Case studies.
  - Final CTA.
- **Services:** 3 pricing cards with exact copy and features. Premium has "Duration to confirm".
- **Success stories:** a case-study card template with timeline, outcome, Before coaching, Our approach, The outcome and Mentee feedback ("published with permission"), for about 60 mentees.
- **Insights:** "Advance Insights" with category pills and 2 *proposed* article topics. Per comment [b], it needs a **"Workshops and Event Calendar"** subsection.
- Brand (from the video-production tab):
  - **Colours:** Deep Teal `#015A7A`, White, Dark Ocean `#003D54`, Soft Cyan `#BDE9F2`, Off-White `#F4F8FA`, Charcoal `#172B36`.
  - **Fonts:** Inter and Be Vietnam Pro, which must support Vietnamese.
  - **Tone:** "premium educational personal branding". Professional, minimalist, credible and approachable; not salesy.

### Route plan
```
/                               Homepage
/about/                         Founder profile
/services/                      Programmes, comparison, FAQ-free (no invented FAQs)
/success-stories/               Filterable index (sector, outcome type)
/success-stories/[slug]/        Case-study detail (template sections render when supplied)
/insights/                      Advance Insights hub + Workshops & Event Calendar
/insights/category/[category]/  Static category pages (SEO-friendly filtering)
/insights/[slug]/               Article page with related articles
/resources/                     Free resources (available vs. in-preparation states)
/book-consultation/             Process, enquiry form, contact info
/privacy/                       Enquiry privacy notice (needs owner/legal review)
/404
```

### Content model (`src/content/`)
- `stories/*.md`: name, headline, role, employer, location, sector, outcomeType, programme, timeline, photo, background[], challenges, objectives, approach, milestones[], outcome, testimonial{quote, permission}, featured and order. The Markdown body is the long-form story.
- `insights/*.md`: title, category, summary, thumbnail, publishedAt, updatedAt, draft, author. The body is the article.
- `resources/*.yaml`: title, type, description, status (`available` or `in-preparation`), file or url.
- `events/*.yaml`: title, date, format, location, description, registrationUrl.
- `src/data/`: `site.ts` (contact, socials, env-driven links), `programmes.ts`, `founder.ts`, `stats.ts`.
