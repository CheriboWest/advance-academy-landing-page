#!/usr/bin/env node
/**
 * Post-build validation for the static site in ./dist.
 * Run with `npm test` after `npm run build`.
 *
 * Checks every HTML page for:
 *  - internal links (href/src) that resolve to a built file, including #anchors
 *  - exactly one <h1>, a <title>, meta description, canonical and og:image
 *  - <img> elements with an alt attribute
 *  - valid JSON-LD
 *  - a sitemap that lists every indexable page
 */
import { readdir, readFile, stat } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;
const errors = [];
const fail = (page, msg) => errors.push(`${page}: ${msg}`);

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}

const exists = async (p) => !!(await stat(p).catch(() => null));

/** Map a URL path to the file the static host would serve. */
async function resolvePath(urlPath) {
  const clean = decodeURIComponent(urlPath.split('#')[0].split('?')[0]);
  const base = join(DIST, clean);
  if (clean.endsWith('/'))
    return (await exists(join(base, 'index.html'))) ? join(base, 'index.html') : null;
  if (await exists(base)) return base;
  if (await exists(join(base, 'index.html'))) return join(base, 'index.html');
  return null;
}

const attr = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`, 'i'))?.[1];

const files = await walk(DIST);
const htmlFiles = files.filter((f) => f.endsWith('.html'));
const idCache = new Map();
const idsFor = async (file) => {
  if (!idCache.has(file)) {
    const html = await readFile(file, 'utf8');
    idCache.set(file, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  }
  return idCache.get(file);
};

let linkCount = 0;
for (const file of htmlFiles) {
  const page = '/' + relative(DIST, file).split(sep).join('/');
  const html = await readFile(file, 'utf8');
  const is404 = page === '/404.html';

  // Metadata
  const h1s = html.match(/<h1[\s>]/g)?.length ?? 0;
  if (h1s !== 1) fail(page, `expected 1 <h1>, found ${h1s}`);
  if (!/<title>[^<]{5,}<\/title>/.test(html)) fail(page, 'missing <title>');
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  if (!desc || desc.length < 50) fail(page, 'missing or short meta description');
  if (desc && desc.length > 170) fail(page, `meta description too long (${desc.length})`);
  if (!/<link rel="canonical" href="https?:\/\//.test(html)) fail(page, 'missing canonical');
  if (!/<meta property="og:image" content="https?:\/\//.test(html)) fail(page, 'missing og:image');
  if (!/<html lang="en-GB"/.test(html)) fail(page, 'missing lang attribute');

  // Images need alt text (alt="" is allowed for decorative images)
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\salt(="|[\s>])/.test(m[0])) fail(page, `<img> without alt: ${m[0].slice(0, 80)}`);
  }

  // JSON-LD
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(m[1]);
    } catch {
      fail(page, 'invalid JSON-LD');
    }
  }

  // Links
  for (const m of html.matchAll(/<(a|link|img|source|script|video)\b[^>]*>/g)) {
    const tag = m[0];
    for (const name of ['href', 'src']) {
      const val = attr(tag, name);
      if (!val) continue;
      if (/^(https?:|mailto:|tel:|data:|javascript:)/i.test(val)) {
        if (val === '#') fail(page, 'empty # link');
        continue;
      }
      linkCount++;
      if (val === '#') {
        fail(page, `placeholder link href="#"`);
        continue;
      }
      if (val.startsWith('#')) {
        if (!(await idsFor(file)).has(val.slice(1))) fail(page, `missing anchor ${val}`);
        continue;
      }
      if (!val.startsWith('/')) {
        fail(page, `relative URL (use root-relative): ${val}`);
        continue;
      }
      const target = await resolvePath(val);
      if (!target) {
        fail(page, `broken link ${val}`);
        continue;
      }
      const hash = val.split('#')[1];
      if (
        hash &&
        target.endsWith('.html') &&
        !(await idsFor(target)).has(decodeURIComponent(hash))
      ) {
        fail(page, `missing anchor ${val}`);
      }
    }
  }
  if (is404) continue;
}

// Sitemap coverage
const sitemapFiles = files.filter((f) => /sitemap-\d+\.xml$/.test(f));
const sitemapUrls = new Set();
for (const f of sitemapFiles) {
  for (const m of (await readFile(f, 'utf8')).matchAll(/<loc>([^<]+)<\/loc>/g))
    sitemapUrls.add(new URL(m[1]).pathname);
}
if (sitemapFiles.length === 0) errors.push('sitemap: no sitemap files generated');
for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8');
  const path =
    '/' +
    relative(DIST, file)
      .split(sep)
      .join('/')
      .replace(/index\.html$/, '');
  if (path === '/404.html' || /name="robots" content="noindex/.test(html)) continue;
  if (!sitemapUrls.has(path)) errors.push(`sitemap: missing ${path}`);
}

if (!(await exists(join(DIST, 'robots.txt')))) errors.push('robots.txt missing');

console.log(
  `Checked ${htmlFiles.length} pages, ${linkCount} internal links, ${sitemapUrls.size} sitemap URLs.`,
);
if (errors.length) {
  console.error(`\n${errors.length} problem(s):\n- ` + errors.join('\n- '));
  process.exit(1);
}
console.log('All checks passed.');
