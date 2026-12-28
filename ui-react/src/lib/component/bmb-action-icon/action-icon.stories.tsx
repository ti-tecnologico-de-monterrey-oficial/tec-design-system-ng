import type { Meta, StoryObj } from '@storybook/react-vite';
import { BmbActionIcon } from './action-icon';

export default {
  title: 'Components/Action Icon',
  component: BmbActionIcon,
  args: { icon: 'favorite', iconSize: 24 },
} satisfies Meta<typeof BmbActionIcon>;

type Story = StoryObj<typeof BmbActionIcon>;
export const Default: Story = {};
export const Toggle: Story = {
  args: { icon: 'visibility', toggleIconActive: 'visibility_off' },
};
export const Disabled: Story = { args: { disabled: true } };
export const Notification: Story = {
  args: { icon: 'notifications', dotNotification: 3 },
};
export const ExternalLink: Story = {
  args: {
    icon: 'open_in_new',
    link: 'https://tec.mx',
    tooltipText: 'Visit Tec',
  },
};
export const InternalLink: Story = { args: { icon: 'home', link: '/' } };
export const Custom: Story = {
  args: { icon: 'bmb_android', tooltipText: 'Android' },
};
export const Template: Story = {
  args: {
    icon: 'circle',
    isSVGTemplate: true,
    children: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
      </svg>
    ),
  },
};
