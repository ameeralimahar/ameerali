# Ameer Ali — DevOps & Cloud portfolio

Static [Astro](https://astro.build/) site for [Ameer Ali](https://github.com/ameeralimahar), positioned as a DevOps and Cloud engineer. Content lives in the repository as Markdown and TypeScript data. There is no database, admin dashboard, or server-side contact form.

Until a custom domain is attached, the public URL is:

**https://ameeralimahar.github.io/ameerali/**

## Local development

```bash
npm ci
npm run dev
```

```bash
npm run build
npm test
npm run preview
```

`npm test` checks the production build for unique titles and descriptions, canonical URLs, heading structure, internal links, sitemap/robots, and banned leftover copy from the previous site.

## Hosting

GitHub Actions builds and checks every pull request (`.github/workflows/ci.yml`). A push to `main` builds, checks, and deploys to GitHub Pages (`.github/workflows/pages.yml`).

In the repository settings, set **Pages → Source** to **GitHub Actions**.

## Switch to a custom domain

Hosting is controlled in one file: [`site.config.mjs`](site.config.mjs).

1. Buy the domain and decide the canonical host (for example `https://ameerali.com`).
2. Edit `site.config.mjs`:

```js
export const siteUrl = 'https://ameerali.com';
export const siteBase = '/';
```

3. Add `public/CNAME` containing only the domain, for example `ameerali.com`.
4. Point DNS at GitHub Pages (apex `A`/`ALIAS` records, or a `www` `CNAME` to `ameeralimahar.github.io`).
5. In GitHub Pages settings, set the custom domain and enable HTTPS.

Rebuild after that change so canonical URLs, the sitemap, Open Graph tags, and `llms.txt` all use the new origin. Internal links already follow `siteBase`.

## Content

| Path | What it holds |
| --- | --- |
| `src/content/projects/` | Project pages |
| `src/content/posts/` | Writing |
| `src/data/profile.ts` | Summary, skills, experience, certifications, achievements |
| `public/resume.pdf` | Downloadable DevOps resume |
| `public/images/` | Self-hosted WebP images |

## Contact

The site uses a `mailto:` link and a copy-email button. No form backend is required.
