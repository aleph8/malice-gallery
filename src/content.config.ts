import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const obras = defineCollection({
  loader: glob({ base: './src/content/obras', pattern: '*.md' }),
  schema: ({ image }) => z.object({
    title: z.string().min(1),
    order: z.number().int().positive(),
    period: z.string().min(1),
    family: z.string().min(1),
    component: z.string().min(1),
    caption: z.string().min(1),
    image: image(),
    alt: z.string().min(1),
  }),
});

export const collections = { obras };
