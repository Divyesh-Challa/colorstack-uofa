// @ts-check
import { defineConfig } from 'astro/config';

// SITE_URL and BASE_PATH are set by the GitHub Pages workflow; a custom domain changes them there by itself.
export default defineConfig({
  site: process.env.SITE_URL || 'http://localhost:4321',
  base: process.env.BASE_PATH || '/',
  // the CSS minifier folds animation-timeline into the animation shorthand, which browsers reject
  vite: { build: { cssMinify: false } },
});
