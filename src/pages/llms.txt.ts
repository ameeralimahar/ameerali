import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE, absoluteUrl } from '../lib/site';
import { summary } from '../data/profile';

export const GET: APIRoute = async () => {
  const projects = (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);
  const posts = await getCollection('posts');

  const body = `# ${SITE.name}

> ${SITE.headline}. ${SITE.location}. ${SITE.availability}.

${summary}

- Email: ${SITE.email}
- GitHub: ${SITE.github}
- LinkedIn: ${SITE.linkedin}
- Resume: ${absoluteUrl('/resume.pdf')}
- Education: ${SITE.education.degree}, ${SITE.education.school}, ${SITE.education.years}

## Pages

- [About](${absoluteUrl('/')}): summary, release numbers, and areas of work
- [Resume](${absoluteUrl('/resume/')}): experience, education, and skills
- [Projects](${absoluteUrl('/projects/')}): ${projects.length} project write-ups
- [Pipeline](${absoluteUrl('/pipeline/')}): the CodePipeline release flow
- [Writing](${absoluteUrl('/posts/')}): ${posts.length} posts
- [Credentials](${absoluteUrl('/certifications/')}): certificates and scholarships
- [Contact](${absoluteUrl('/contact/')}): email and profile links
- [Full summary](${absoluteUrl('/llms-full.txt')})

## Selected projects

${projects
  .slice(0, 8)
  .map((project) => `- [${project.data.title}](${absoluteUrl(`/projects/${project.id}/`)}): ${project.data.tagline}`)
  .join('\n')}
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
