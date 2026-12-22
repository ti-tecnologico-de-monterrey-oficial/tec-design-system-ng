import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { BmbSkeleton } from '../bmb-skeleton';
import { BmbPullWedge } from './index';

const meta = {
  title: 'Components/Visual labels/Header pull wedge',
  component: BmbPullWedge,
  parameters: {
    docs: {
      description: {
        component: 'Enhances the experience of a collapsible menu or panel.',
      },
    },
  },
  argTypes: {
    initialHeight: {
      control: 'number',
      description: 'Sets the full height of the pull wedge for the content to be shown.',
      table: { defaultValue: { summary: '300' } },
    },
    minContentHeight: {
      control: 'number',
      description: 'Sets the initial height of the pull wedge. Minimum height: 50px.',
      table: { defaultValue: { summary: '100' } },
    },
    isOpen: {
      control: 'boolean',
      description: 'Opens or closes the pull wedge.',
      table: { defaultValue: { summary: 'false' } },
    },
    onIsOpenChange: { control: false },
    children: { control: false },
  },
  args: { initialHeight: 300, minContentHeight: 100 },
} satisfies Meta<typeof BmbPullWedge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: function Render(args) {
    const [, updateArgs] = useArgs();
    return (
      <BmbPullWedge {...args} onIsOpenChange={(isOpen) => updateArgs({ isOpen })}>
        <div style={{ width: '100%' }}><BmbSkeleton type="generic3" /></div>
        <div style={{ width: '100%' }}><BmbSkeleton type="generic1" /></div>
      </BmbPullWedge>
    );
  },
};
