import type { Meta, StoryObj } from '@storybook/react-vite';
import { BmbTitle } from './index';

const sizes = [
  '1',
  '2',
  '3',
  '4',
  '4_5',
  '5',
  '6',
  '7',
  '8',
  '9',
  '10',
  '11',
  '12',
];
const weights = ['100', '200', '300', '400', '500', '600', '700', '800', '900'];

const meta = {
  title: 'Dev tools/Title',
  component: BmbTitle,
  argTypes: {
    componentTitle: { control: 'text' },
    titleSize: { control: 'radio', options: sizes },
    titleFontWeight: { control: 'select', options: weights },
    subtitle: { control: 'text' },
    subtitleSize: { control: 'radio', options: sizes },
    subtitleFontWeight: { control: 'select', options: weights },
    isCenterContent: { control: 'boolean' },
  },
  args: {
    componentTitle: 'Title',
    titleSize: '5',
    titleFontWeight: '600',
    subtitle: 'Subtitle',
    subtitleSize: '3',
    subtitleFontWeight: '400',
    isCenterContent: false,
  },
} satisfies Meta<typeof BmbTitle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
