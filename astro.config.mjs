import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://gokcen.akdag-ochnik.eu',
  trailingSlash: 'ignore',
  vite: {
    plugins: [tailwindcss()],
  },
});
