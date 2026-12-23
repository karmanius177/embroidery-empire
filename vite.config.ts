import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  base: process.env.VITE_BASE ?? '/',
  plugins: [tailwindcss()],
  build: {
    target: 'esnext',
    minify: true,
    cssMinify: true,
    sourcemap: false,
  },
  server: {
    host: true,
    port: 5173,
  },
});
