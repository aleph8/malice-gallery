import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  build: { format: 'directory' },
  trailingSlash: 'always',
  site: process.env.GALLERY_SITE || undefined,
  base: process.env.GALLERY_BASE || '/',
});
