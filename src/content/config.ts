import { defineCollection, z } from 'astro:content';

const posts = defineCollection({
 	type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.date(),
    tags: z.array(z.string()),
 		summary: z.string(),
 		emoji: z.string().optional(),
 		cover: z.string().optional(),
  }),
});

export const collections = { posts };
