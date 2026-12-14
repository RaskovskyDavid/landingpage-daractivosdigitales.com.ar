import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://daractivosdigitales.com.ar',
  base: '/blog',
  outDir: '../public/blog',
  trailingSlash: 'never',
  build: {
    format: 'file',
  },
});
