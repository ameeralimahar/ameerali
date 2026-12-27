import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE, absoluteUrl } from '../lib/site';
import { achievements, certifications, experience, skills, summary } from '../data/profile';

export const GET: APIRoute = async () => {
  const projects = (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);
  const posts = (await getCollection('posts')).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

  const body = `# ${SITE.name} — full summary

${SITE.headline}
${SITE.location} · ${SITE.availability}
Email: ${SITE.email}
GitHub: ${SITE.github}
LinkedIn: ${SITE.linkedin}
Resume: ${absoluteUrl('/resume.pdf')}

## Summary

${summary}

## Experience

${experience
  .map((job) => {
    const groups = job.groups
      .map((group) => `### ${group.title}\n${group.items.map((item) => `- ${item}`).join('\n')}`)
      .join('\n\n');
    return `## ${job.role}\n${job.org}, ${job.location} · ${job.dates}\n\n${groups}`;
  })
  .join('\n\n')}

## Education

${SITE.education.degree}, ${SITE.education.school}, ${SITE.education.years}

## Skills

${skills.map((group) => `- ${group.group}: ${group.items.join(', ')}`).join('\n')}

## Projects

${projects
  .map((project) => {
    const links = [
      absoluteUrl(`/projects/${project.id}/`),
      project.data.demo,
      project.data.repo,
    ]
      .filter(Boolean)
      .join(' · ');
    return `### ${project.data.title}\n${project.data.tagline}\n${project.data.description}\nStack: ${project.data.stack.join(', ')}\n${links}`;
  })
  .join('\n\n')}

## Posts

${posts
  .map((post) => `- [${post.data.title}](${absoluteUrl(`/posts/${post.id}/`)}): ${post.data.description}`)
  .join('\n')}

## Certifications

${certifications.map((cert) => `- ${cert.title} — ${cert.issuer}${cert.url ? ` (${cert.url})` : ''}`).join('\n')}

## Achievements

${achievements.map((item) => `- ${item.title} (${item.date}): ${item.detail}`).join('\n')}
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
