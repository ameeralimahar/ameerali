import { siteUrl, siteBase } from '../../site.config.mjs';

export const SITE = {
  name: 'Ameer Ali',
  title: 'Ameer Ali — DevOps & Cloud Engineer (AWS)',
  headline: 'DevOps & Cloud Engineer (AWS)',
  tagline: 'CI/CD · Cloud Security & Monitoring',
  description:
    'DevOps and cloud engineer at SIBA Testing Services. Automated AWS CodePipeline and GitHub Actions releases, and hardens production Windows/IIS and S3/CloudFront systems.',
  email: 'ameerali.bscssef20@iba-suk.edu.pk',
  github: 'https://github.com/ameeralimahar',
  linkedin: 'https://www.linkedin.com/in/ameeralimahar',
  location: 'Sukkur, Pakistan',
  availability: 'Open to remote and relocation',
  education: {
    degree: 'BS Computer Science',
    school: 'Sukkur IBA University',
    years: 'Oct 2020 – Jun 2024',
  },
  url: siteUrl.replace(/\/$/, ''),
  base: siteBase.endsWith('/') ? siteBase : `${siteBase}/`,
};

export function withBase(path = '/'): string {
  const base = SITE.base;
  if (!path || path === '/') return base;
  const clean = path.replace(/^\//, '');
  return `${base}${clean}`.replace(/\/{2,}/g, '/');
}

export function absoluteUrl(path = '/'): string {
  const origin = SITE.url;
  const joined = withBase(path);
  if (joined === '/') return `${origin}/`;
  return `${origin}${joined.startsWith('/') ? joined : `/${joined}`}`;
}

export function pageTitle(title: string): string {
  if (title === SITE.title) return title;
  return `${title} · ${SITE.name}`;
}
