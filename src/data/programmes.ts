/**
 * Coaching programmes.
 *
 * Source: the website-changes document (December 2026): names, formats,
 * promises, "Ideal for", development journeys, prices and durations
 * (Premium 1-to-1 is 12 months; Mentorship is 6 weeks).
 */

export interface Programme {
  slug: 'group' | 'premium' | 'mentorship';
  /** Programme name, e.g. "Career Accelerator". */
  name: string;
  /** Name with its format, for structured data and screen-reader context. */
  fullName: string;
  price: string;
  /** Numeric GBP price for structured data. */
  priceValue: number;
  duration: string | null;
  /** Programme type shown above the name, e.g. "Group Coaching Programme". */
  format: string;
  /** Short format used in the comparison table. */
  formatShort: string;
  /** One-line promise, e.g. "Build the skills. Master the job search." */
  summary: string;
  /** Who the programme is for ("Ideal for"). */
  description: string;
  /** "Your development journey" items. */
  features: string[];
  /** Call to action on the home page programme cards. */
  ctaLabel: string;
  highlighted?: boolean;
  badge?: string;
}

export const programmes: Programme[] = [
  {
    slug: 'group',
    name: 'Career Accelerator',
    fullName: 'Career Accelerator: Group Coaching Programme',
    price: '£500',
    priceValue: 500,
    duration: '3 months',
    format: 'Group Coaching Programme',
    formatShort: 'Group coaching',
    summary: 'Build the skills. Master the job search.',
    description:
      'Job seekers who want structured training, expert guidance and a supportive learning community.',
    features: [
      'Structured career development curriculum',
      'Interactive coaching and workshops',
      'Strategic job search & networking',
      'Application and interview guidance',
      'Peer learning and accountability',
    ],
    ctaLabel: 'Explore the programme',
  },
  {
    slug: 'premium',
    name: 'Career Transformation',
    fullName: 'Career Transformation: Premium 1-to-1 Coaching',
    price: '£1,000',
    priceValue: 1000,
    duration: '12 months',
    format: 'Premium 1-to-1 Coaching',
    formatShort: 'Individual coaching',
    summary: 'Your ambitions. Your challenges. Your strategy.',
    description:
      'Individuals who want highly personalised support and a strategy tailored to their unique career circumstances.',
    features: [
      'Personalised career roadmap',
      'Individual coaching & feedback',
      'Targeted employer and outreach strategy',
      'Tailored applications and positioning',
      'Individual interview preparation',
    ],
    ctaLabel: 'Discover 1-to-1 coaching',
    highlighted: true,
    badge: 'Most popular',
  },
  {
    slug: 'mentorship',
    name: 'Career Focus',
    fullName: 'Career Focus: Targeted Mentorship',
    price: '£300',
    priceValue: 300,
    duration: '6 weeks',
    format: 'Targeted Mentorship',
    formatShort: 'Mentoring',
    summary: "Overcome what's holding you back.",
    description:
      'Independent job seekers who need expert guidance on specific career challenges or development areas.',
    features: [
      'Individual career challenge assessment',
      'Focused strategy development',
      'Targeted mentoring sessions',
      'Professional feedback and guidance',
      'Practical action plan',
    ],
    ctaLabel: 'Explore mentorship',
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
