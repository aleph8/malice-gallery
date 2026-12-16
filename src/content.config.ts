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
    sources: z.array(z.object({
      id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
      author: z.string().min(1),
      title: z.string().min(1),
      note: z.string().min(1),
      url: z.url({ protocol: /^https$/ }),
    })).min(1).refine(
      (sources) => new Set(sources.map((source) => source.id)).size === sources.length,
      'Cada referencia de la ficha necesita un identificador distinto',
    ),
  }),
});

export const collections = { obras };
