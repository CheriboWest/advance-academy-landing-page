/** Shared taxonomies for content collections and filters. */

export const insightCategories = [
  { slug: 'uk-immigration', label: 'UK Immigration' },
  { slug: 'graduate-careers', label: 'Graduate Careers' },
  { slug: 'career-skills', label: 'Career Skills' },
  { slug: 'job-search', label: 'Job Search' },
  { slug: 'success-stories', label: 'Success Stories' },
] as const;

export const insightCategorySlugs = insightCategories.map((c) => c.slug) as [
  (typeof insightCategories)[number]['slug'],
  ...(typeof insightCategories)[number]['slug'][],
];

export type InsightCategory = (typeof insightCategories)[number]['slug'];
export const insightCategoryLabel = (slug: string) =>
  insightCategories.find((c) => c.slug === slug)?.label ?? slug;

/**
 * Topics listed as proposed articles in the specification. They appear as
 * "In preparation", with no article body, until the articles are written.
 */
export const plannedInsights = [
  {
    category: 'uk-immigration' as InsightCategory,
    title: 'Understanding UK immigration changes in 2027',
    summary:
      'What international students and professionals need to know about employment and settlement.',
  },
  {
    category: 'graduate-careers' as InsightCategory,
    title: 'Graduate Scheme, Internship, Placement or Entry-Level?',
    summary: 'Choosing the recruitment pathway that fits your career stage.',
  },
];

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

export const resourceTypeLabels: Record<string, string> = {
  'career-guide': 'Career guide',
  'cv-template': 'CV template',
  checklist: 'Job-search checklist',
  'interview-preparation': 'Interview preparation',
  'visa-sponsorship': 'Visa sponsorship',
};
