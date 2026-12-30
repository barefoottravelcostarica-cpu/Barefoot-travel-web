import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
import {defineConfig} from 'vite';

const rootDir = path.dirname(fileURLToPath(import.meta.url));

// Pure static site: no React, no TypeScript, no bundling required.
// This config only powers the preview server and copies static assets into dist/
// when the platform executes `npm run build`.
export default defineConfig({
  base: './',
  publicDir: false,
  plugins: [
    {
      name: 'copy-static-site',
      apply: 'build',
      closeBundle(error?: Error) {
        if (error) return;
        const distDir = path.resolve(rootDir, 'dist');
        if (!fs.existsSync(distDir)) {
          fs.mkdirSync(distDir, {recursive: true});
        }
        for (const folder of ['css', 'js', 'assets']) {
          const src = path.resolve(rootDir, folder);
          const dest = path.resolve(distDir, folder);
          if (fs.existsSync(src)) {
            fs.cpSync(src, dest, {recursive: true, force: true});
          }
        }
        const headersFile = path.resolve(rootDir, '_headers');
        if (fs.existsSync(headersFile)) {
          fs.copyFileSync(headersFile, path.resolve(distDir, '_headers'));
        }
      },
    },
  ],
  server: {
    hmr: process.env.DISABLE_HMR !== 'true',
    watch: process.env.DISABLE_HMR === 'true' ? null : {},
  },
});
