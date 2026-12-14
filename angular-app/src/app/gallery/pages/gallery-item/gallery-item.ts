import { NgComponentOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  DOCUMENT,
  inject,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import {
  BmbButtonDirective,
  BmbDividerComponent,
  BmbHomeCardComponent,
  BmbItemDefaultComponent,
  BmbLayoutDirective,
  BmbSimpleTextComponent,
  BmbTextLinkComponent,
  BmbTitleContentComponent,
  BmbToastComponent,
  BmbVerticalLayoutDirective,
  BmbVerticalLayoutItemDirective,
  type BmbToastAppearance,
  type ILayoutFlowResponsive,
} from 'ui-angular';
import { CodeExport } from '../../code-export';
import {
  findGalleryItem,
  GALLERY_SECTIONS,
  type GalleryExample,
} from '../../gallery-catalog';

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
    BmbButtonDirective,
    BmbDividerComponent,
    BmbHomeCardComponent,
    BmbItemDefaultComponent,
    BmbLayoutDirective,
    BmbSimpleTextComponent,
    BmbTextLinkComponent,
    BmbTitleContentComponent,
    BmbToastComponent,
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
