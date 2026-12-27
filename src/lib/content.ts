import { getCollection, type CollectionEntry } from 'astro:content';
import { showDrafts } from '@/data/site';

export type Story = CollectionEntry<'stories'>;

/** Published stories, sorted by `order` then name. */
export async function getStories(): Promise<Story[]> {
  const all = await getCollection('stories', ({ data }) => showDrafts || !data.draft);
  return all.sort((a, b) => a.data.order - b.data.order || a.data.name.localeCompare(b.data.name));
}

export const formatDate = (d: Date, opts: Intl.DateTimeFormatOptions = {}) =>
  d.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/London',
    ...opts,
  });
