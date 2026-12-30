import { NgComponentOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  DOCUMENT,
  inject,
  signal,
  type TemplateRef,
  viewChild,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import {
  BmbBadgeComponent,
  BmbButtonDirective,
  BmbCardComponent,
  BmbCardContentComponent,
  BmbCheckboxComponent,
  BmbDividerComponent,
  BmbHomeCardComponent,
  BmbItemDefaultComponent,
  BmbLayoutDirective,
  BmbLayoutItemDirective,
  BmbInputComponent,
  BmbSimpleTextComponent,
  BmbTextLinkComponent,
  BmbTitleContentComponent,
  BmbToastComponent,
  BmbTablesComponent,
  BmbTagComponent,
  BmbVerticalLayoutDirective,
  BmbVerticalLayoutItemDirective,
  type BmbToastAppearance,
  type ILayoutFlowResponsive,
  type TableColum,
  type TableConfig,
} from 'ui-angular';
import { CodeExport } from '../../code-export';
import {
  findGalleryItem,
  GALLERY_SECTIONS,
  type GalleryExample,
} from '../../gallery-catalog';
import {
  MATERIAL_SAMPLES,
  ENROLLMENT_SAMPLES,
  formatAmount,
  parseAmount,
} from '../../table-alignment';
import alignmentSource from '../../table-alignment.ts?source' with { loader: 'text' };
import pageSource from './gallery-item.ts?source' with { loader: 'text' };
import pageTemplate from './gallery-item.html?source' with { loader: 'text' };

const FEEDBACK_DURATION_MS = 3000;
const MOBILE_QUERY = '(max-width: 1000px)';

interface CodeFeedback {
  exampleId: string;
  appearance: BmbToastAppearance;
  message: string;
}

@Component({
  selector: 'app-gallery-item',
  imports: [
    NgComponentOutlet,
    BmbBadgeComponent,
    BmbButtonDirective,
    BmbCardComponent,
    BmbCardContentComponent,
    BmbCheckboxComponent,
    BmbDividerComponent,
    BmbHomeCardComponent,
    BmbItemDefaultComponent,
    BmbLayoutDirective,
    BmbLayoutItemDirective,
    BmbInputComponent,
    BmbSimpleTextComponent,
    BmbTextLinkComponent,
    BmbTitleContentComponent,
    BmbToastComponent,
    BmbTablesComponent,
    BmbTagComponent,
    BmbVerticalLayoutDirective,
    BmbVerticalLayoutItemDirective,
  ],
  templateUrl: './gallery-item.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryItemPage {
  private readonly codeExport = inject(CodeExport);
  private readonly document = inject(DOCUMENT);
  private feedbackTimer?: ReturnType<typeof setTimeout>;

  private readonly params = toSignal(
    inject(ActivatedRoute).paramMap.pipe(
      map((params) => ({
        section: params.get('section') ?? '',
        slug: params.get('slug') ?? '',
      })),
    ),
    { initialValue: { section: '', slug: '' } },
  );

  readonly item = computed(() => {
    const { section, slug } = this.params();
    return findGalleryItem(section, slug);
  });

  readonly sectionTitle = computed(
    () =>
      GALLERY_SECTIONS.find((section) => section.id === this.item()?.section)
        ?.title ?? '',
  );

  readonly feedback = signal<CodeFeedback | null>(null);
  readonly materials = signal(MATERIAL_SAMPLES.map((row) => ({ ...row })));
  readonly enrollments = ENROLLMENT_SAMPLES;
  readonly selectedMaterials = signal<string[]>([]);
  readonly amountControl = new FormControl(
    formatAmount(MATERIAL_SAMPLES[0].amount),
    {
      nonNullable: true,
      validators: [
        Validators.required,
        (control) =>
          parseAmount(control.value) === null ? { amount: true } : null,
      ],
    },
  );
  readonly amountError = signal(false);
  readonly formatAmount = formatAmount;
  readonly tableConfig: TableConfig = {
    isSelectable: false,
    isExpandible: false,
    isPaginable: false,
    showActions: false,
  };
  private readonly numericHeader =
    viewChild.required<TemplateRef<unknown>>('numericHeader');
  private readonly numericCell =
    viewChild.required<TemplateRef<unknown>>('numericCell');
  private readonly amountCell =
    viewChild.required<TemplateRef<unknown>>('amountCell');
  private readonly leftAmountCell =
    viewChild.required<TemplateRef<unknown>>('leftAmountCell');
  private readonly selectionHeader =
    viewChild.required<TemplateRef<unknown>>('selectionHeader');
  private readonly selectionCell =
    viewChild.required<TemplateRef<unknown>>('selectionCell');
  readonly materialColumns = computed<TableColum<TemplateRef<unknown>>[]>(
    () => [
      { def: 'material', dataKey: 'material', label: 'Material' },
      { def: 'folio', dataKey: 'folio', label: 'Folio' },
      { def: 'date', dataKey: 'date', label: 'Fecha' },
      {
        def: 'units',
        dataKey: 'units',
        label: 'Unidades',
        type: 'number',
        htmlLabel: this.numericHeader(),
        cellTemplate: this.numericCell(),
      },
      {
        def: 'amount',
        dataKey: 'amount',
        label: 'Importe',
        type: 'number',
        htmlLabel: this.numericHeader(),
        cellTemplate: this.amountCell(),
      },
      {
        def: 'selection',
        dataKey: 'selection',
        label: 'Selección',
        htmlLabel: this.selectionHeader(),
        cellTemplate: this.selectionCell(),
      },
    ],
  );
  readonly recommendedColumns = computed<TableColum<TemplateRef<unknown>>[]>(
    () => [
      { def: 'enrollment', dataKey: 'enrollment', label: 'Matrícula' },
      {
        def: 'amount',
        dataKey: 'amount',
        label: 'Importe (MXN)',
        htmlLabel: this.numericHeader(),
        cellTemplate: this.amountCell(),
      },
    ],
  );
  readonly incorrectColumns = computed<TableColum<TemplateRef<unknown>>[]>(
    () => [
      {
        def: 'enrollment',
        dataKey: 'enrollment',
        label: 'Matrícula',
        htmlLabel: this.numericHeader(),
        cellTemplate: this.numericCell(),
      },
      {
        def: 'amount',
        dataKey: 'amount',
        label: 'Importe (MXN)',
        cellTemplate: this.leftAmountCell(),
      },
    ],
  );

  applyAmount(): void {
    const amount = parseAmount(this.amountControl.value);
    if (amount === null) {
      this.amountControl.markAsTouched();
      this.amountError.set(true);
      return;
    }
    this.amountError.set(false);
    this.materials.update((rows) =>
      rows.map((row, index) => (index === 0 ? { ...row, amount } : row)),
    );
    this.showFeedback(
      'alineacion-contenido-tablas',
      'successful',
      'Importe actualizado.',
    );
  }

  resetAmount(): void {
    this.amountControl.reset(formatAmount(MATERIAL_SAMPLES[0].amount));
    this.amountError.set(false);
    this.materials.update((rows) =>
      rows.map((row, index) =>
        index === 0 ? { ...row, amount: MATERIAL_SAMPLES[0].amount } : row,
      ),
    );
    this.showFeedback(
      'alineacion-contenido-tablas',
      'successful',
      'Importe restablecido.',
    );
  }

  selectMaterial(folio: string, checked: boolean | undefined): void {
    this.selectedMaterials.update((selected) =>
      checked
        ? [...selected.filter((value) => value !== folio), folio]
        : selected.filter((value) => value !== folio),
    );
  }

  downloadPatternSource(): void {
    this.codeExport.download(
      'alineacion-contenido-tablas.txt',
      [
        `// table-alignment.ts\n${alignmentSource}`,
        `// gallery-item.ts\n${pageSource}`,
        `<!-- gallery-item.html -->\n${pageTemplate}`,
      ].join('\n\n'),
    );
    this.showFeedback(
      'alineacion-contenido-tablas',
      'successful',
      'Código fuente descargado.',
    );
  }
  readonly primaryOnRight: ILayoutFlowResponsive = {
    m: 'row',
    l: 'reverse',
    xl: 'reverse',
  };

  private readonly mobileQuery = window.matchMedia(MOBILE_QUERY);
  private readonly isMobile = signal(this.mobileQuery.matches);

  constructor() {
    const updateIsMobile = (event: MediaQueryListEvent) =>
      this.isMobile.set(event.matches);
    this.mobileQuery.addEventListener('change', updateIsMobile);
    inject(DestroyRef).onDestroy(() => {
      this.mobileQuery.removeEventListener('change', updateIsMobile);
      clearTimeout(this.feedbackTimer);
    });
  }

  previewUrl(example: GalleryExample): string {
    return new URL(`/vista-previa/${example.id}`, this.document.baseURI).href;
  }

  exampleHeight(example: GalleryExample): string {
    if (!example.height || (example.autoHeightOnMobile && this.isMobile())) {
      return 'auto';
    }
    return example.height;
  }

  async copyCode(example: GalleryExample): Promise<void> {
    const copied = await this.codeExport.copy(example.source);
    this.showFeedback(
      example.id,
      copied ? 'successful' : 'error',
      copied
        ? 'Código copiado al portapapeles.'
        : 'No se pudo copiar el código. Usa "Descargar código".',
    );
  }

  downloadCode(example: GalleryExample): void {
    this.codeExport.download(example.fileName, example.source);
    this.showFeedback(
      example.id,
      'successful',
      `Se descargó ${example.fileName}.`,
    );
  }

  private showFeedback(
    exampleId: string,
    appearance: BmbToastAppearance,
    message: string,
  ): void {
    clearTimeout(this.feedbackTimer);
    this.feedback.set({ exampleId, appearance, message });
    this.feedbackTimer = setTimeout(
      () => this.feedback.set(null),
      FEEDBACK_DURATION_MS,
    );
  }
}
