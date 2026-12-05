// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { site } from './src/config/site.ts';

export default defineConfig({
  // GitHub Pages project site: https://queencdn.github.io/queencdn-hotel-booking/
  site: site.origin,
  base: site.base,
  trailingSlash: 'ignore',
  output: 'static',
  build: {
    inlineStylesheets: 'always',
  },
  integrations: [
    sitemap({
      // Pages that must not appear in search results
      filter: (page) => !site.noindexPaths.some((path) => page.includes(path)),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
