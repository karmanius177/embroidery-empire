import tailwindcss from '@tailwindcss/vite';
import { defineConfig, type Plugin } from 'vite';

function inlineCssPlugin(): Plugin {
  return {
    name: 'inline-built-css',
    enforce: 'post',
    apply: 'build',
    generateBundle(_, bundle) {
      const htmlAsset = bundle['index.html'];
      if (!htmlAsset || htmlAsset.type !== 'asset' || typeof htmlAsset.source !== 'string') return;

      let html = htmlAsset.source;
      for (const [fileName, chunk] of Object.entries(bundle)) {
        if (
          fileName.endsWith('.css') &&
          chunk.type === 'asset' &&
          typeof chunk.source === 'string'
        ) {
          const escaped = fileName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          const linkRe = new RegExp(
            `<link\\s+[^>]*rel=["']stylesheet["'][^>]*href=["'][^"']*${escaped}["'][^>]*>`,
            'i',
          );
          if (linkRe.test(html)) {
            html = html.replace(linkRe, `<style>${chunk.source}</style>`);
            delete bundle[fileName];
          }
        }
      }
      htmlAsset.source = html;
    },
  };
}

export default defineConfig({
  base: process.env.VITE_BASE ?? '/',
  plugins: [tailwindcss(), inlineCssPlugin()],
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
