import { defineConfig } from 'astro/config';
import { redirecciones } from './src/redirecciones.mjs';

// GitHub Actions pasa --site y --base. En local se sirve en la raíz.
export default defineConfig({
  site: 'https://quindaya.com',
  trailingSlash: 'always',
  redirects: redirecciones,
});
