import { getCollection, type CollectionEntry } from 'astro:content';
import { showDrafts } from '@/data/site';

export type Story = CollectionEntry<'stories'>;
export type Insight = CollectionEntry<'insights'>;

/** Published stories, sorted by `order` then name. */
export async function getStories(): Promise<Story[]> {
  const all = await getCollection('stories', ({ data }) => showDrafts || !data.draft);
  return all.sort((a, b) => a.data.order - b.data.order || a.data.name.localeCompare(b.data.name));
}

/** Published insights, newest first. */
export async function getInsights(): Promise<Insight[]> {
  const all = await getCollection('insights', ({ data }) => showDrafts || !data.draft);
  return all.sort((a, b) => b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf());
}

/** Upcoming events (end or start date in the future), soonest first. */
export async function getUpcomingEvents(now = new Date()) {
  const all = await getCollection('events');
  return all
    .filter((e) => (e.data.end ?? e.data.start) >= now)
    .sort((a, b) => a.data.start.valueOf() - b.data.start.valueOf());
}

export async function getResources() {
  const all = await getCollection('resources');
  return all.sort((a, b) => a.data.order - b.data.order);
}

export const formatDate = (d: Date, opts: Intl.DateTimeFormatOptions = {}) =>
  d.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/London',
    ...opts,
  });

/** Rough reading time for Markdown bodies. */
export const readingTime = (body = '') =>
  Math.max(1, Math.round(body.trim().split(/\s+/).length / 220));
