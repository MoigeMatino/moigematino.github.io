import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	// Articles are Markdown (or MDX) files in src/content/blog/.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			tags: z.array(z.string()).default([]),
			// Shown when the article is shared on LinkedIn or X; not shown on the page.
			image: image().optional(),
			// Drafts are marked "Draft" on the site so nobody mistakes them for published work.
			draft: z.boolean().default(false),
			// Set when the article first appeared elsewhere (for example dev.to).
			canonicalURL: z.string().url().optional(),
		}),
});

export const collections = { blog };
