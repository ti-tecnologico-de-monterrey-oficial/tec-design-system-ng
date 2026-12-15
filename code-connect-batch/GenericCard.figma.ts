// url=https://www.figma.com/design/Q4t8qIM5fklC9I3Atc1BrZ/Bamboo-Design-System---Components?node-id=99-28392
// source=ui-angular/src/lib/components/bmb-card/bmb-card.component.ts
// component=BmbCardComponent
import figma from 'figma'

const instance = figma.selectedInstance
const type = instance.getEnum('type', {
  normal: 'normal',
  secondary: 'secondary',
  transparent: 'transparent',
})
const borderRadius = instance.getEnum('borderRadius', {
  none: 'none',
  xs: 'xs',
  s: 's',
  m: 'm',
  l: 'l',
  xl: 'xl',
  xxl: 'xxl',
})
const boxShadowStyle = instance.getEnum('boxShadowStyle', {
  none: 'none',
  'box-shadow-4': 'box-shadow-4',
})
const borderColor = instance.getEnum('borderColor', {
  default: 'default',
  'contrast-50': 'contrasts-50',
  'contrast-100': 'contrasts-100',
})
const showHeader = instance.getBoolean('showCardHeader')
const showFooter = instance.getBoolean('showCardFooter')

export default {
  example: figma.code`<bmb-card
  borderRadius="${borderRadius ?? 'm'}"
  margin="m"
  ${type ? figma.code`type="${type}"` : figma.code``}
  ${boxShadowStyle ? figma.code`boxShadowStyle="${boxShadowStyle}"` : figma.code``}
  borderColor="${borderColor ?? 'default'}"
>
  ${showHeader ? figma.code`<bmb-card-header>Card title</bmb-card-header>` : figma.code``}
  <bmb-card-content>Card content</bmb-card-content>
  ${showFooter ? figma.code`<bmb-card-footer>Card footer</bmb-card-footer>` : figma.code``}
</bmb-card>`,
  imports: [
    "import { BmbCardComponent, BmbCardContentComponent } from '@ti-tecnologico-de-monterrey-oficial/ds-ng'",
    ...(showHeader ? ["import { BmbCardHeaderComponent } from '@ti-tecnologico-de-monterrey-oficial/ds-ng'"] : []),
    ...(showFooter ? ["import { BmbCardFooterComponent } from '@ti-tecnologico-de-monterrey-oficial/ds-ng'"] : []),
  ],
  id: 'bmb-generic-card',
}
