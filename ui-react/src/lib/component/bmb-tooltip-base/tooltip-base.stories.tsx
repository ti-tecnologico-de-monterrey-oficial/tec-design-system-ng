import type { Meta, StoryObj } from '@storybook/react-vite';
import { BmbTooltipBase } from './index';

const meta = {
  title: 'Internals/Tooltip base',
  component: BmbTooltipBase,
  argTypes: {
    componentTitle: { control: 'text' },
    text: { control: 'text' },
    manual: { control: 'boolean' },
    anchor: { control: false },
  },
  args: {
    componentTitle: 'Tooltip title',
    text: 'Additional information appears when the trigger receives focus or pointer interaction.',
    manual: false,
  },
} satisfies Meta<typeof BmbTooltipBase>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <BmbTooltipBase {...args}>
      <button type="button">Hover or focus to show the tooltip</button>
    </BmbTooltipBase>
  ),
};
