import type { ImageMetadata } from 'astro';

/**
 * Employer logos, keyed by a slug of the employer name as written in the
 * success stories (e.g. "M&G" -> "m-g"). Files live in
 * src/assets/images/employers/. Logos are the companies' own published icons
 * (website icons or their official logo files); an employer without a file
 * falls back to a generic building icon.
 */
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/images/employers/*.png', {
  eager: true,
});

const logos = new Map(
  Object.entries(files).map(([path, mod]) => [
    path
      .split('/')
      .pop()!
      .replace(/\.png$/, ''),
    mod.default,
  ]),
);

export const employerSlug = (name: string) =>
  name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export const employerLogo = (name?: string): ImageMetadata | undefined =>
  name ? logos.get(employerSlug(name)) : undefined;
