# Outstanding items — input needed from the Advance Academy team

The site was built only from the spec ("New Website" tab), the previous landing page and the supplied
media. Nothing below was invented. Where information is missing, the site hides the section, shows an
honest "in preparation" state, or uses a neutral placeholder.

## Brand

- [x] Logo supplied (December 2026) and used in the header, footer, favicon and social-share image.
- [ ] **Vector logo** (SVG) if available. The current files were extracted from a 1080px image; an SVG would be
      sharper at every size.
- [ ] **Company logos** for the home page employer showcase (e.g. Optical Express, UNIQLO). Employer names are
      shown as text; logos need the files and permission to display them.

## Business facts to verify

- [ ] Confirm the programme details now shown: Career Accelerator £500 / 3 months, Career Transformation
      £1,000 / 12 months, Career Focus £300 / 6 weeks.
- [ ] Price for **Visa Sponsorship Job-Search Support**, if it is sold separately.
- [ ] Confirm **hello@advanceacademy.co.uk** is monitored (it is taken from the old site).

## Founder / About page

- [ ] **Violet's answer to "What makes your approach different?"** was cut off in the document ("…approach
      decision-makers, build professional"). It currently ends "…and how to approach decision-makers."
      Send the full sentence and it will be updated in `src/data/founder.ts`.
- [ ] **Conor's "Connect with Conor" links** (LinkedIn etc.). The link list is hidden until supplied.
- [ ] **Gallery photos in full resolution.** The five photos were taken from screenshots in the document
      (Facebook could not be accessed), so they are lower resolution than the originals. The Zoom-call
      screenshot was left out because it shows attendees' names. Confirm everyone pictured is happy to appear.

## Success stories (spec target: ~60)

- [x] 60 stories are published, translated from the testimonials PDF (December 2026).
- [ ] **Please confirm two merges.** Tố Phương appears twice in the PDF (Vintage.com, then Space and Time) and is
      shown as one story with both offers. "Vu Ngoc" (London Business School) and "Ngoc Vu" (The Social Company)
      have the same degree and are shown as one person; split them if they are different mentees.
- [ ] **Photos missing** for Huong Phung and Minh Thu (their PDF pages have no portrait); initials are shown.
- [ ] Possible copy slips in the PDF, used as written: Mai Vu's background repeats Mai Phuong's degree (her story
      says she was an MBA student); Anh Dao and My Anh share an identical background, as do Trang Nguyen and
      Chau Anh; Linh Hoang's story mentions 4 years of experience against 2 in her background (the 4 was omitted).
- [ ] For each, the fuller case-study sections where available: challenges, objectives, approach, outcome.
- [ ] **Testimonial quotes**, only with written permission from the mentee.
- [ ] Photo permission for every mentee photo shown (including the existing 10).

## Insights, resources, events

- [ ] Articles. There are none yet; the two proposed topics from the spec are shown as "Coming soon".
- [ ] Downloadable files for the 5 free resources (all marked "In preparation").
- [ ] Workshops and events (date, format, registration link).

## AI Career Toolkit page (`/ai-career-toolkit/`)

- [ ] **14-day free trial.** As requested in the website-changes document, the site now advertises a
      14-day free trial (`trialLabel` in `src/data/toolkit.ts`). The tools app does not enforce a 14-day
      period: new sign-ups at `/register` get a credit-limited trial account that the team approves. Make
      sure new accounts actually get 14 days, or change the label.
- [ ] **Deep links for signed-out visitors.** Dream Company Finder, Outreach & Networking and AI Interview
      Prep exist only as `/?view=…` in the app. The app's sign-in redirect drops the destination for `/`, so a
      signed-out visitor lands on the dashboard after signing in, not on the tool. Fix in the app
      (`middleware.ts`: keep `next` when the path is `/` with a query) or give these tools their own routes.

## Integrations

- [ ] **Form endpoint** (`PUBLIC_FORM_ENDPOINT`), e.g. a Formspree form. Without it, the form opens a pre-filled email.
- [ ] **Booking link** (`PUBLIC_BOOKING_URL`), e.g. Calendly or Cal.com, if used.
- [ ] Violet's LinkedIn, Facebook, Instagram and YouTube are linked. TikTok is hidden until a URL is supplied.
- [ ] Analytics, if wanted. No tracking is currently installed. A cookie notice would then be needed.

## Legal / domain

- [ ] **Privacy notice** legal review (`/privacy/`). It describes the site's actual behaviour but needs
      company name, registered address and data-controller details.
- [ ] **Custom domain**. Once connected, set `SITE_URL` in Vercel so canonical URLs and the sitemap use it.

## Scope decisions

- [ ] The old site's University / Employer partnership content is not in the spec's sitemap. It survives only
      as a partnership email line in the footer. Should it return as its own page?
