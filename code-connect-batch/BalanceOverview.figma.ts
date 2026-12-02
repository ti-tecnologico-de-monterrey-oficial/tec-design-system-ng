// url=https://www.figma.com/design/Q4t8qIM5fklC9I3Atc1BrZ/Bamboo-Design-System---Components?node-id=12694-57309
// source=ui-angular/src/lib/components/bmb-balance-overview/bmb-balance-overview.component.ts
// component=BmbBalanceOverviewComponent
import figma from 'figma'
import { escapeAttribute } from './escape-attribute'
import { getIcon } from './icon-image'

const instance = figma.selectedInstance
const circle = instance.findInstance('Progress circle', { traverseInstances: true })
const circleLabels = circle?.findInstance('BB_2_4_2', { traverseInstances: true })
const primary = instance.findInstance('Primary', { traverseInstances: true })
const secondary = instance.findInstance('Secondary', { traverseInstances: true })

const percent = Number(circle?.getPropertyValue('percent'))
const fillPathStatus = instance.getEnum('progressCircleFillPathStatus', {
  gray: 'gray',
  error: 'error',
  success: 'success',
})
const emptyState = instance.getEnum('emptyState', { false: false, true: true })
const fullFillPathStatus = circle?.getPropertyValue('fullFillPathStatus')
const title = circleLabels?.getPropertyValue('componentTitle')
const showTitle = circleLabels?.getPropertyValue('showTitle')
const showValueLabel = circleLabels?.getPropertyValue('showValueLabel')
const showOperationState = circleLabels?.getPropertyValue('showOperationState')

const text = (value: unknown) => escapeAttribute(typeof value === 'string' ? value : '')
const titleLines = typeof title === 'string' ? title.split(/\r?\n/) : []
const titleBinding = escapeAttribute(JSON.stringify(titleLines))

export default {
  example: figma.code`<bmb-balance-overview
  [progressCirclePercent]="${Number.isFinite(percent) ? percent : 0}"
  progressCircleValue="${text(circleLabels?.getPropertyValue('valueLabel'))}"
  [showProgressCircleValue]="${showValueLabel !== false}"
  [progressCircleTitle]="${titleBinding}"
  [showProgressCircleTitle]="${showTitle !== false}"
  labelPrimary="${text(primary?.getPropertyValue('Title'))}"
  valuePrimary="${text(primary?.getPropertyValue('Value'))}"
  labelSecondary="${text(secondary?.getPropertyValue('Title'))}"
  valueSecondary="${text(secondary?.getPropertyValue('Value'))}"
  icon="${getIcon('')}"
  progressCircleFillPathStatus="${fillPathStatus ?? 'gray'}"
  [progressCircleFullFillPathStatus]="${fullFillPathStatus === true || fullFillPathStatus === 'true'}"
  [showProgressCircleOperationState]="${showOperationState === true}"
  [emptyState]="${emptyState ?? false}"
/>`,
  imports: [
    "import { BmbBalanceOverviewComponent } from '@ti-tecnologico-de-monterrey-oficial/ds-ng'",
  ],
  id: 'bmb-balance-overview',
  metadata: { nestable: true },
}
