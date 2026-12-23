// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://moigematino.github.io',
	integrations: [mdx(), sitemap()],
	markdown: {
		// Code blocks follow the reader's light or dark setting.
		shikiConfig: {
			themes: { light: 'github-light', dark: 'vitesse-dark' },
		},
	},
});
