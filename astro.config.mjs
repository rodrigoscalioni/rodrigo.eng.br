import { defineConfig } from 'astro/config';
export default defineConfig({
  site: process.env.PAGES_ORIGIN || 'https://rodrigo.eng.br',
  base: process.env.PAGES_BASE_PATH || '/',
  output: 'static',
  trailingSlash: 'always',
});
