import { readFileSync } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

/** Vite leaves <link> icons as separate files, so embed them for the one-file build. */
const inlineIcons: Plugin = {
  name: 'inline-icons',
  transformIndexHtml: {
    order: 'pre',
    handler: (html) =>
      html.replace(/\/src\/assets\/[\w-]+\.(svg|png)/g, (path, ext) => {
        const type = ext === 'svg' ? 'image/svg+xml' : 'image/png';
        return `data:${type};base64,${readFileSync(`.${path}`).toString('base64')}`;
      }),
  },
};

// `npm run build:single` emits one self-contained HTML file in dist-single/.
export default defineConfig(({ mode }) => ({
  plugins: [react(), ...(mode === 'single' ? [inlineIcons, viteSingleFile()] : [])],
  build: mode === 'single' ? { outDir: 'dist-single' } : {},
}));
