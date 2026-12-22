import type { Meta, StoryObj } from '@storybook/react-vite';
import { BMB_SIZE_NAME_LIST } from '../../_shared/types';
import { BmbCard, BmbCardContent, BmbCardFooter, BmbCardHeader } from './index';

const description =
  'Los gatos son criaturas llenas de misterio. Su elegancia al moverse, sus ojos penetrantes y su habilidad para desaparecer en las sombras han inspirado leyendas y supersticiones. Pero más allá de su aura enigmática, los gatos también son compañeros leales y cariñosos.';

const meta = {
  title: 'Components/Containers/Generic card',
  tags: ['!autodocs'],
  component: BmbCard,
  subcomponents: { BmbCardHeader, BmbCardContent, BmbCardFooter },
  argTypes: {
    borderRadius: {
      control: 'select',
      options: ['xs', 's', 'm', 'l', 'xl', 'none', 'auto'],
    },
    margin: { control: 'select', options: BMB_SIZE_NAME_LIST },
    type: {
      control: 'select',
      options: [
        'primary',
        'secondary',
        'succes',
        'info',
        'warning',
        'error',
        'normal',
        'transparent',
      ],
    },
    boxShadowStyle: {
      control: 'select',
      options: [
        'none',
        'box-shadow-1',
        'box-shadow-2',
        'box-shadow-3',
        'box-shadow-4',
        'box-shadow-5',
        'box-shadow-6',
      ],
    },
    borderColor: {
      control: 'select',
      options: [
        'default',
        'contrasts-100',
        'contrasts-75',
        'contrasts-50',
        'contrasts-25',
        'contrasts-20',
        'contrasts-15',
        'contrasts-5',
      ],
    },
  },
  args: {
    borderRadius: 'm',
    margin: 'm',
    type: 'normal',
    boxShadowStyle: 'none',
    borderColor: 'default',
  },
} satisfies Meta<typeof BmbCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <BmbCard {...args}>
      <BmbCardHeader padding="s">Header</BmbCardHeader>
      <BmbCardContent padding="none">
        <figure style={{ margin: 0 }}>
          <img
            style={{ width: '100%' }}
            alt="gatito"
            src="https://img.freepik.com/fotos-premium/dia-internacional-gato-8-agosto-gatos-lindos-gatito-pequeno-hermosos-pequenos-animales-compania-verdadero-amigo-bonitos-divertidos-tiernos-esponjosos-juguetones-shorties-ia-generativa_887181-4265.jpg?w=2000"
          />
        </figure>
        <p style={{ padding: '1rem' }}>{description}</p>
      </BmbCardContent>
      <BmbCardFooter padding="xl">Footer</BmbCardFooter>
    </BmbCard>
  ),
};

export const BackgroundContent: Story = {
  render: (args) => (
    <BmbCard {...args}>
      <BmbCardHeader padding="s">
        <h3>Header</h3>
      </BmbCardHeader>
      <BmbCardContent colorBackground="contrasts-5">
        <p>{description}</p>
      </BmbCardContent>
      <BmbCardFooter padding="xl">
        <h3>Footer</h3>
      </BmbCardFooter>
    </BmbCard>
  ),
};

export const HeaderAndFooterBackground: Story = {
  render: (args) => (
    <BmbCard {...args}>
      <BmbCardHeader colorBackground="contrasts-50">
        <h3>Header</h3>
      </BmbCardHeader>
      <BmbCardContent>
        <p>{description}</p>
      </BmbCardContent>
      <BmbCardFooter colorBackground="contrasts-50">
        <h3>Footer</h3>
      </BmbCardFooter>
    </BmbCard>
  ),
};

export const BoxShadowAndBorderColor: Story = {
  args: { boxShadowStyle: 'box-shadow-4', borderColor: 'contrasts-100' },
  render: (args) => (
    <BmbCard {...args}>
      <BmbCardHeader>
        <h3>Header</h3>
      </BmbCardHeader>
      <BmbCardContent>
        <p>{description}</p>
      </BmbCardContent>
      <BmbCardFooter>
        <h3>Footer</h3>
      </BmbCardFooter>
    </BmbCard>
  ),
};
