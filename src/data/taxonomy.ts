/** Shared taxonomies for content collections and filters. */

export const storySectors = [
  { slug: 'data-analytics', label: 'Data & Analytics' },
  { slug: 'marketing', label: 'Marketing' },
  { slug: 'finance-tax', label: 'Finance & Tax' },
  { slug: 'sales-business-development', label: 'Sales & Business Development' },
  { slug: 'retail-management', label: 'Retail & Management' },
  { slug: 'operations-administration', label: 'Operations & Administration' },
  { slug: 'technology-product', label: 'Technology & Product' },
  { slug: 'strategy-consulting', label: 'Strategy & Consulting' },
  { slug: 'design-creative', label: 'Design & Creative' },
  { slug: 'events-community', label: 'Events & Community' },
  { slug: 'people-hr', label: 'HR & Recruitment' },
  { slug: 'customer-service', label: 'Customer Service' },
  { slug: 'other', label: 'Other' },
] as const;

export const storySectorSlugs = storySectors.map((s) => s.slug) as [
  (typeof storySectors)[number]['slug'],
  ...(typeof storySectors)[number]['slug'][],
];

export const storyOutcomes = [
  { slug: 'full-time-role', label: 'Full-time role' },
  { slug: 'graduate-scheme', label: 'Graduate scheme' },
  { slug: 'internship-placement', label: 'Internship / placement' },
  { slug: 'part-time-role', label: 'Part-time role' },
  { slug: 'sponsored-role', label: 'Visa-sponsored role' },
] as const;

export const storyOutcomeSlugs = storyOutcomes.map((s) => s.slug) as [
  (typeof storyOutcomes)[number]['slug'],
  ...(typeof storyOutcomes)[number]['slug'][],
];

export const sectorLabel = (slug: string) =>
  storySectors.find((s) => s.slug === slug)?.label ?? slug;
export const outcomeLabel = (slug: string) =>
  storyOutcomes.find((s) => s.slug === slug)?.label ?? slug;
