import type { StorybookConfig } from '@storybook/angular';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
// import dotenv from 'dotenv';

const dirname = path.dirname(fileURLToPath(import.meta.url));
// dotenv.config({ path: path.resolve(dirname, '../../.env') });


const config: StorybookConfig = {
  stories: ['../src/lib/**/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: [
    '@storybook/addon-onboarding',
    '@storybook/addon-docs',
    '@storybook/addon-a11y',
    '@storybook/addon-themes',
  ],
  staticDirs: [
    { from: '../../shared/assets', to: '/assets' },
    {
      from: '../../node_modules/@material-symbols/svg-400/rounded',
      to: '/assets/icons/material-rounded',
    },
  ],
  framework: {
    name: '@storybook/angular',
    options: {},
  },
  tags: {
    hideInSidebar: {
      hideFromSidebar: true,
    },
  },
  storySorts: [
    // Sort stories alphabetically with custom order for specific sections
    {
      method: 'alphabetical',
      order: [
        'Foundations',
        ['*', 'Layouts', 'System elements'],
        'Components',
        ['*', 'Dev tools'],
        '*',
        'Particularities',
        ['*', 'mitec web', ['*', 'Landings']],
        'Templates',
        'Dev tools',
        'Internals',
        'Deprecated',
      ],
      locales: 'en-US',
    },
  ],
  docs: {
    docsMode: process.env.STORYBOOK_DOCS_MODE === 'true',
    defaultName: 'Documentation',
  },
  webpackFinal: async (config, { configType }) => {
    config.mode = configType === 'PRODUCTION' ? 'production' : 'development';
    for (const plugin of config.plugins ?? []) {
      if (plugin && 'definitions' in plugin) {
        const definitions = plugin.definitions as Record<string, unknown>;
        if ('process.env.NODE_ENV' in definitions) {
          definitions['process.env.NODE_ENV'] = JSON.stringify(config.mode);
        }
        const environment = definitions['process.env'];
        if (
          environment &&
          typeof environment === 'object' &&
          'NODE_ENV' in environment
        ) {
          environment.NODE_ENV = JSON.stringify(config.mode);
        }
      }
    }
    // Angular supplies source-map plugins; Webpack's devtool would add another.
    if (
      config.plugins?.some(
        (plugin) => plugin?.constructor?.name === 'SourceMapDevToolPlugin',
      )
    ) {
      config.devtool = false;
    }
    config.resolve ||= {};
    config.resolve.alias = {
      ...config.resolve.alias,
      '@docs': path.resolve(dirname, '../../docs'),
    };
    return config;
  },
};

export default config;

// To customize your webpack configuration you can use the webpackFinal field.
// Check https://storybook.js.org/docs/react/builders/webpack#extending-storybooks-webpack-config
// and https://nx.dev/recipes/storybook/custom-builder-configs
