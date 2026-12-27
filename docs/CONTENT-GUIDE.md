# Content guide

All content lives in the repository and is validated at build time. A field with the wrong type, or a
missing required field, will fail `npm run build` with a message naming the file and field.

Files whose names start with `_` (the `_TEMPLATE` files) are never published.

## Success stories — `src/content/stories/*.md`

1. Copy `_TEMPLATE.md` to `firstname-lastname.md`. The file name becomes the URL
   (`/success-stories/firstname-lastname/`).
2. Fill in the front matter. Required: `name`, `headline`, `role`, `location`, `sector`, `outcomeType`,
   `outcomeSummary`, `background`, `milestones`.
3. Optional sections (`challenges`, `objectives`, `approach`, `outcome`) appear only if filled in.
4. `testimonial` is only accepted with `permission: true`. Only add a quote the mentee has agreed to publish.
5. Photo: put the image in `src/assets/images/avatars/success-stories/` and reference it with a relative path,
   e.g. `photo: ../../assets/images/avatars/success-stories/name.jpg`. Always set `photoAlt`.
6. `stats` holds up to two figures shown on the card (e.g. `value: '3'`, `label: 'Months of coaching'`),
   and `highlight` an optional gold note (e.g. visa sponsorship). Take both from the mentee's real outcome.
7. `featured: true` moves the story to the front of the home and About carousels. `order` controls sort order (lower first).
8. `sector` and `outcomeType` must be one of the values in `src/data/taxonomy.ts`. To add a new filter
   value, add it there first.
9. `draft: true` hides the story from production builds.

## Insights articles — `src/content/insights/*.md`

1. Copy `_TEMPLATE.md`. The file name becomes `/insights/<file-name>/`.
2. `category` must be one of: `uk-immigration`, `graduate-careers`, `career-skills`, `job-search`,
   `success-stories`.
3. `summary` is used for cards and the meta description (max 240 characters).
4. Write the body in Markdown. `##` headings build the table of contents.
5. Once a real article is published on a "planned" topic, remove that topic from `plannedInsights`
   in `src/data/taxonomy.ts`.

## Free resources — `src/content/resources/*.yaml`

- `status: in-preparation` shows the resource as "In preparation" with no download.
- To publish a download: put the file in `public/downloads/`, set `status: available` and
  `file: /downloads/file-name.pdf`. The build rejects `available` without a `file`.

## Workshops and events — `src/content/events/*.yaml`

Copy `_TEMPLATE.yaml`. Events appear in the "Workshop and event calendar" on the Insights page (and the
homepage) until their `end` (or `start`) date passes. `registrationUrl` must be a full URL.

## Programmes, prices, founder bio and statistics

These are TypeScript data files in `src/data/`:

| File            | Contents                                                     |
| --------------- | ------------------------------------------------------------ |
| `programmes.ts` | Programme names, prices, durations, inclusions, badges        |
| `founder.ts`    | Violet's and Conor's Q&A, titles and "Connect with" links   |
| `approach.ts`   | Home approach comparison and the Advance Method               |
| `site.ts`       | Contact email, social links (empty = hidden), navigation      |
| `toolkit.ts`    | Tool links, sign-up link and the free-trial label             |

## Logo

The logo lives in `src/assets/brand/` (`logo-teal.png` for light backgrounds, `logo-white.png` for dark) and is
rendered by `src/components/Logo.astro`. The favicon (`public/favicon.png`, `public/apple-touch-icon.png`) uses the
logo's mountain icon on brand teal, and `public/og/advance-academy.jpg` is the social-share image.

## Consultation form

- With `PUBLIC_FORM_ENDPOINT` set, submissions are POSTed as JSON. Any service that accepts JSON
  (e.g. Formspree) works. The fields sent are: `name`, `email`, `phone`, `situation`, `programme`,
  `goals`, `consent`, plus `_subject` and `page` (the page URL).
- Without it, the form validates and then opens the visitor's email app with the details filled in, addressed
  to the contact email in `site.ts`. The confirmation message says so.
- If you change form behaviour, update `src/pages/privacy.astro`.

## Before publishing

```bash
npm run lint && npm run build && npm test
```
