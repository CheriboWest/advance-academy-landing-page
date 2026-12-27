import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { insightCategorySlugs } from './data/taxonomy';
import { storySectorSlugs, storyOutcomeSlugs } from './data/taxonomy';

/**
 * Content collections. See docs/CONTENT-GUIDE.md for how to add entries.
 * Files that start with "_" (for example `_TEMPLATE.md`) are ignored.
 */

/* ------------------------------------------------------------------ */
/* Success stories: one Markdown file per mentee                       */
/* ------------------------------------------------------------------ */
const stories = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/stories' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      /** Card headline, e.g. "Securing a Data Analyst role". */
      headline: z.string(),
      role: z.string(),
      employer: z.string().optional(),
      location: z.string().default('UK'),
      sector: z.enum(storySectorSlugs),
      outcomeType: z.enum(storyOutcomeSlugs),
      photo: image().optional(),
      photoAlt: z.string().optional(),

      /** Programme the mentee took, when known. */
      programme: z.enum(['group', 'premium', 'mentorship', 'workshop']).optional(),
      /** Coaching duration as supplied, e.g. "3 months". */
      coachingDuration: z.string().optional(),
      /** One-line outcome summary, e.g. "3 months of coaching, 1 job offer". */
      outcomeSummary: z.string(),

      // Case-study template sections. All are optional until the mentee's full story is supplied.
      background: z.array(z.string()).default([]),
      challenges: z.string().optional(),
      objectives: z.string().optional(),
      approach: z.string().optional(),
      milestones: z
        .array(z.object({ label: z.string(), detail: z.string().optional() }))
        .default([]),
      outcome: z.string().optional(),
      /** Up to two headline figures for the story card, taken from outcomeSummary. */
      stats: z
        .array(z.object({ value: z.string(), label: z.string() }))
        .max(2)
        .default([]),
      /** Optional standout result shown as a gold note on the card. */
      highlight: z.string().optional(),
      testimonial: z
        .object({
          quote: z.string(),
          /** Must be true: testimonials are only published with written permission. */
          permission: z.literal(true),
        })
        .optional(),

      featured: z.boolean().default(false),
      order: z.number().default(100),
      draft: z.boolean().default(false),
    }),
});

/* ------------------------------------------------------------------ */
/* Advance Insights articles                                           */
/* ------------------------------------------------------------------ */
const insights = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/insights' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      category: z.enum(insightCategorySlugs),
      summary: z.string().max(240),
      thumbnail: image().optional(),
      thumbnailAlt: z.string().optional(),
      publishedAt: z.coerce.date(),
      updatedAt: z.coerce.date().optional(),
      author: z.string().default('Violet Dao'),
      draft: z.boolean().default(false),
    }),
});

/* ------------------------------------------------------------------ */
/* Free resources                                                      */
/* ------------------------------------------------------------------ */
const resources = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{yaml,yml}', base: './src/content/resources' }),
  schema: z
    .object({
      title: z.string(),
      type: z.enum([
        'career-guide',
        'cv-template',
        'checklist',
        'interview-preparation',
        'visa-sponsorship',
      ]),
      description: z.string(),
      /** Only "available" resources show a download button. */
      status: z.enum(['available', 'in-preparation']),
      /** Path under /public (e.g. /downloads/cv-template.docx) or an external URL. */
      file: z.string().optional(),
      fileFormat: z.string().optional(),
      order: z.number().default(100),
    })
    .refine((r) => r.status !== 'available' || !!r.file, {
      message: 'An "available" resource must have a file or URL.',
    }),
});

/* ------------------------------------------------------------------ */
/* Workshops & events                                                  */
/* ------------------------------------------------------------------ */
const events = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{yaml,yml}', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    start: z.coerce.date(),
    end: z.coerce.date().optional(),
    format: z.enum(['online', 'in-person', 'hybrid']),
    location: z.string().optional(),
    description: z.string(),
    registrationUrl: z.url().optional(),
    price: z.string().optional(),
  }),
});

export const collections = { stories, insights, resources, events };
