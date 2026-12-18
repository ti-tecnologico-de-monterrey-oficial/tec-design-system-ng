import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { BmbBookmark } from './index';

const meta = {
  title: 'Components/Buttons/Bookmark',
  component: BmbBookmark,
  parameters: {
    docs: {
      description: {
        component: 'Marks relevant or favorite content for easier access later.',
      },
    },
  },
  argTypes: {
    isActive: {
      control: 'boolean',
      description: 'Sets the active state of the bookmark.',
      table: { defaultValue: { summary: 'false' } },
    },
    onIsActiveChange: {
      control: false,
      description: 'Emits the updated active state when the bookmark is pressed.',
    },
  },
  args: { isActive: false },
  render: function Render(args) {
    const [, updateArgs] = useArgs();
    return <BmbBookmark {...args} onIsActiveChange={(isActive) => updateArgs({ isActive })} />;
  },
} satisfies Meta<typeof BmbBookmark>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const StatusActive: Story = { args: { isActive: true } };
