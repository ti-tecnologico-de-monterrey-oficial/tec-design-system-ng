import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BmbPdfLibraryComponent } from 'ui-angular';

@Component({
  selector: 'app-document-preview',
  imports: [BmbPdfLibraryComponent],
  template: '<bmb-pdf-library class="pdf-responsive" />',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DocumentPreview {}
