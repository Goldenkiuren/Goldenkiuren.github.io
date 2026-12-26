import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  // One Markdown file per project and language: src/content/projects/<lang>/<slug>.md
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    summary: z.string(),
    category: z.enum(['ai', 'game', 'other', 'research']),
    year: z.string().optional(),
    context: z.string().optional(),
    team: z.array(z.string()).optional(),
    tags: z.array(z.string()).default([]),
    repo: z.string().url().optional(),
    demo: z.string().url().optional(),
    /** Screenshot in public/, e.g. "/images/geowarlock.jpg". A JPEG, also used for the link preview. */
    image: z.string(),
    imageAlt: z.string().optional(),
    /** Optional larger version shown when the image is opened, e.g. a 2x render of a diagram */
    imageFull: z.string().optional(),
    order: z.number(),
    /** Placeholder cards show on the home page but get no page of their own */
    placeholder: z.boolean().default(false),
  }),
});

export const collections = { projects };
