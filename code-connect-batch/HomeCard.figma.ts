// url=https://www.figma.com/design/Q4t8qIM5fklC9I3Atc1BrZ/Bamboo-Design-System---Components?node-id=474-95724
// source=ui-angular/src/lib/components/bmb-home-card/bmb-home-card.component.ts
// component=BmbHomeCardComponent
import figma from 'figma'
import { escapeAttribute } from './escape-attribute'

const instance = figma.selectedInstance
const header = instance.findInstance('Home card header', { traverseInstances: true })
const leftIcon = header?.findInstance('leftIcon', { traverseInstances: true })
const appearanceIcon = header?.findInstance('bgIconAppearance', { traverseInstances: true })
const boxIcon = appearanceIcon?.type === 'INSTANCE'
  ? appearanceIcon
  : header?.findInstance('Box Icon', { traverseInstances: true })
const icon = boxIcon?.type === 'INSTANCE' ? boxIcon.findInstance('Icon_base', { traverseInstances: true }) : undefined
const isExpanded = instance.getEnum('isExpanded', { true: true, false: false })
const isMobile = instance.getEnum('isMobile', { true: true, false: false })
const showSubtitle = header?.getPropertyValue('showSubtitle')
const showBreadcrumb = header?.getPropertyValue('showBreadcrumb')
const title = header?.getPropertyValue('title')
const subtitle = header?.getPropertyValue('subtitle')
const iconName = icon?.type === 'INSTANCE' ? icon.getPropertyValue('Icon') : undefined
const leftIconName = leftIcon?.type === 'INSTANCE' ? leftIcon.getPropertyValue('icon') : undefined
const boxColor = boxIcon?.type === 'INSTANCE' ? boxIcon.getPropertyValue('boxColor') : undefined

export default {
  example: figma.code`<script lang="ts">
export class ExampleComponent {
  handleOnClose(): void {
    console.info('onClose');
  }

  handleOnBack(): void {
    console.info('onBack');
  }

  handleOnExpandClick(): void {
    console.info('onExpandClick');
  }

  dataLocalNav: IBmbDataTopBar[] = ${showBreadcrumb ? figma.code`[{ text: 'Breadcrumb', link: '/' }]` : figma.code`[]`};
  actionHeaders: IBmbActionHeader[] = [];
}
</script>

<bmb-home-card
  componentTitle="${escapeAttribute(typeof title === 'string' ? title : 'Title')}"
  ${showSubtitle === true ? figma.code`subtitle="${escapeAttribute(typeof subtitle === 'string' ? subtitle : '')}"` : figma.code``}
  ${typeof leftIconName === 'string' ? figma.code`leftIcon="${escapeAttribute(leftIconName)}"` : figma.code``}
  ${typeof iconName === 'string' ? figma.code`icon="${escapeAttribute(iconName)}"` : figma.code``}
  ${typeof boxColor === 'string' ? figma.code`bgIconAppearance="${escapeAttribute(boxColor)}"` : figma.code``}
  [iconSize]="24"
  contentPadding="l"
  [showFullText]="${header?.getPropertyValue('showFullText') === true}"
  [showRightButton]="${header?.getPropertyValue('showRightButton') === true}"
  [isExpanded]="${isExpanded ?? false}"
  [isMobile]="${isMobile ?? false}"
  [dataLocalNav]="dataLocalNav"
  [actionHeaders]="actionHeaders"
  (onClose)="handleOnClose()"
  (onBack)="handleOnBack()"
  (onExpandClick)="handleOnExpandClick()"
>
  <!-- Card content -->
</bmb-home-card>`,
  imports: [
    "import type { IBmbActionHeader, IBmbDataTopBar } from '@ti-tecnologico-de-monterrey-oficial/ds-ng'",
    "import { BmbHomeCardComponent } from '@ti-tecnologico-de-monterrey-oficial/ds-ng'",
  ],
  id: 'bmb-home-card',
  metadata: { nestable: true },
}
