import type { Meta, StoryObj } from '@storybook/react-vite';
import { BmbIcon } from './index';
import { BmbCustomIconList } from '../../_shared/types/components/icon';

export default {
  title: 'Components/Icon',
  component: BmbIcon,
  args: { icon: 'home', size: 32 },
} satisfies Meta<typeof BmbIcon>;
type Story = StoryObj<typeof BmbIcon>;
export const Material: Story = {};
export const Notification: Story = { args: { dotNotification: 5 } };
export const Custom: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 12 }}>
      {BmbCustomIconList.map((icon) => (
        <BmbIcon {...args} key={icon} icon={icon} />
      ))}
    </div>
  ),
};
export const Template: Story = {
  args: {
    icon: '',
    alt: 'Circle',
    isSVGTemplate: true,
    children: (
      <svg viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" fill="currentColor" />
      </svg>
    ),
  },
};
export const Image: Story = {
  args: {
    icon: '/assets/images/empty-state/broken-image.jpg',
    alt: 'Image unavailable',
  },
};
