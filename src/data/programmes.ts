/**
 * Coaching programmes.
 *
 * Source: the specification's "Services page and programme comparison section"
 * (prices, durations, summaries, features) and its homepage reference
 * (descriptions, "Most Popular" label). Fields the specification does not
 * define are left `null` and rendered as "To be confirmed", not invented.
 */

export interface Programme {
  slug: 'group' | 'premium' | 'mentorship';
  name: string;
  /** Longer name used in the homepage reference design. */
  fullName: string;
  price: string;
  /** Numeric GBP price for structured data. */
  priceValue: number;
  duration: string | null;
  format: string;
  summary: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  badge?: string;
}

export const programmes: Programme[] = [
  {
    slug: 'group',
    name: 'Group Programme',
    fullName: 'Group Career Coaching Programme',
    price: '£500',
    priceValue: 500,
    duration: '3 months',
    format: 'Group coaching',
    summary: 'Structured learning and career development',
    description:
      'A structured programme to strengthen your employability, understand UK recruitment and develop an effective job-search strategy.',
    features: ['Group coaching', 'Career workshops', 'Application guidance', 'Learning resources'],
  },
  {
    slug: 'premium',
    name: 'Premium 1-to-1',
    fullName: 'Premium 1-to-1 Career Coaching',
    price: '£1,000',
    priceValue: 1000,
    duration: null,
    format: 'Individual coaching',
    summary: 'Highly personalised career support',
    description:
      'Personalised support to develop a career strategy, strengthen your applications and navigate your recruitment journey.',
    features: [
      'Individual career strategy',
      'Personalised application support',
      'Interview preparation',
      'Individual feedback',
    ],
    highlighted: true,
    badge: 'Most popular',
  },
  {
    slug: 'mentorship',
    name: 'Mentorship',
    fullName: 'Career Mentorship',
    price: '£300',
    priceValue: 300,
    duration: '1.5 months',
    format: 'Mentoring',
    summary: 'Focused guidance for specific challenges',
    description:
      'Focused guidance for individuals who need targeted support to overcome specific challenges or improve their recruitment performance.',
    features: [
      'Career direction',
      'Targeted mentoring',
      'Action planning',
      'Professional guidance',
    ],
  },
];

/**
 * Specialist support area shown in the specification's homepage reference.
 * No price or format was specified, so it is presented as a topic to discuss
 * in a consultation rather than a purchasable programme.
 */
export const specialistSupport = {
  slug: 'visa-sponsorship',
  name: 'Visa Sponsorship Job-Search Support',
  description:
    'Strategic support for international candidates to research employers, understand sponsorship eligibility and prioritise relevant opportunities.',
};

export const programmeBySlug = (slug: string) => programmes.find((p) => p.slug === slug);
