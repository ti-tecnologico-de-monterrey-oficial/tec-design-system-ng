import type { Meta, StoryObj } from '@storybook/angular';
import { BmbPdfLibraryComponent } from './bmb-pdf-library.component';

const meta = {
  title: 'Libraries/PDF Library',
  component: BmbPdfLibraryComponent,
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
} satisfies Meta<BmbPdfLibraryComponent>;

export default meta;

export const Template: StoryObj<typeof meta> = {};

export const Responsive: StoryObj<typeof meta> = {
  globals: { viewport: { value: 'small', isRotated: false } },
  render: () => ({
    template: '<bmb-pdf-library class="pdf-responsive" />',
  }),
};
