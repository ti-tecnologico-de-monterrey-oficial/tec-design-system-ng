import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { BmbButton } from '../bmb-button';
import { BmbOverlay } from './index';

const meta = {
  title: 'Components/Containers/Overlay',
  component: BmbOverlay,
  argTypes: {
    active: {
      control: 'boolean',
      description: 'Show or hide overlay',
    },
  },
  args: { active: false },
} satisfies Meta<typeof BmbOverlay>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: function Render(args) {
    const [, updateArgs] = useArgs();

    return (
      <>
        <BmbButton
          type="button"
          icon="home"
          onClick={() => updateArgs({ active: true })}
        >
          Open Overlay
        </BmbButton>
        <BmbOverlay
          {...args}
          onClick={(uid) => {
            args.onClick?.(uid);
            updateArgs({ active: false });
          }}
        />
      </>
    );
  },
};
