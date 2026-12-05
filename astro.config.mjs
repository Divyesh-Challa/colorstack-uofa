// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

// SITE_URL is set in the Vercel project; a custom domain later only changes that.
export default defineConfig({
  site: process.env.SITE_URL || 'http://localhost:4321',
  // pages render from the Google Sheet and are cached for 60 s; if the sheet fails, Vercel keeps the last good copy
  output: 'server',
  adapter: vercel({ isr: { expiration: 60 } }),
  // the CSS minifier folds animation-timeline into the animation shorthand, which browsers reject
  vite: { build: { cssMinify: false } },
});
