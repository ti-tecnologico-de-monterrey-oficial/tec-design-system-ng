import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
  signal,
  type TemplateRef,
  viewChild,
} from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import {
  BmbBadgeComponent,
  BmbButtonDirective,
  BmbCardComponent,
  BmbCardContentComponent,
  BmbDropdownMenuComponent,
  BmbInputComponent,
  BmbLayoutDirective,
  BmbLayoutItemDirective,
  BmbSimpleTextComponent,
  BmbTablesComponent,
  BmbTagComponent,
  BmbTextLinkComponent,
  BmbToastComponent,
  BmbTooltipComponent,
  BmbVerticalLayoutDirective,
  BmbVerticalLayoutItemDirective,
  type BmbToastAppearance,
  type IDropdownItem,
  type TableColum,
  type TableConfig,
} from 'ui-angular';
import { CodeExport } from '../../code-export';
import { findGalleryItem } from '../../gallery-catalog';
import { DOCUMENT_SAMPLES } from '../../table-alignment';
import pageSource from './gallery-table-actions.ts?source' with { loader: 'text' };
import pageTemplate from './gallery-table-actions.html?source' with { loader: 'text' };

const FEEDBACK_DURATION_MS = 3000;

interface Feedback {
  appearance: BmbToastAppearance;
  message: string;
}

@Component({
  selector: 'app-gallery-table-actions',
  imports: [
    BmbBadgeComponent,
    BmbButtonDirective,
    BmbCardComponent,
    BmbCardContentComponent,
    BmbDropdownMenuComponent,
    BmbInputComponent,
    BmbLayoutDirective,
    BmbLayoutItemDirective,
    BmbSimpleTextComponent,
    BmbTablesComponent,
    BmbTagComponent,
    BmbTextLinkComponent,
    BmbToastComponent,
    BmbTooltipComponent,
    BmbVerticalLayoutDirective,
    BmbVerticalLayoutItemDirective,
  ],
  templateUrl: './gallery-table-actions.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryTableActionsPage {
  private readonly codeExport = inject(CodeExport);
  private feedbackTimer?: ReturnType<typeof setTimeout>;

  readonly item = computed(() =>
    findGalleryItem('patrones', 'acciones-secundarias-tablas'),
  );
  readonly feedback = signal<Feedback | null>(null);
  readonly documents = signal(DOCUMENT_SAMPLES.map((row) => ({ ...row })));
  readonly selectedDocument = signal(0);
  readonly documentControl = new FormControl(DOCUMENT_SAMPLES[0].name, {
    nonNullable: true,
    validators: [Validators.required, Validators.pattern(/\S/)],
  });
  readonly documentError = signal(false);
  readonly groupedActions: IDropdownItem[] = [
    { icon: 'visibility', text: 'Ver detalle' },
    { icon: 'content_copy', text: 'Duplicar' },
    { icon: 'download', text: 'Descargar' },
  ].map((item) => ({
    ...item,
    action: () =>
      this.showFeedback(
        `${item.text}: ${this.documents()[this.selectedDocument()].name}.`,
      ),
  }));
  readonly tableConfig: TableConfig = {
    isSelectable: false,
    isExpandible: false,
    isPaginable: false,
    showActions: false,
  };
  private readonly actionsHeader =
    viewChild.required<TemplateRef<unknown>>('actionsHeader');
  private readonly actionsCell =
    viewChild.required<TemplateRef<unknown>>('actionsCell');
  readonly documentColumns = computed<TableColum<TemplateRef<unknown>>[]>(
    () => [
      { def: 'name', dataKey: 'name', label: 'Documento' },
      { def: 'folio', dataKey: 'folio', label: 'Folio' },
      { def: 'date', dataKey: 'date', label: 'Fecha' },
      {
        def: 'rowActions',
        dataKey: 'rowActions',
        label: 'Acciones',
        htmlLabel: this.actionsHeader(),
        cellTemplate: this.actionsCell(),
      },
    ],
  );

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.feedbackTimer));
  }

  editDocument(index: number): void {
    const document = this.documents()[index];
    this.selectedDocument.set(index);
    this.documentControl.setValue(document.name);
    this.documentError.set(false);
    this.showFeedback(`Editando ${document.name}.`);
  }

  downloadDocument(index: number): void {
    this.showFeedback(`Descarga solicitada: ${this.documents()[index].name}.`);
  }

  applyDocumentName(): void {
    const name = this.documentControl.value.trim();
    if (!name) {
      this.documentControl.markAsTouched();
      this.documentError.set(true);
      return;
    }
    this.documentError.set(false);
    this.documents.update((rows) =>
      rows.map((row, index) =>
        index === this.selectedDocument() ? { ...row, name } : row,
      ),
    );
    this.showFeedback('Nombre actualizado.');
  }

  resetDocumentName(): void {
    this.documents.set(DOCUMENT_SAMPLES.map((row) => ({ ...row })));
    this.selectedDocument.set(0);
    this.documentControl.reset(DOCUMENT_SAMPLES[0].name);
    this.documentError.set(false);
    this.showFeedback('Nombre restablecido.');
  }

  downloadPatternSource(): void {
    this.codeExport.download(
      'acciones-secundarias-tablas.txt',
      [
        `// gallery-table-actions.ts\n${pageSource}`,
        `<!-- gallery-table-actions.html -->\n${pageTemplate}`,
      ].join('\n\n'),
    );
    this.showFeedback('Código fuente descargado.');
  }

  private showFeedback(message: string): void {
    clearTimeout(this.feedbackTimer);
    this.feedback.set({ appearance: 'successful', message });
    this.feedbackTimer = setTimeout(
      () => this.feedback.set(null),
      FEEDBACK_DURATION_MS,
    );
  }
}
