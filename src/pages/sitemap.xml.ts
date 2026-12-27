import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { absoluteUrl } from '../lib/site';

export const GET: APIRoute = async () => {
  const projects = await getCollection('projects');
  const posts = await getCollection('posts');
  const urls = [
    '/',
    '/resume/',
    '/projects/',
    '/pipeline/',
    '/posts/',
    '/certifications/',
    '/contact/',
    ...projects.map((project) => `/projects/${project.id}/`),
    ...posts.map((post) => `/posts/${post.id}/`),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (path) => `  <url>
    <loc>${absoluteUrl(path)}</loc>
  </url>`,
  )
  .join('\n')}
</urlset>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
