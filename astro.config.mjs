import { defineConfig } from 'astro/config';

// O site definitivo será servido na raiz do domínio próprio.
export default defineConfig({
  site: 'https://rodrigo.eng.br',
  output: 'static',
  trailingSlash: 'always',
});
