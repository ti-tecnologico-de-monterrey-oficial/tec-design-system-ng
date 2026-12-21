import { Meta, StoryObj } from '@storybook/angular';
import { BmbButtonIconComponent } from './bmb-button-icon.component';
import { fn } from 'storybook/test';
import { action } from 'storybook/actions';
import {
  getBasicExampleBlock,
  getGeneralComponentDescription,
  getGeneralDescription,
  getOnEvent,
  getSpecialSpecifications,
  IBmbOnEvent,
  RELEVANT_TITLE,
} from '@docs/utils/utils';
import {
  DBmbGenericParamDesc,
  DBmbIconParamDesc,
  getAppearanceParam,
  getDefaultValueControl,
  getOnClickParam,
} from '@docs/utils/parameterDescriptions';

const onEvent: IBmbOnEvent = getOnEvent('', 'onButtonClick');

export default {
  title: 'Components/Buttons/Button icon',
  component: BmbButtonIconComponent,
  parameters: {
    actions: { argTypesRegex: '^on.*' },
    docs: {
      description: {
        component: `
${getGeneralDescription(
  `${getGeneralComponentDescription({ name: 'button-icon' })} to add compact buttons using icons without text.`,
  {
    generalDocLink:
      'https://bamboo.tec.mx/latest/componentes/button-icon/descripcion-general-6GKyDzWU',
  },
)}
${getSpecialSpecifications(`Recommended for representing quick and intuitive actions within limited spaces, such as toolbars, headers, cards.`)}
<br/>
${getBasicExampleBlock('BmbButtonIconComponent', '', onEvent.handleExample)}
        `,
      },
    },
  },
  argTypes: {
    appearanceContrast: getAppearanceParam(
      'button icon',
      ['default', 'primary', 'alternative', 'solid'],
      'default',
    ),
    idElement: DBmbGenericParamDesc.uniqueId,
    icon: DBmbIconParamDesc.icon,
    showContainer: {
      control: { type: 'boolean' },
      description: 'Sets the flag to show the container when true.',
      table: {
        category: 'Properties',
        defaultValue: getDefaultValueControl(true),
        type: { summary: 'boolean (optional)' },
      },
    },
    isOutline: {
      control: { type: 'boolean' },
      description: `
Sets the appearance of the outline when true.

${RELEVANT_TITLE.note} \`showContainer\` must also be true.
      `,
      table: {
        category: 'Properties',
        defaultValue: getDefaultValueControl(true),
        type: { summary: 'boolean (optional)' },
      },
    },
    disabled: DBmbGenericParamDesc.disabled,
    active: {
      control: {
        type: 'boolean',
      },
      description:
        'Sets the active state of the button icon, this input is a model so you can detect a change in the state in the same place.',
      table: {
        category: 'Properties',
        type: { summary: 'boolean' },
        defaultValue: getDefaultValueControl(false),
      },
    },
    onButtonClick: getOnClickParam(onEvent),
    alt: DBmbIconParamDesc.alt,
    testId: DBmbGenericParamDesc.testId,
  },
  args: {
    idElement: '',
    icon: 'send',
    showContainer: true,
    disabled: false,
    active: false,
    onButtonClick: action('on-click'),
    alt: 'Button icon',
    testId: 'button-icon',
  },
} as Meta<typeof BmbButtonIconComponent>;

type Story = StoryObj<BmbButtonIconComponent>;

export const Default: Story = {
  name: 'Container on, default variant example',
};

export const outlineExample = {
  name: 'Container on, outline variant example',
  args: {
    icon: 'thumb_down',
    isOutline: true,
    alt: 'Outline button icon',
  },
};

export const NoContainerExample = {
  name: 'No container variant example',
  args: {
    icon: 'help',
    showContainer: false,
    alt: 'No container button icon',
  },
};

export const FilledForm: Story = {
  parameters: {
    skipDecorator: true,
  },
  decorators: [],
  play: async ({ canvas, userEvent }) => {
    // Starts querying from the component's root element
    await userEvent.hover(canvas.getAllByRole('button')[3]);
    await userEvent.click(canvas.getAllByRole('button')[3]);
  },
};
