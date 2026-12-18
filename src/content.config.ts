import { glob } from 'astro/loaders';
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({
    base: './src/content/blog',
    pattern: '*/index.md',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string().trim().min(1),
      date: z.iso.date(),
      summary: z.string().trim().min(1),
      cover: z
        .object({
          image: image(),
          alt: z.string().trim().min(1),
        })
        .optional(),
    }),
});

export const collections = { blog };
