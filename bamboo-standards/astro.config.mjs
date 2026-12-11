// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import angular from '@analogjs/astro-angular';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

const FAVICON_PATH = '/favicon.ico';

// El plugin de Angular desactiva la transformación TS por defecto; los .ts de node_modules
// (p. ej. astro-expressive-code) llegarían sin compilar.
const nodeModulesTs = () => ({
  name: 'node-modules-ts',
  enforce: 'pre',
  async transform(code, id) {
    const file = id.split('?')[0];
    if (!file.endsWith('.ts') || !file.includes('/node_modules/')) return null;
    const viteEntry = createRequire(import.meta.url).resolve('vite', {
      paths: [createRequire(import.meta.url).resolve('astro')],
    });
    const { transformWithOxc } = await import(pathToFileURL(viteEntry).href);
    return transformWithOxc(code, file, { lang: 'ts' });
  },
});

// https://astro.build/config
export default defineConfig({
  outDir: '../dist/bamboo-standards',
  vite: {
    server: { fs: { allow: ['..'] } },
    plugins: [nodeModulesTs()],
  },
  integrations: [
    angular({ vite: { tsconfig: './tsconfig.angular.json' } }),
    starlight({
      title: {
        es: 'Documentación técnica de Bamboo',
        en: 'Bamboo Technical Documentation',
      },
      favicon: FAVICON_PATH,
      locales: {
        root: { label: 'Español', lang: 'es' },
        en: { label: 'English', lang: 'en' },
      },
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/ti-tecnologico-de-monterrey-oficial/tec-design-system-ng',
        },
      ],
      sidebar: [
        {
          label: 'Guías',
          translations: { en: 'Guides' },
          items: [
            {
              label: 'QA de diseño',
              translations: { en: 'Design QA' },
              slug: 'guides/qa-design',
            },
            {
              label: 'Guía de ejemplo',
              translations: { en: 'Example Guide' },
              slug: 'guides/example',
            },
            {
              label: 'Flujo de ramas y Pull Requests',
              translations: { en: 'Branch and Pull Request workflow' },
              slug: 'guides/branches-and-pr-workflows',
            },
          ],
        },
        {
          label: 'Referencia',
          translations: { en: 'Reference' },
          items: [{ autogenerate: { directory: 'reference' } }],
        },
      ],
    }),
  ],
});
