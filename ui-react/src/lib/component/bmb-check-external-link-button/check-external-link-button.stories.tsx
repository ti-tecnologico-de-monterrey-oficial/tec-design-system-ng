import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { BmbCheckExternalLinkButton } from './index';

const meta = {
  title: 'Internals/Check link (external, internal) or button',
  component: BmbCheckExternalLinkButton,
  argTypes: {
    idElement: { control: 'text' },
    link: { control: 'text' },
    target: {
      control: 'select',
      options: ['_blank', '_self', '_parent', '_top'],
    },
    disabled: { control: 'boolean' },
  },
  args: { idElement: 'test_id', disabled: false, buttonClick: fn() },
} satisfies Meta<typeof BmbCheckExternalLinkButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <BmbCheckExternalLinkButton {...args}>
      <img
        src="/assets/icons/material-rounded/face-fill.svg"
        width="24"
        height="24"
        alt=""
      />
    </BmbCheckExternalLinkButton>
  ),
};

export const E1: Story = {
  args: { link: 'https://www.youtube.com/', target: '_blank' },
  render: (args) => (
    <BmbCheckExternalLinkButton {...args}>
      <img
        src="https://picsum.photos/id/64/200/300"
        width="30"
        alt="Alt image description"
      />
    </BmbCheckExternalLinkButton>
  ),
};
