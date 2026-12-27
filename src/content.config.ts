import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    description: z.string(),
    category: z.enum([
      'DevOps',
      'Cloud',
      'Full-Stack',
      'AI-ML',
      'Data',
      'Venture',
    ]),
    stack: z.array(z.string()),
    featured: z.boolean().default(false),
    order: z.number(),
    demo: z.string().url().optional(),
    repo: z.string().url().optional(),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    gallery: z
      .array(
        z.object({
          src: z.string(),
          alt: z.string(),
        }),
      )
      .optional(),
    schemaType: z.enum(['SoftwareSourceCode', 'CreativeWork']).default('CreativeWork'),
  }),
});

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
  }),
});

export const collections = { projects, posts };
