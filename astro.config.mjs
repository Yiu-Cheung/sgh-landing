// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://smartgalleryhub.com',
  vite: {
    plugins: [tailwindcss()]
  },
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.includes('/admin/'),
      // Standalone tutorial pages served from public/ are not Astro routes, so list them by hand.
      customPages: [
        'https://smartgalleryhub.com/tutorials/SGH-model-release-guide.html',
        'https://smartgalleryhub.com/tutorials/SGH-submission-flow.html',
      ],
    }),
  ]
});