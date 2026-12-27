// @ts-check
import { loadEnv } from 'vite';
import { defineConfig } from 'astro/config';
import sanity from '@sanity/astro';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import netlify from '@astrojs/netlify';
const { SANITY_PROJECT_ID, SANITY_DATASET, SANITY_API_VERSION } = loadEnv(
	process.env.NODE_ENV || '',
	process.cwd(),
	''
);

import { fileURLToPath } from 'node:url'

const srcDir = fileURLToPath(new URL('./src', import.meta.url));

// https://astro.build/config
export default defineConfig({
	site: 'https://iankduffy.com',
	// output: 'hybrid',
	// output: 'server',
	devToolbar: {
		enabled: false,
	},
	vite: {
        resolve: {
            // Aliases for JS/TS/Astro imports (kept in sync with tsconfig paths)
            alias: {
                '@styles': fileURLToPath(new URL('./src/styles', import.meta.url)),
                '@layout': fileURLToPath(new URL('./src/layout', import.meta.url)),
                '@pages': fileURLToPath(new URL('./src/pages', import.meta.url)),
                '@': srcDir,
            },
        },
        css: {
            preprocessorOptions: {
                scss: {
                    // Sass resolves @use/@import through its own loader, not Vite's
                    // alias map. Adding src as a load path lets stylesheets be
                    // imported relative to src, e.g. @use 'styles/parts/breakpoints'.
                    loadPaths: [srcDir],
                },
            },
        },
    },


	integrations: [
		sanity({
			projectId: SANITY_PROJECT_ID,
			dataset: SANITY_DATASET,
			useCdn: true,
			apiVersion: SANITY_API_VERSION,
			// perspective: 'previewDrafts',
			// token: process.env.SANITY_DRAFT_KEY,
		}),
		react({
			include: ['**/react/*'],
		}),
		sitemap({
			filter: (page) =>
				page !== 'https://iankduffy.com/uses/' &&
				page !== 'https://iankduffy.com/snippets/',
		}),
	],

	adapter: netlify(),
});
