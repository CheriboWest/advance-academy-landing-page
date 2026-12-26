# Outstanding items — input needed from the Advance Academy team

The site was built only from the spec ("New Website" tab), the previous landing page and the supplied
media. Nothing below was invented. Where information is missing, the site hides the section, shows an
honest "in preparation" state, or uses a neutral placeholder.

## Brand

- [ ] **Logo file** (SVG preferred). The site uses a text wordmark until then. Favicon and social-share
      image should be updated at the same time.

## Business facts to verify

- [ ] Homepage figures: **500+**, **65%+** (both from the old landing page) and **5+ years of UK market
      experience** (from the spec mockup). Please confirm, and say what "65%+" measures, so the label is precise.
- [ ] **Premium 1-to-1 programme duration.** It is currently shown as "Duration to be confirmed".
- [ ] Confirm prices: Group £500 / 3 months, Premium £1,000, Mentorship £300 / 1.5 months.
- [ ] Price for **Visa Sponsorship Job-Search Support**, if it is sold separately.
- [ ] Confirm **hello@advanceacademy.co.uk** is monitored (it is taken from the old site).

## Founder / About page

- [ ] Review the About copy (adapted from the spec and the old site).
- [ ] Qualifications and certifications (the section is hidden while empty).
- [ ] Any career dates or employers you want shown.
- [ ] A professional portrait, if wanted alongside the video (spec comment: the video replaces the portrait).

## Success stories (spec target: ~60)

- [ ] 10 stories are published, taken from the old site's data. About 50 more are needed.
- [ ] For each, the fuller case-study sections where available: challenges, objectives, approach, outcome.
- [ ] **Testimonial quotes**, only with written permission from the mentee.
- [ ] Photo permission for every mentee photo shown (including the existing 10).

## Insights, resources, events

- [ ] Articles. There are none yet; the two proposed topics from the spec are shown as "Coming soon".
- [ ] Downloadable files for the 5 free resources (all marked "In preparation").
- [ ] Workshops and events (date, format, registration link).

## AI Career Toolkit homepage

- [ ] **14-day free trial.** The tools app has no time-limited trial: new sign-ups at `/register` get a free
      trial account (credit-limited) that the team approves. The homepage therefore says "Start your free
      trial" without promising 14 days. To advertise "your first 14 days are on us", the app needs a 14-day
      trial first; then the copy can be added in `src/pages/index.astro`.
- [ ] **Deep links for signed-out visitors.** Dream Company Finder, Outreach & Networking and AI Interview
      Prep exist only as `/?view=…` in the app. The app's sign-in redirect drops the destination for `/`, so a
      signed-out visitor lands on the dashboard after signing in, not on the tool. Fix in the app
      (`middleware.ts`: keep `next` when the path is `/` with a query) or give these tools their own routes.
- [ ] The client's reference screenshot was not available to the developer; the layout follows the written brief.
- [ ] The header button still says "Book a consultation" on every page. Change it if the toolkit should lead.

## Integrations

- [ ] **Form endpoint** (`PUBLIC_FORM_ENDPOINT`), e.g. a Formspree form. Without it, the form opens a pre-filled email.
- [ ] **Booking link** (`PUBLIC_BOOKING_URL`), e.g. Calendly or Cal.com, if used.
- [ ] Social profile URLs (LinkedIn, Facebook, TikTok, YouTube). Icons are hidden until set.
- [ ] Analytics, if wanted. No tracking is currently installed. A cookie notice would then be needed.

## Legal / domain

- [ ] **Privacy notice** legal review (`/privacy/`). It describes the site's actual behaviour but needs
      company name, registered address and data-controller details.
- [ ] **Custom domain**. Once connected, set `SITE_URL` in Vercel so canonical URLs and the sitemap use it.

## Scope decisions

- [ ] The old site's University / Employer partnership content is not in the spec's sitemap. It survives only
      as a partnership email line in the footer. Should it return as its own page?
