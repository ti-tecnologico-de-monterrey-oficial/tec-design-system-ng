import type { Meta, StoryObj } from '@storybook/react-vite';
import { BmbTextLink } from './BmbTextLin';

const meta = {
  title: 'Components/Buttons/Text link',
  component: BmbTextLink,
  args: { link: 'https://tec.mx', textLink: 'Visit Tec' },
  argTypes: {
    iconPosition: { control: 'radio', options: ['left', 'right'] },
    textLinkStyle: { control: 'radio', options: ['icon', 'underlined'] },
    target: {
      control: 'select',
      options: ['_blank', '_self', '_parent', '_top'],
    },
  },
} satisfies Meta<typeof BmbTextLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const LeftIcon: Story = {
  args: { iconPosition: 'left', icon: 'open_in_new' },
};
export const Underlined: Story = { args: { textLinkStyle: 'underlined' } };
export const Disabled: Story = { args: { disabled: true } };
export const WithChildren: Story = {
  args: { link: '/', textLink: 'Return to ', children: <strong>home</strong> },
};
