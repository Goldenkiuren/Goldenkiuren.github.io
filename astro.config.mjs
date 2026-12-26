// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE_URL and BASE_PATH are set by the GitHub Actions workflow.
// Locally they fall back to a user site (https://<user>.github.io/).
const base = process.env.BASE_PATH || '/';
const site = process.env.SITE_URL || 'https://goldenkiuren.github.io';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [
    sitemap({
      // The root page only redirects to /en/ or /pt/, and the 404 page is not content.
      filter: (page) => {
        const path = new URL(page).pathname.replace(base.replace(/\/$/, ''), '') || '/';
        return path !== '/' && !path.startsWith('/404');
      },
      // Each page lists its other language, so search engines show the right one.
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', pt: 'pt' },
      },
    }),
  ],
});
