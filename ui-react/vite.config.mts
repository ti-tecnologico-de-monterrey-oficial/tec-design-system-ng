/// <reference types='vitest' />
import * as fs from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import dts from 'vite-plugin-dts';
import * as path from 'path';

const DIST_DIR = path.resolve(import.meta.dirname, '../dist/ui-react');

export default defineConfig(() => ({
  root: import.meta.dirname,
  cacheDir: '../node_modules/.vite/ui-react',
  resolve: {
    tsconfigPaths: true,
  },
  plugins: [
    react(),
    {
      name: 'copy-static-assets',
      closeBundle() {
        fs.mkdirSync(DIST_DIR, { recursive: true });
        for (const file of fs.readdirSync(import.meta.dirname)) {
          if (file.endsWith('.md')) {
            fs.copyFileSync(
              path.join(import.meta.dirname, file),
              path.join(DIST_DIR, file),
            );
          }
        }

        const source = path.resolve(import.meta.dirname, '../shared/assets');
        if (!fs.existsSync(source)) {
          return;
        }

        const target = path.join(DIST_DIR, 'assets/shared');
        fs.mkdirSync(path.dirname(target), { recursive: true });
        fs.cpSync(source, target, { recursive: true });
      },
    },
    dts({
      entryRoot: 'src',
      tsconfigPath: path.join(import.meta.dirname, 'tsconfig.lib.json'),
      pathsToAliases: false,
    }),
  ],
  // Configuration for building your library.
  // See: https://vite.dev/guide/build.html#library-mode
  build: {
    outDir: DIST_DIR,
    emptyOutDir: true,
    reportCompressedSize: true,
    commonjsOptions: {
      transformMixedEsModules: true,
    },
    lib: {
      // Could also be a dictionary or array of multiple entry points.
      entry: 'src/index.ts',
      name: 'ui-react',
      fileName: 'index',
      // Change this to the formats you want to support.
      // Don't forget to update your package.json as well.
      formats: ['es' as const],
    },
    rolldownOptions: {
      // External packages that should not be bundled into your library.
      external: ['react', 'react-dom', 'react/jsx-runtime'],
    },
  },
}));
