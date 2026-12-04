// url=https://www.figma.com/design/Q4t8qIM5fklC9I3Atc1BrZ/Bamboo-Design-System---Components?node-id=153-47345
// source=ui-angular/src/lib/components/bmb-tags/bmb-tags.component.ts
// component=BmbTagComponent
import figma from 'figma'

import { escapeAttribute } from './escape-attribute'

const instance = figma.selectedInstance
const text = instance.getString('Text')
const appearance = instance.getEnum('appearance', {
  Default: 'normal',
  normal: 'normal',
  'creative-use-indigo': 'creative-use-indigo',
  'creative-use-violet': 'creative-use-violet',
  'creative-use-emerald': 'creative-use-emerald',
  'creative-use-licorice': 'creative-use-licorice',
  'creative-use-dark-teal': 'creative-use-dark-teal',
  'creative-use-peach': 'creative-use-peach',
  'creative-use-sepia': 'creative-use-sepia',
  'creative-use-soft-red': 'creative-use-soft-red',
  'creative-use-wattle': 'creative-use-wattle',
  'creative-use-ship-cove': 'creative-use-ship-cove',
  'creative-use-plantation': 'creative-use-plantation',
  'creative-use-rum': 'creative-use-rum',
  'creative-use-ripe-lemon': 'creative-use-ripe-lemon',
  'creative-use-hibiscus': 'creative-use-hibiscus',
  'mitec-blue': 'mitec-blue',
  'mitec-red': 'mitec-red',
  'mitec-green': 'mitec-green',
  'mitec-orange': 'mitec-orange',
  'mitec-purple': 'mitec-purple',
})
const dismissible = instance.getEnum('dismissible', { false: false, true: true })
const state = instance.getEnum('State', {
  Enabled: 'enabled',
  Hovered: 'hovered',
  Focused: 'focused',
  Selected: 'selected',
  Disabled: 'disabled',
})

export default {
  example: figma.code`<script lang="ts">
export class ExampleComponent {
  handleClosedTag(event: Parameters<BmbTagComponent['closedTag']['emit']>[0]): void {
    console.info('closedTag', event);
  }

  handleClickedTag(event: Parameters<BmbTagComponent['clickedTag']['emit']>[0]): void {
    console.info('clickedTag', event);
  }
}
</script>

<bmb-tag
  (closedTag)="handleClosedTag($event)"
  (clickedTag)="handleClickedTag($event)"
  appearance="${escapeAttribute(String(appearance ?? "normal"))}"
  text="${escapeAttribute(String(text ?? "Tag text"))}"
  [grouped]="false"
  [dismissible]="${dismissible ?? false}"
  [isActive]="${state === 'selected'}"
  [isDisabled]="${state === 'disabled'}"
  [enableClick]="false"
/>`,
  imports: [
    "import { BmbTagComponent } from '@ti-tecnologico-de-monterrey-oficial/ds-ng'",
  ],
  id: 'bmb-tag',
  metadata: { nestable: true },
}
