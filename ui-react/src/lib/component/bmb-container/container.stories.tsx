import type { Meta, StoryObj } from '@storybook/react-vite';
import { BmbContainer, type IBmbAppearanceType } from './index';

const appearances: IBmbAppearanceType[] = [
  'primary-container',
  'primary-home',
  'primary-header',
  'secondary-container',
  'contrast-box-container',
  'button-container',
];

const meta = {
  title: 'Components/Containers/Global container',
  component: BmbContainer,
  argTypes: {
    appearance: { control: 'radio', options: appearances },
    isHidden: { control: 'boolean' },
    children: { control: false },
  },
  args: { appearance: 'primary-container' },
} satisfies Meta<typeof BmbContainer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: 'Default: primary container',
  args: { appearance: 'primary-container' },
};

export const PrimaryHome: Story = {
  name: 'Primary home',
  args: { appearance: 'primary-home' },
};

export const PrimaryHeader: Story = {
  name: 'Primary header',
  args: { appearance: 'primary-header' },
};

export const SecondaryContainer: Story = {
  name: 'Secondary container',
  args: { appearance: 'secondary-container' },
};

export const ContrastBoxContainer: Story = {
  name: 'Contrast box container',
  args: { appearance: 'contrast-box-container' },
};

export const ButtonContainer: Story = {
  name: 'Button container',
  args: { appearance: 'button-container' },
};
