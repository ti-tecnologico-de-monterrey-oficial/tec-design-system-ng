import { addons } from 'storybook/manager-api';
import bambooDarkTheme from './bambooDarkTheme';

addons.setConfig({
  toolbar: {
    'storybook/background': { hidden: true },
  },
  theme: bambooDarkTheme,
});
