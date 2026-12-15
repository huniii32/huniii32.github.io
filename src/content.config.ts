import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { researchFieldSlugs } from './lib/research';

const posts = defineCollection({
  loader: glob({
    base: './src/content/posts',
    pattern: '**/index.mdx',
    generateId: ({ entry }) =>
      entry
        .replaceAll('\\', '/')
        .replace(/\/index\.mdx$/i, '')
        .split('/')
        .map((segment) => segment.replace(/^\d{4}-\d{2}-\d{2}-/, ''))
        .join('/'),
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(1),
      description: z.string().min(1),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      category: z.enum(['ai-research', 'insurtech', 'baseball']),
      tags: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
      math: z.boolean().default(false),
      cover: image(),
      coverAlt: z.string().min(1),
      sources: z.array(z.object({ title: z.string(), url: z.url() })).optional(),
      research: z
        .object({
          field: z.enum(researchFieldSlugs),
          venue: z.string().min(1).optional(),
        })
        .optional(),
      review: z
        .object({
          status: z.enum(['unreviewed', 'reviewed', 'needs-fix']).default('unreviewed'),
          note: z.string().optional(),
        })
        .default({ status: 'unreviewed' }),
    }),
});

export const collections = { posts };
