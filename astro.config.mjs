import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://ecomtools.colecode.net',
  integrations: [mdx(), sitemap()],
});
