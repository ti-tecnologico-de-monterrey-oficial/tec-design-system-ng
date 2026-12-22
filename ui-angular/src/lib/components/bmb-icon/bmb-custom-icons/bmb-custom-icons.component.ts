import { customIconPaths } from '../../../_shared/logic/components/custom-icons';
import { Component, input } from '@angular/core';
import { getUUID } from '../../../_shared/logic/utils';
import { BmbCustomIconListType } from '../../../_shared/types/components/icon';

@Component({
  selector: 'bmb-custom-icons',
  standalone: true,
  imports: [],
  templateUrl: './bmb-custom-icons.component.html',
})
export class BmbCustomIconsComponent {
  readonly paths: typeof customIconPaths = customIconPaths;
  icon = input.required<BmbCustomIconListType>();
  size = input<number | undefined>();
  testId = input<string>(getUUID());
}
