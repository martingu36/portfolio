// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Dirección pública: Astro la usa para generar URLs absolutas (enlaces entre idiomas)
  site: 'https://portfolio-marriagada.netlify.app',
  vite: {
    plugins: [tailwindcss()]
  }
});