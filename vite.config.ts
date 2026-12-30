import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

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
        const distDir = path.resolve(__dirname, 'dist');
        if (!fs.existsSync(distDir)) {
          fs.mkdirSync(distDir, {recursive: true});
        }
        for (const folder of ['css', 'js', 'assets']) {
          const src = path.resolve(__dirname, folder);
          const dest = path.resolve(distDir, folder);
          if (fs.existsSync(src)) {
            fs.cpSync(src, dest, {recursive: true, force: true});
          }
        }
      },
    },
  ],
  server: {
    hmr: process.env.DISABLE_HMR !== 'true',
    watch: process.env.DISABLE_HMR === 'true' ? null : {},
  },
});
