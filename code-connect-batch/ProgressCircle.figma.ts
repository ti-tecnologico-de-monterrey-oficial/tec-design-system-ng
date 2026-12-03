// url=https://www.figma.com/design/Q4t8qIM5fklC9I3Atc1BrZ/Bamboo-Design-System---Components?node-id=4694-85975
// source=ui-angular/src/lib/components/bmb-progress-cirlce/bmb-progress-circle.component.ts
// component=BmbProgressCircleComponent
import figma from 'figma'
import { escapeAttribute } from './escape-attribute'

const instance = figma.selectedInstance
const size = instance.getEnum('size', {
  default: 'default',
  small: 'small',
})
const percent = instance.getEnum('percent', {
  '0': 0,
  '25': 25,
  '50': 50,
  '75': 75,
  '100': 100,
})
const fillPathStatus = instance.getEnum('fillPathStatus', {
  gray: 'gray',
  success: 'success',
  error: 'error',
  warning: 'warning',
})
const emptyState = instance.getEnum('emptyState', {
  false: false,
  true: true,
})
const fullFillPathStatus = instance.getEnum('fullFillPathStatus', {
  false: false,
  true: true,
})
const track = instance.findInstance('BB_2_4', { traverseInstances: true })
const labels = instance.findInstance('BB_2_4_2', { traverseInstances: true })
const showRestBackground = track?.getPropertyValue('showRestBackground') === true
const showTitle = labels?.getPropertyValue('showTitle') === true
const showValueLabel = labels?.getPropertyValue('showValueLabel') === true
const showOperationState = labels?.getPropertyValue('showOperationState') === true
const componentTitle = labels?.getPropertyValue('componentTitle')
const valueLabel = labels?.getPropertyValue('valueLabel')

export default {
  example: figma.code`<bmb-progress-circle
  [percent]="${percent ?? 0}"
  fillPathStatus="${fillPathStatus ?? 'gray'}"
  size="${size ?? 'default'}"
  [emptyState]="${emptyState ?? false}"
  [fullFillPathStatus]="${fullFillPathStatus ?? false}"
  [showRestBackground]="${showRestBackground}"
  [showTitle]="${showTitle}"
  componentTitle="${escapeAttribute(typeof componentTitle === 'string' ? componentTitle : '')}"
  [showValueLabel]="${showValueLabel}"
  valueLabel="${escapeAttribute(typeof valueLabel === 'string' ? valueLabel : '')}"
  [showOperationState]="${showOperationState}"
/>`,
  imports: [
    "import { BmbProgressCircleComponent } from '@ti-tecnologico-de-monterrey-oficial/ds-ng'",
  ],
  id: 'bmb-progress-circle',
  metadata: { nestable: true },
}
