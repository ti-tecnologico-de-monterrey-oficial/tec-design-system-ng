import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { BmbBadgeComponent } from '../../../../ui-angular/src/lib/components/bmb-badge/bmb-badge.component';
import {
  BmbCardComponent,
  BmbCardContentComponent,
  BmbCardHeaderComponent,
} from '../../../../ui-angular/src/lib/components/bmb-card/bmb-card.component';
import { BmbImageComponent } from '../../../../ui-angular/src/lib/components/bmb-image/bmb-image.component';
import { BmbSimpleTextComponent } from '../../../../ui-angular/src/lib/components/bmb-simple-text/bmb-simple-text.component';
import { BmbTextLinkComponent } from '../../../../ui-angular/src/lib/components/bmb-text-link/bmb-text-link.component';
import { BmbTitleComponent } from '../../../../ui-angular/src/lib/components/bmb-title/bmb-title.component';
import { BmbVerticalLayoutDirective } from '../../../../ui-angular/src/lib/directives/bmb-layout/bmb-vertical-layout/bmb-vertical-layout.directive';
import { BmbVerticalLayoutItemDirective } from '../../../../ui-angular/src/lib/directives/bmb-layout/bmb-vertical-layout/bmb-vertical-layout-item.directive';
import { QA_CODE_BLOCKS } from './qa-design.code';

@Component({
  selector: 'bamboo-qa-design',
  standalone: true,
  imports: [
    BmbBadgeComponent,
    BmbCardComponent,
    BmbCardHeaderComponent,
    BmbCardContentComponent,
    BmbImageComponent,
    BmbSimpleTextComponent,
    BmbTextLinkComponent,
    BmbTitleComponent,
    BmbVerticalLayoutDirective,
    BmbVerticalLayoutItemDirective,
  ],
  templateUrl: './qa-design.component.html',
  styleUrl: './qa-design.component.scss',
  preserveWhitespaces: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QaDesignComponent {
  @Input() locale: 'es' | 'en' = 'es';
  readonly codeBlocks = QA_CODE_BLOCKS;

  absoluteHref(path: string): string {
    return new URL(path, window.location.origin).href;
  }
}
