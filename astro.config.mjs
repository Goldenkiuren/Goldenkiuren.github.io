// @ts-check
import { defineConfig } from 'astro/config';

// SITE_URL and BASE_PATH are set by the GitHub Actions workflow.
// Locally they fall back to a user site (https://<user>.github.io/).
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site: process.env.SITE_URL || 'https://goldenkiuren.github.io',
  base,
  trailingSlash: 'always',
});
