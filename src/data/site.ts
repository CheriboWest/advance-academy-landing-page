/**
 * Site-wide configuration.
 *
 * Every value here comes from the existing landing page or the "New Website"
 * specification. Anything not yet supplied by the Advance Academy team is left
 * empty and the UI hides it. See docs/OUTSTANDING-CONTENT.md.
 */

export const site = {
  name: 'Advance Academy',
  tagline: 'UK career coaching for international talent',
  description:
    'Advance Academy helps international students, graduates and early-career professionals navigate the UK job market with personalised career strategy, practical training and ongoing support.',
  locale: 'en_GB',
  parentCompany: 'Advance Group',

  /** Published on the previous landing page. Confirm it is monitored. */
  contactEmail: 'hello@advanceacademy.co.uk',
  location: 'United Kingdom',

  /**
   * Social profiles. Empty strings are not rendered. The previous site linked
   * these icons to "#", so they were removed until real URLs are supplied.
   */
  social: {
    linkedin: '',
    instagram: '',
    facebook: '',
    tiktok: '',
  },

  /** Optional integrations configured through environment variables. */
  formEndpoint: (import.meta.env.PUBLIC_FORM_ENDPOINT as string | undefined) || '',
  bookingUrl: (import.meta.env.PUBLIC_BOOKING_URL as string | undefined) || '',
} as const;

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
  { label: 'Services', href: '/services/' },
  { label: 'Success Stories', href: '/success-stories/' },
  { label: 'Insights', href: '/insights/' },
  { label: 'Resources', href: '/resources/' },
  { label: 'AI Career Toolkit', href: '/ai-career-toolkit/' },
] as const;

export const consultationHref = '/book-consultation/';

export const showDrafts = import.meta.env.DEV || process.env.SHOW_DRAFTS === 'true';
