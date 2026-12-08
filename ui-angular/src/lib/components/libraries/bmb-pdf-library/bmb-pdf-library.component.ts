import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
} from '@angular/core';
import { BmbButtonDirective } from '../../../directives/bmb-button/button.directive';
import { BmbButtonIconComponent } from '../../bmb-button-icon/bmb-button-icon.component';
import { BmbContainerComponent } from '../../bmb-container/bmb-container.component';
import { BmbDividerComponent } from '../../bmb-divider/bmb-divider.component';
import { BmbDropdownComponent } from '../../bmb-dropdown/bmb-dropdown.component';
import { BmbPaginatorComponent } from '../../bmb-paginator/bmb-paginator.component';

@Component({
  selector: 'bmb-pdf-library',
  imports: [
    BmbButtonDirective,
    BmbButtonIconComponent,
    BmbContainerComponent,
    BmbDividerComponent,
    BmbDropdownComponent,
    BmbPaginatorComponent,
  ],
  templateUrl: './bmb-pdf-library.component.html',
  styleUrl: './bmb-pdf-library.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class BmbPdfLibraryComponent {
  readonly previewImage = 'assets/doc/pdf-library/sample.png';
}
