import { defineConfig, sharpImageService } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// On Vercel the production address is provided at build time, so canonical links,
// the sitemap and share images follow the real domain without editing this file.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? 'hynaty-technologies.vercel.app';

export default defineConfig({
  site: `https://${host}`,
  trailingSlash: 'never',
  devToolbar: { enabled: false },
  build: { format: 'file', inlineStylesheets: 'never' },
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
  image: {
    service: sharpImageService({ avif: { quality: 52, effort: 2 }, webp: { quality: 70 } }),
  },
  // Scripts stay in their own files so the Content-Security-Policy can refuse inline ones.
  vite: { build: { assetsInlineLimit: 0 } },
});
