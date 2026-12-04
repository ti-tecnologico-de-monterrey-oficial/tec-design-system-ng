// url=https://www.figma.com/design/Q4t8qIM5fklC9I3Atc1BrZ/Bamboo-Design-System---Components?node-id=108-32761
// source=ui-angular/src/lib/components/bmb-checkbox/bmb-checkbox.component.ts
// component=BmbCheckboxComponent
import figma from 'figma'
import { escapeAttribute } from './escape-attribute'

const instance = figma.selectedInstance
const booleanVariants = { false: false, true: true }
const checked = instance.getEnum('checked', booleanVariants) ?? false
const disabled = instance.getEnum('disabled', booleanVariants) ?? false
const indeterminate = instance.getEnum('indeterminate', booleanVariants) ?? false
const required = instance.getBoolean('required') ?? false
const labelPosition = instance.getEnum('labelPosition', { after: 'after', before: 'before' }) ?? 'after'
const showLabel = instance.getBoolean('showLabel') ?? true
const showHelperMessage = instance.getBoolean('showHelperMessage') ?? false
const label = escapeAttribute(instance.getString('label') ?? '')
const helperMessage = escapeAttribute(instance.getString('helperMessage') ?? '')
const errorMessage = escapeAttribute(instance.getString('errorMessage') ?? '')
const hasError = instance.getEnum('State', { Error: true }) === true
const errorControl = hasError ? `
  readonly checkboxControl = new FormControl(${checked}, () => ({ checkboxError: true }));

  constructor() {
    this.checkboxControl.markAsTouched();
  }
` : ''

export default {
  example: figma.code`<script lang="ts">
export class ExampleComponent {
${errorControl}
  handleChange(event: Parameters<BmbCheckboxComponent['change']['emit']>[0]): void {
    console.info('change', event);
  }
}
</script>

<bmb-checkbox
  (change)="handleChange($event)"
  [checked]="${checked}"
  [disabled]="${disabled}"
  [required]="${required}"
  [indeterminate]="${indeterminate}"
  ${showLabel ? `label="${label}" labelPosition="${labelPosition}"` : ''}
  ${showHelperMessage ? `helperMessage="${helperMessage}"` : ''}
  ${hasError ? `[control]="checkboxControl" errorMessage="${errorMessage}"` : ''}
/>`,
  imports: [
    "import { BmbCheckboxComponent } from '@ti-tecnologico-de-monterrey-oficial/ds-ng'",
    ...(hasError ? ["import { FormControl } from '@angular/forms'"] : []),
  ],
  id: 'bmb-checkbox',
  metadata: { nestable: true },
}
