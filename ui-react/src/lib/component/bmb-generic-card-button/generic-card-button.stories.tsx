import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { BmbGenericCardButton } from './index';

const meta = {
  title: 'Components/Buttons/Card button/Generic',
  tags: ['!autodocs'],
  component: BmbGenericCardButton,
  argTypes: {
    disabled: {
      control: 'boolean',
      description: 'Disables card interaction and applies the disabled state.',
    },
    appearance: {
      control: 'select',
      options: ['default', 'alternative'],
      description: 'Sets the visual appearance of the card button.',
    },
    cardClick: { control: false },
  },
  args: { disabled: false, appearance: 'default', cardClick: fn() },
} satisfies Meta<typeof BmbGenericCardButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div style={{ width: 328, maxWidth: '100%' }}>
      <BmbGenericCardButton {...args}>
        <h3>Resumen de Texto</h3>
        <p>
          Resumen de texto en diferentes idiomas con las consideraciones
          especificadas para más...
        </p>
      </BmbGenericCardButton>
    </div>
  ),
};
