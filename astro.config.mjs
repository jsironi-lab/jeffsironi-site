import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://jeffsironi.com',
  output: 'static',
  // GitHub Pages serves folders at a trailing-slash URL and redirects the bare one, so every link,
  // canonical and sitemap entry uses the slash form to give Google one URL per page.
  trailingSlash: 'always',
  integrations: [sitemap()],
});
