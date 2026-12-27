import { readdir, readFile, stat } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { siteBase, siteUrl } from '../site.config.mjs';

const dist = new URL('../dist/', import.meta.url);
const distPath = dist.pathname;
const origin = siteUrl.replace(/\/$/, '');
const base = siteBase.endsWith('/') ? siteBase : `${siteBase}/`;

const banned = [
  '3M+',
  '8+ Production',
  '4+ AI',
  '0% billing',
  'Production-Ready',
  '2+ years',
  'Source: manual',
  'Source: github sync',
  'Univeristy',
  'athentication',
  'if asked in an interview',
  'Suggested category',
  'millions of exam',
  'millions of people',
];

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(path)));
    else files.push(path);
  }
  return files;
}

function attr(html, name) {
  const match = html.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`, 'i'));
  return match ? match[1].replace(/<[^>]+>/g, '').trim() : '';
}

function meta(html, key, value) {
  const re = new RegExp(`<meta[^>]+${key}=["']${value}["'][^>]*>`, 'i');
  const tag = html.match(re)?.[0] ?? '';
  return tag.match(/content=["']([^"']+)["']/)?.[1] ?? '';
}

const files = await walk(distPath);
const htmlFiles = files.filter((file) => file.endsWith('.html'));
const errors = [];
const titles = new Map();
const descriptions = new Map();

const required = [
  'index.html',
  '404.html',
  'robots.txt',
  'sitemap.xml',
  'llms.txt',
  'llms-full.txt',
  'resume.pdf',
  'og.png',
  'manifest.webmanifest',
];

for (const name of required) {
  try {
    await stat(join(distPath, name));
  } catch {
    errors.push(`Missing ${name}`);
  }
}

for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8');
  const rel = relative(distPath, file);
  const title = attr(html, 'title');
  const description = meta(html, 'name', 'description');
  const canonical = html.match(/<link[^>]+rel=["']canonical["'][^>]*>/i)?.[0]?.match(/href=["']([^"']+)["']/)?.[1];
  const h1s = [...html.matchAll(/<h1[\s>]/gi)];

  if (!title) errors.push(`${rel}: missing title`);
  if (!description) errors.push(`${rel}: missing description`);
  if (!canonical) errors.push(`${rel}: missing canonical`);
  if (canonical && !canonical.startsWith(origin + (base === '/' ? '/' : base.slice(0, -1)))) {
    errors.push(`${rel}: canonical ${canonical} does not use configured site URL/base`);
  }
  if (h1s.length !== 1) errors.push(`${rel}: expected one h1, found ${h1s.length}`);
  if (!html.includes('application/ld+json')) errors.push(`${rel}: missing JSON-LD`);
  if (!html.includes('og:image')) errors.push(`${rel}: missing og:image`);

  if (titles.has(title)) errors.push(`Duplicate title "${title}" on ${rel} and ${titles.get(title)}`);
  else titles.set(title, rel);
  if (descriptions.has(description)) {
    errors.push(`Duplicate description on ${rel} and ${descriptions.get(description)}`);
  } else descriptions.set(description, rel);

  for (const phrase of banned) {
    if (html.includes(phrase)) errors.push(`${rel}: banned phrase "${phrase}"`);
  }

  const hrefs = [...html.matchAll(/\s(?:href|src)=["']([^"']+)["']/gi)].map((m) => m[1]);
  for (const href of hrefs) {
    if (
      href.startsWith('http://') ||
      href.startsWith('https://') ||
      href.startsWith('mailto:') ||
      href.startsWith('#') ||
      href.startsWith('data:')
    ) {
      continue;
    }
    let path = href.split('#')[0].split('?')[0];
    if (!path) continue;
    if (path.startsWith(base)) path = path.slice(base.length - 1);
    else if (base !== '/' && path.startsWith('/') && !path.startsWith(base)) {
      errors.push(`${rel}: internal URL ${href} is missing base path ${base}`);
      continue;
    }
    if (path.endsWith('/')) path += 'index.html';
    const target = join(distPath, path.replace(/^\//, ''));
    try {
      await stat(target);
    } catch {
      errors.push(`${rel}: broken internal link ${href}`);
    }
  }
}

const sitemap = await readFile(join(distPath, 'sitemap.xml'), 'utf8');
if (!sitemap.includes(`${origin}${base === '/' ? '/' : base}`)) {
  errors.push('sitemap.xml does not use the configured public URL');
}

const robots = await readFile(join(distPath, 'robots.txt'), 'utf8');
for (const bot of ['GPTBot', 'ClaudeBot', 'PerplexityBot', 'Google-Extended']) {
  if (!robots.includes(bot)) errors.push(`robots.txt missing ${bot}`);
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}

console.log(`Checked ${htmlFiles.length} HTML pages, sitemap, robots, and required files.`);
