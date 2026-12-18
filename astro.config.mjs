// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://belmonti.github.io',
  base: '/whatsapp-is-landing',
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()],
  },
});
