import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/posts',
  }),
  schema: z
    .object({
      title: z.string().min(1),
      description: z.string().min(1),
      fecha: z.coerce.date().optional(),
      pubDate: z.coerce.date().optional(),
      draft: z.boolean().default(false),
    })
    .refine((data) => Boolean(data.fecha ?? data.pubDate), {
      message: 'Cada nota debe definir una fecha (campo "fecha").',
    })
    .transform((data) => ({
      title: data.title,
      description: data.description,
      fecha: (data.fecha ?? data.pubDate)!,
      draft: data.draft,
    })),
});

export const collections = { posts };
