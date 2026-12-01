import {
  AfterViewInit,
  Component,
  computed,
  ElementRef,
  OnDestroy,
  inject,
  signal,
  viewChild,
  ViewEncapsulation,
} from '@angular/core';
import {
  getDocument,
  GlobalWorkerOptions,
  type PDFDocumentLoadingTask,
  type PDFDocumentProxy,
  type PDFPageProxy,
  type RenderTask,
  AnnotationMode,
} from 'pdfjs-dist';
import { createDemoPdf } from './sample-pdf';
import { PdfTools } from './pdf-tools';
import {
  BmbButtonDirective,
  BmbButtonIconComponent,
  BmbContainerComponent,
  BmbDropdownComponent,
  BmbLoaderComponent,
  BmbPaginatorComponent,
  BmbTitleContentComponent,
  BmbToastComponent,
  BmbInputComponent,
  BmbCheckboxComponent,
} from 'ui-angular';

type ToolbarVariant = 'basic' | 'standard' | 'full' | 'compact';
type PreviewStyleKey =
  | 'shadow'
  | 'radius'
  | 'padding'
  | 'background'
  | 'border'
  | 'width';
type PreviewStyles = Record<PreviewStyleKey, string>;
type PrintStorage = PDFDocumentProxy['annotationStorage']['print'] | undefined;
type PdfOutline = Awaited<ReturnType<PDFDocumentProxy['getOutline']>>;

interface PreviewStyleControl {
  key: PreviewStyleKey;
  label: string;
  options: string[];
}

interface DocumentPanelItem {
  label: string;
  detail?: string;
  dest?: string | unknown[];
  content?: Uint8Array;
  id?: string;
  visible?: boolean;
  page?: number;
  image?: string;
}

interface DragPosition {
  x: number;
  y: number;
  left: number;
  top: number;
}

const PDF_SETTINGS = {
  defaultZoom: 125,
  minZoom: 10,
  maxZoom: 1000,
  pdfDpi: 72,
  cssDpi: 96,
  printDpi: 150,
  maxPixelRatio: 2,
  thumbnailsPerBatch: 8,
  thumbnailWidth: 120,
  downloadReleaseDelay: 1000,
} as const;

const FIT_SCALES: Record<string, string> = {
  'Fit width': 'page-width',
  'Fit page': 'page-fit',
  'Actual size': 'page-actual',
};
// Numeric values belong to PDF.js's ScrollMode and SpreadMode contracts.
const SCROLL_MODES: Record<string, number> = {
  'Vertical scroll': 0,
  'Horizontal scroll': 1,
  'Wrapped scroll': 2,
  'Single page': 3,
};
const SPREAD_MODES: Record<string, number> = {
  'One page': 0,
  'Two pages (odd)': 1,
  'Two pages (even)': 2,
};
const EDITOR_COLORS: Record<string, string> = {
  Yellow: '#ffff00',
  Blue: '#2563eb',
  Red: '#dc2626',
  Black: '#000000',
};
const EDITOR_FONT_SIZES = ['8', '10', '12', '16', '24', '32'];
const EDITOR_STROKE_WIDTHS = ['1', '2', '4', '8'];
const PRINT_STYLES =
  'html,body{margin:0;padding:0;background:white}canvas{display:block;max-width:100%;height:auto}section{break-after:page;page-break-after:always}section:last-child{break-after:auto;page-break-after:auto}@page{margin:0}';

function flattenOutline(nodes: PdfOutline, depth = 0): DocumentPanelItem[] {
  return (nodes ?? []).flatMap((node) => [
    ...(node.dest
      ? [{ label: `${'— '.repeat(depth)}${node.title}`, dest: node.dest }]
      : []),
    ...flattenOutline(node.items, depth + 1),
  ]);
}

@Component({
  selector: 'app-pdf-js',
  imports: [
    BmbButtonDirective,
    BmbButtonIconComponent,
    BmbContainerComponent,
    BmbDropdownComponent,
    BmbLoaderComponent,
    BmbPaginatorComponent,
    BmbTitleContentComponent,
    BmbToastComponent,
    BmbInputComponent,
    BmbCheckboxComponent,
  ],
  templateUrl: './pdf-js.html',
  styleUrl: './pdf-tools.scss',
  encapsulation: ViewEncapsulation.None,
})
export class PdfJs implements AfterViewInit, OnDestroy {
  // View references

  private readonly host = inject(ElementRef<HTMLElement>);

  readonly canvas =
    viewChild.required<ElementRef<HTMLCanvasElement>>('pdfCanvas');

  readonly viewerContainer =
    viewChild.required<ElementRef<HTMLDivElement>>('viewerContainer');

  readonly viewerContent =
    viewChild.required<ElementRef<HTMLDivElement>>('viewerContent');

  readonly viewportHost =
    viewChild.required<ElementRef<HTMLDivElement>>('viewportHost');

  // Toolbar and preview configuration

  readonly toolbarVariants = {
    basic: 'Basic',
    standard: 'Standard',
    full: 'Full',
    compact: 'Compact',
  } satisfies Record<ToolbarVariant, string>;
  readonly toolbarVariantOptions = Object.keys(
    this.toolbarVariants,
  ) as ToolbarVariant[];

  readonly panelOptions = [
    'None',
    'Thumbnails',
    'Outline',
    'Properties',
    'Attachments',
    'Layers',
  ];

  readonly zoomOptions = ['50%', '75%', '100%', '125%', '150%', '200%'];

  readonly sizingOptions = [
    ...this.zoomOptions,
    'Fit width',
    'Fit page',
    'Actual size',
  ];

  readonly editorColors = Object.keys(EDITOR_COLORS);

  readonly styleControls: PreviewStyleControl[] = [
    {
      key: 'shadow',
      label: 'Page shadow',
      options: ['None', '1', '2', '3', '4', '5', '6', '7'],
    },
    {
      key: 'radius',
      label: 'Page corner radius',
      options: ['None', '1', '2', '3', '4'],
    },
    {
      key: 'padding',
      label: 'Preview padding',
      options: ['none', 'xxs', 'xs', 's', 'm', 'l', 'xl', 'xxl'],
    },
    {
      key: 'background',
      label: 'Preview background',
      options: [
        'containers-main',
        'containers-modal',
        'general-contrasts-input-background',
      ],
    },
    {
      key: 'border',
      label: 'Page border',
      options: [
        'None',
        'general-contrasts-container-outline',
        'general-contrasts-25',
      ],
    },
    {
      key: 'width',
      label: 'Maximum page width',
      options: ['50%', '75%', '100%'],
    },
  ];

  // Document and operation state

  readonly busy = signal(false);

  readonly printing = signal(false);

  readonly error = signal('');

  readonly fileName = signal('PDF.js sample');

  readonly pageNumber = signal(0);

  readonly pageCount = signal(0);

  readonly passwordRequired = signal(false);

  readonly passwordValue = signal('');

  readonly passwordMessage = signal('');

  // Viewer state

  readonly toolbarVariant = signal<ToolbarVariant>('basic');

  readonly enhanced = signal(false);

  readonly enhancedReady = signal(false);

  readonly enhancedHeight = signal(1024);

  readonly fit = signal('125%');

  readonly zoom = signal<number>(PDF_SETTINGS.defaultZoom);

  readonly rotation = signal(0);

  readonly pageOptions = computed(() =>
    Array.from({ length: this.pageCount() }, (_, index) => String(index + 1)),
  );

  readonly layout = signal('Single page');

  readonly spread = signal('One page');

  readonly handTool = signal(false);

  // Search, panels, and annotation state

  readonly searchText = signal('');

  readonly matchCount = signal('');

  readonly matchCase = signal(false);

  readonly wholeWord = signal(false);

  readonly panel = signal('None');

  readonly panelLoading = signal(false);

  readonly documentItems = signal<DocumentPanelItem[]>([]);

  readonly thumbnailBatch = signal(1);
  readonly thumbnailsPerBatch = PDF_SETTINGS.thumbnailsPerBatch;

  readonly editorTool = signal('Select');

  readonly editorColor = signal('Yellow');

  readonly editorFontSize = signal('12');

  readonly editorLineWidth = signal('1');

  readonly previewStyles = signal<PreviewStyles>({
    shadow: '2',
    radius: 'None',
    padding: 'm',
    background: 'containers-main',
    border: 'None',
    width: '100%',
  });

  // Owned resources and cancellation state

  private printFrame?: HTMLIFrameElement;

  private printRenderTask?: RenderTask;

  private stopPrinting?: () => void;

  private tools?: PdfTools;

  private submitPassword?: (password: string) => void;

  private auxiliaryTask?: RenderTask;

  private panelRequest = 0;

  private drag?: DragPosition;

  private document?: PDFDocumentProxy;

  private loadingTask?: PDFDocumentLoadingTask;

  private renderTask?: RenderTask;

  private destroyed = false;

  // Lifecycle

  ngAfterViewInit(): void {
    GlobalWorkerOptions.workerSrc = this.assetUrl('build/pdf.worker.min.mjs');
    void this.loadSample();
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.panelRequest++;
    this.auxiliaryTask?.cancel();
    this.tools?.destroy();
    this.clearPrintPreview();
    this.renderTask?.cancel();
    void this.loadingTask?.destroy();
  }

  // Actions used by the template

  async setToolbarVariant(variant: ToolbarVariant): Promise<void> {
    if (this.actionsBlocked) return;
    if (variant === 'basic') {
      this.resetEditingMode();
      this.enhanced.set(false);
      this.enhancedReady.set(false);
      this.toolbarVariant.set(variant);
      void this.showPanel('None');
      await this.runBusyAction('Unable to display this page.', () =>
        this.renderPage(this.pageNumber()),
      );
      return;
    }
    if (!this.hasReadableDocument) return;
    const page = this.pageNumber();
    const displayWidth = this.enhanced()
      ? this.tools?.viewer.getPageView?.(this.pageNumber() - 1)?.viewport.width
      : this.canvas().nativeElement.getBoundingClientRect().width;
    await this.runBusyAction(
      'Unable to load advanced PDF tools. Basic viewing is still available.',
      async () => {
        this.enhanced.set(true);
        try {
          await new Promise<void>((resolve) =>
            requestAnimationFrame(() => resolve()),
          );
          await this.initializeAdvancedTools();
          if (this.destroyed) return;
          if (variant !== 'full') this.resetStandardLayout();
          this.toolbarVariant.set(variant);
          if (variant === 'compact') {
            await this.showAdvancedDocument(page, undefined, 100);
          } else {
            await this.showAdvancedDocument(page, displayWidth);
          }
          if (this.destroyed) return;
          if (variant !== 'full') this.resetEditingMode();
          if (variant === 'standard') void this.showPanel('None');
          if (variant === 'compact') {
            this.zoom.set(100);
            this.fit.set('100%');
            this.handTool.set(false);
            this.endDrag();
            await this.showPanel(
              'Thumbnails',
              Math.ceil(this.pageNumber() / this.thumbnailsPerBatch),
            );
          }
        } catch (error) {
          if (this.destroyed) return;
          this.restoreBasicViewer();
          await this.renderPage(page);
          throw error;
        }
      },
    );
  }

  async setFit(value: unknown): Promise<void> {
    if (typeof value !== 'string' || this.actionsBlocked || !this.document)
      return;
    if (!(value in FIT_SCALES)) {
      this.fit.set(value);
      this.selectZoom(value);
      return;
    }
    this.busy.set(true);
    try {
      if (this.enhanced() && this.tools) {
        this.tools.viewer.currentScaleValue = FIT_SCALES[value];
      } else {
        const page = await this.document.getPage(this.pageNumber());
        if (this.destroyed) return;
        const viewport = page.getViewport({
          scale: 1,
          rotation: this.rotation(),
        });
        const host = this.viewportHost().nativeElement;
        const widthScale = Math.max(
          0.1,
          (host.clientWidth - 48) / viewport.width,
        );
        const heightScale = Math.max(
          0.1,
          (window.innerHeight * 0.7 - 48) / viewport.height,
        );
        this.zoom.set(
          value === 'Actual size'
            ? 100
            : Math.round(
                100 *
                  (value === 'Fit page'
                    ? Math.min(widthScale, heightScale)
                    : widthScale),
              ),
        );
        await this.renderPage(this.pageNumber());
      }
      this.fit.set(value);
    } catch {
      this.error.set('Unable to resize the PDF.');
    } finally {
      if (!this.destroyed) this.busy.set(false);
    }
  }

  runSearch(previous = false, again = false): void {
    if (!this.enhanced() || !this.tools || this.actionsBlocked) return;
    this.matchCount.set(this.searchText().trim() ? 'Searching…' : '');
    this.tools.search(
      this.searchText(),
      previous,
      again,
      this.matchCase(),
      this.wholeWord(),
    );
  }

  updateSearch(event: Event): void {
    this.searchText.set((event.target as HTMLInputElement).value);
  }

  updatePasswordInput(event: Event): void {
    this.passwordValue.set((event.target as HTMLInputElement).value);
  }

  setLayout(value: unknown): void {
    if (
      !this.tools ||
      this.actionsBlocked ||
      typeof value !== 'string' ||
      !(value in SCROLL_MODES)
    )
      return;
    this.tools.viewer.scrollMode = SCROLL_MODES[value];
    this.layout.set(value);
  }

  setSpread(value: unknown): void {
    if (
      !this.tools ||
      this.actionsBlocked ||
      typeof value !== 'string' ||
      !(value in SPREAD_MODES)
    )
      return;
    this.tools.viewer.spreadMode = SPREAD_MODES[value];
    this.spread.set(value);
  }

  setEditor(value: unknown): void {
    if (!this.tools || this.actionsBlocked || typeof value !== 'string') return;
    try {
      this.tools.editor(value);
      this.editorTool.set(value);
      this.handTool.set(false);
    } catch {
      this.error.set('This editing tool is not available for this document.');
    }
  }

  setEditorColor(value: unknown): void {
    if (typeof value !== 'string' || !(value in EDITOR_COLORS) || !this.tools)
      return;
    this.tools.editorColor(EDITOR_COLORS[value]);
    this.editorColor.set(value);
  }

  editAction(action: 'undo' | 'redo' | 'delete'): void {
    this.tools?.editAction(action);
  }

  setEditorSize(value: unknown): void {
    if (typeof value !== 'string' || !EDITOR_FONT_SIZES.includes(value)) return;
    this.tools?.editorSize(Number(value));
    this.editorFontSize.set(value);
  }

  setEditorThickness(value: unknown): void {
    if (typeof value !== 'string' || !EDITOR_STROKE_WIDTHS.includes(value))
      return;
    this.tools?.editorThickness(Number(value));
    this.editorLineWidth.set(value);
  }

  async fullscreen(): Promise<void> {
    try {
      const doc = this.host.nativeElement.ownerDocument;
      if (doc.fullscreenElement) await doc.exitFullscreen();
      else await this.viewportHost().nativeElement.requestFullscreen();
    } catch {
      this.error.set('Fullscreen is not available in this browser.');
    }
  }

  startDrag(event: PointerEvent): void {
    if (!this.handTool() || event.button !== 0) return;
    const element = this.viewerContainer().nativeElement;
    element.setPointerCapture(event.pointerId);
    this.drag = {
      x: event.clientX,
      y: event.clientY,
      left: element.scrollLeft,
      top: element.scrollTop,
    };
    event.preventDefault();
  }

  moveDrag(event: PointerEvent): void {
    if (!this.drag) return;
    const element = this.viewerContainer().nativeElement;
    element.scrollLeft = this.drag.left + this.drag.x - event.clientX;
    element.scrollTop = this.drag.top + this.drag.y - event.clientY;
  }

  endDrag(): void {
    this.drag = undefined;
  }

  toggleHand(): void {
    const active = !this.handTool();
    this.setEditor('Select');
    this.handTool.set(active);
  }

  unlockPdf(): void {
    if (!this.passwordValue()) return;
    this.passwordRequired.set(false);
    this.submitPassword?.(this.passwordValue());
    this.passwordValue.set('');
  }

  async cancelPassword(): Promise<void> {
    this.passwordRequired.set(false);
    this.passwordValue.set('');
    this.submitPassword = undefined;
    await this.loadingTask?.destroy();
    if (!this.destroyed) this.busy.set(false);
  }

  async showPanel(value: unknown, batch = 1): Promise<void> {
    const pdf = this.document;
    if (
      typeof value !== 'string' ||
      !this.panelOptions.includes(value) ||
      !pdf ||
      this.printing()
    )
      return;
    this.panel.set(value);
    this.documentItems.set([]);
    const request = ++this.panelRequest;
    this.auxiliaryTask?.cancel();
    if (value === 'None') {
      this.panelLoading.set(false);
      return;
    }
    this.panelLoading.set(true);
    this.thumbnailBatch.set(batch);
    try {
      const items = await this.loadPanelItems(pdf, value, batch, request);
      if (this.isCurrentPanelRequest(request)) this.documentItems.set(items);
    } catch {
      if (this.isCurrentPanelRequest(request))
        this.reportError(`Unable to load ${value.toLowerCase()}.`);
    } finally {
      if (this.isCurrentPanelRequest(request)) this.panelLoading.set(false);
    }
  }

  toggleThumbnails(): void {
    if (this.actionsBlocked) return;
    if (this.panel() === 'Thumbnails') {
      void this.showPanel('None');
    } else {
      void this.showPanel(
        'Thumbnails',
        Math.ceil(this.pageNumber() / this.thumbnailsPerBatch),
      );
    }
  }

  async navigateOutline(dest: string | unknown[]): Promise<void> {
    try {
      await this.tools?.links.goToDestination(dest);
    } catch {
      this.error.set('Unable to open this document destination.');
    }
  }

  async toggleLayer(id: string, visible: boolean): Promise<void> {
    if (!this.tools || this.actionsBlocked) return;
    try {
      const config = await this.tools.viewer.optionalContentConfigPromise;
      if (!config || this.destroyed) return;
      config.setVisibility(id, visible);
      this.tools.viewer.optionalContentConfigPromise = Promise.resolve(config);
      this.documentItems.update((items) =>
        items.map((item) => (item.id === id ? { ...item, visible } : item)),
      );
    } catch {
      this.error.set('Unable to change this layer.');
    }
  }

  downloadAttachment(content: Uint8Array, name: string): void {
    this.downloadBytes(content, name, 'application/octet-stream');
  }

  async setView(zoom: number, rotation = this.rotation()): Promise<void> {
    if (
      this.actionsBlocked ||
      !this.document ||
      this.pageNumber() === 0 ||
      !Number.isFinite(zoom) ||
      zoom < PDF_SETTINGS.minZoom ||
      zoom > PDF_SETTINGS.maxZoom ||
      ![0, 90, 180, 270].includes(rotation)
    )
      return;
    const previousZoom = this.zoom();
    const previousRotation = this.rotation();
    this.busy.set(true);
    this.error.set('');
    this.zoom.set(zoom);
    this.rotation.set(rotation);
    try {
      if (this.enhanced() && this.tools) {
        this.tools.viewer.pagesRotation = rotation;
        this.tools.viewer.currentScaleValue = String(
          ((zoom / 100) * PDF_SETTINGS.pdfDpi) / PDF_SETTINGS.cssDpi,
        );
      } else await this.renderPage(this.pageNumber());
      this.fit.set(`${zoom}%`);
    } catch {
      this.zoom.set(previousZoom);
      this.rotation.set(previousRotation);
      if (!this.destroyed)
        this.error.set('Unable to update the PDF view. Please try again.');
    } finally {
      if (!this.destroyed) this.busy.set(false);
    }
  }

  selectZoom(value: unknown): void {
    if (typeof value === 'string')
      void this.setView(Number(value.replace('%', '')));
  }

  async rotateView(delta: number): Promise<void> {
    const fit = this.fit();
    await this.setView(this.zoom(), (this.rotation() + delta + 360) % 360);
    if (fit in FIT_SCALES) await this.setFit(fit);
  }

  selectPage(value: unknown): void {
    if (typeof value === 'string') void this.changePage(Number(value));
  }

  async downloadPdf(saveEdits = false): Promise<void> {
    const pdf = this.document;
    if (!pdf || !this.hasReadableDocument || this.actionsBlocked) return;
    await this.runBusyAction(
      'Unable to download the PDF. Please try again.',
      async () => {
        if (saveEdits) this.tools?.editor('Select');
        const bytes = saveEdits
          ? await pdf.saveDocument()
          : await pdf.getData();
        if (this.destroyed) return;
        const name = this.fileName().toLowerCase().endsWith('.pdf')
          ? this.fileName()
          : `${this.fileName()}.pdf`;
        this.downloadBytes(bytes, name, 'application/pdf');
      },
    );
  }

  setPreviewStyle(key: string, value: unknown): void {
    const control = this.styleControls.find((item) => item.key === key);
    if (typeof value !== 'string' || !control?.options.includes(value)) return;
    this.previewStyles.update((styles) => ({
      ...styles,
      [control.key]: value,
    }));
  }

  styleToken(kind: 'shadow' | 'radius'): string {
    const value = this.previewStyles()[kind];
    if (value === 'None') return kind === 'shadow' ? 'none' : '0px';
    return `var(--bmb-${kind === 'shadow' ? 'box-shadow' : 'radius'}-${value})`;
  }

  async loadSample(): Promise<void> {
    if (this.actionsBlocked) return;
    await this.loadPdf(createDemoPdf(), 'PDF.js sample');
  }

  async openFile(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file || this.actionsBlocked) return;
    this.busy.set(true);
    this.error.set('');
    try {
      const data = new Uint8Array(await file.arrayBuffer());
      if (!this.destroyed) await this.loadPdf(data, file.name);
    } catch {
      if (!this.destroyed)
        this.error.set(
          'Unable to read the selected file. Please try another PDF.',
        );
    } finally {
      if (!this.destroyed) this.busy.set(false);
      input.value = '';
    }
  }

  async changePage(next: number): Promise<void> {
    if (
      this.actionsBlocked ||
      !Number.isInteger(next) ||
      next < 1 ||
      next > this.pageCount() ||
      next === this.pageNumber()
    )
      return;
    await this.runBusyAction(
      'Unable to render this page. Please try again.',
      async () => {
        if (this.enhanced() && this.tools) {
          try {
            await this.tools.showPage(next);
            if (!this.destroyed) this.pageNumber.set(next);
          } catch {
            if (this.destroyed) return;
            this.restoreBasicViewer();
            await this.renderPage(next);
            this.reportError(
              'Advanced rendering failed. The page is open in Basic view.',
            );
          }
        } else await this.renderPage(next);
      },
    );
  }

  async printPdf(): Promise<void> {
    const pdf = this.document;
    if (!pdf || !this.hasReadableDocument || this.actionsBlocked) return;
    this.printing.set(true);
    this.error.set('');
    const frame = this.createPrintFrame();
    try {
      const printWindow = frame.contentWindow;
      const printDocument = frame.contentDocument;
      if (!printWindow || !printDocument)
        throw new Error('Print frame is unavailable');
      printDocument.title = this.fileName();
      await this.renderPrintDocument(pdf, printDocument);
      if (this.destroyed) return;
      this.observePrintCompletion(printWindow);
      await new Promise<void>((resolve) =>
        printWindow.requestAnimationFrame(() => resolve()),
      );
      if (this.destroyed) return;
      printWindow.focus();
      printWindow.print();
    } catch {
      this.reportError(
        'Unable to prepare the PDF for printing. Please try again.',
      );
      this.clearPrintPreview();
    }
  }

  // Internal operations

  private assetUrl(path: string): string {
    return new URL(
      `assets/pdfjs/${path}`,
      this.host.nativeElement.ownerDocument.baseURI,
    ).href;
  }

  private async loadPdf(data: Uint8Array, name: string): Promise<void> {
    const showThumbnails =
      this.toolbarVariant() === 'compact' && this.panel() === 'Thumbnails';
    this.busy.set(true);
    this.error.set('');
    this.pageNumber.set(0);
    this.pageCount.set(0);
    this.fileName.set(name);
    this.panel.set('None');
    this.panelRequest++;
    this.auxiliaryTask?.cancel();
    this.documentItems.set([]);
    this.searchText.set('');
    this.matchCount.set('');
    this.passwordRequired.set(false);
    try {
      this.tools?.viewer?.setDocument(null);
      await this.loadingTask?.destroy();
      if (this.destroyed) return;
      this.document = undefined;
      this.loadingTask = getDocument({
        data,
        cMapUrl: this.assetUrl('cmaps/'),
        cMapPacked: true,
        standardFontDataUrl: this.assetUrl('standard_fonts/'),
        wasmUrl: this.assetUrl('wasm/'),
      });
      this.loadingTask.onPassword = (
        updatePassword: (password: string) => void,
        reason: number,
      ) => {
        if (this.destroyed) return;
        this.submitPassword = updatePassword;
        this.passwordMessage.set(
          reason === 2
            ? 'Incorrect password. Try again.'
            : 'Enter the password to open this PDF.',
        );
        this.passwordRequired.set(true);
      };
      this.document = await this.loadingTask.promise;
      if (this.destroyed) return;
      this.pageCount.set(this.document.numPages);
      this.enhancedReady.set(false);
      await this.renderPage(1);
      if (this.enhanced() && this.tools) {
        try {
          await this.showAdvancedDocument(1);
          if (!this.destroyed && showThumbnails)
            await this.showPanel('Thumbnails');
        } catch {
          if (this.destroyed) return;
          this.restoreBasicViewer();
          this.reportError(
            'Unable to load advanced PDF tools. Basic viewing is still available.',
          );
        }
      }
    } catch {
      if (!this.destroyed)
        this.error.set(
          'Unable to display this PDF. Choose a valid, unprotected PDF and try again.',
        );
    } finally {
      this.submitPassword = undefined;
      this.passwordRequired.set(false);
      if (!this.destroyed) this.busy.set(false);
    }
  }

  private clearPrintPreview(): void {
    this.stopPrinting?.();
    this.stopPrinting = undefined;
    this.printRenderTask?.cancel();
    this.printRenderTask = undefined;
    this.printFrame?.remove();
    this.printFrame = undefined;
    this.printing.set(false);
  }

  private async renderPage(number: number): Promise<void> {
    if (!this.document) return;
    const page = await this.document.getPage(number);
    if (this.destroyed) return;
    const canvas = this.canvas().nativeElement;
    const context = this.canvasContext(canvas, 'Canvas is unavailable');
    const viewport = page.getViewport({
      scale: this.zoom() / 100,
      rotation: this.rotation(),
    });
    const ratio = Math.min(
      window.devicePixelRatio || 1,
      PDF_SETTINGS.maxPixelRatio,
    );
    canvas.width = Math.floor(viewport.width * ratio);
    canvas.height = Math.floor(viewport.height * ratio);
    canvas.style.width = `${viewport.width}px`;
    canvas.style.height = 'auto';
    this.renderTask = page.render({
      canvas,
      canvasContext: context,
      viewport,
      transform: [ratio, 0, 0, ratio, 0, 0],
    });
    await this.renderTask.promise;
    if (!this.destroyed) this.pageNumber.set(number);
  }

  private get actionsBlocked(): boolean {
    return this.destroyed || this.busy() || this.printing();
  }

  private get ownerDocument(): Document {
    return this.host.nativeElement.ownerDocument;
  }

  private get hasReadableDocument(): boolean {
    return !!this.document && this.pageNumber() > 0;
  }

  private reportError(message: string): void {
    if (!this.destroyed) this.error.set(message);
  }

  private async runBusyAction(
    message: string,
    action: () => Promise<void>,
  ): Promise<void> {
    this.busy.set(true);
    this.error.set('');
    try {
      await action();
    } catch {
      this.reportError(message);
    } finally {
      if (!this.destroyed) this.busy.set(false);
    }
  }

  private async initializeAdvancedTools(): Promise<void> {
    if (this.tools) return;
    this.tools = new PdfTools();
    await this.tools.initialize(
      this.viewerContainer().nativeElement,
      this.viewerContent().nativeElement,
      (page) => {
        if (this.enhanced() && !this.destroyed) this.pageNumber.set(page);
      },
      (count) => {
        if (!this.destroyed) this.matchCount.set(count);
      },
      (height) => this.updateEnhancedHeight(height),
    );
  }

  private updateEnhancedHeight(height: number): void {
    if (this.destroyed) return;
    const padding =
      parseFloat(
        getComputedStyle(this.viewerContent().nativeElement).paddingTop,
      ) || 0;
    this.enhancedHeight.set(Math.ceil(height + padding * 2 + 2));
  }

  private async showAdvancedDocument(
    page: number,
    displayWidth?: number,
    zoom = this.zoom(),
  ): Promise<void> {
    if (!this.document || !this.tools) return;
    await this.tools.setDocument(
      this.document,
      page,
      String(zoom / 100),
      this.rotation(),
      displayWidth,
    );
    if (!this.destroyed) this.enhancedReady.set(true);
  }

  private resetEditingMode(): void {
    this.tools?.editor('Select');
    this.editorTool.set('Select');
  }

  private resetStandardLayout(): void {
    if (!this.tools) return;
    this.tools.viewer.scrollMode = SCROLL_MODES['Single page'];
    this.tools.viewer.spreadMode = SPREAD_MODES['One page'];
    this.layout.set('Single page');
    this.spread.set('One page');
  }

  private restoreBasicViewer(): void {
    this.tools?.destroy();
    this.tools = undefined;
    this.enhanced.set(false);
    this.enhancedReady.set(false);
    this.toolbarVariant.set('basic');
  }

  private downloadBytes(content: Uint8Array, name: string, type: string): void {
    const url = URL.createObjectURL(
      new Blob([new Uint8Array(content)], { type }),
    );
    try {
      const anchor = this.ownerDocument.createElement('a');
      anchor.href = url;
      anchor.download = name;
      anchor.click();
    } finally {
      setTimeout(
        () => URL.revokeObjectURL(url),
        PDF_SETTINGS.downloadReleaseDelay,
      );
    }
  }

  private isCurrentPanelRequest(request: number): boolean {
    return request === this.panelRequest && !this.destroyed;
  }

  private async loadPanelItems(
    pdf: PDFDocumentProxy,
    panel: string,
    batch: number,
    request: number,
  ): Promise<DocumentPanelItem[]> {
    switch (panel) {
      case 'Properties':
        return this.loadProperties(pdf);
      case 'Outline':
        return flattenOutline(await pdf.getOutline());
      case 'Attachments':
        return this.loadAttachments(pdf);
      case 'Layers':
        return this.loadLayers(pdf);
      case 'Thumbnails':
        return this.loadThumbnails(pdf, batch, request);
      default:
        return [];
    }
  }

  private async loadProperties(
    pdf: PDFDocumentProxy,
  ): Promise<DocumentPanelItem[]> {
    const { info } = await pdf.getMetadata();
    const properties = Object.entries(info)
      .filter(
        ([, value]) => typeof value === 'string' || typeof value === 'number',
      )
      .map(([label, detail]) => ({ label, detail: String(detail) }));
    return [
      { label: 'Filename', detail: this.fileName() },
      { label: 'Pages', detail: String(pdf.numPages) },
      ...properties,
    ];
  }

  private async loadAttachments(
    pdf: PDFDocumentProxy,
  ): Promise<DocumentPanelItem[]> {
    const attachments = await pdf.getAttachments();
    const items: DocumentPanelItem[] = [];
    for (const [id, file] of attachments ?? []) {
      const content = file.content ?? (await pdf.getAttachmentContent(id));
      items.push({ label: file.filename, content: content ?? undefined });
    }
    return items;
  }

  private async loadLayers(
    pdf: PDFDocumentProxy,
  ): Promise<DocumentPanelItem[]> {
    const config = await pdf.getOptionalContentConfig();
    return Array.from(config, ([id, group]) => ({
      id,
      label: group.name || id,
      visible: group.visible,
    }));
  }

  private async loadThumbnails(
    pdf: PDFDocumentProxy,
    batch: number,
    request: number,
  ): Promise<DocumentPanelItem[]> {
    const first = (batch - 1) * PDF_SETTINGS.thumbnailsPerBatch + 1;
    const last = Math.min(
      first + PDF_SETTINGS.thumbnailsPerBatch - 1,
      pdf.numPages,
    );
    const items: DocumentPanelItem[] = [];
    for (let number = first; number <= last; number++) {
      const page = await pdf.getPage(number);
      if (!this.isCurrentPanelRequest(request)) return [];
      const viewport = page.getViewport({
        scale:
          PDF_SETTINGS.thumbnailWidth / page.getViewport({ scale: 1 }).width,
      });
      const canvas = this.ownerDocument.createElement('canvas');
      try {
        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);
        const context = this.canvasContext(
          canvas,
          'Thumbnail canvas unavailable',
        );
        const task = page.render({
          canvas,
          canvasContext: context,
          viewport,
        });
        this.auxiliaryTask = task;
        try {
          await task.promise;
        } finally {
          if (this.auxiliaryTask === task) this.auxiliaryTask = undefined;
        }
        if (!this.isCurrentPanelRequest(request)) return [];
        items.push({
          label: `Page ${number}`,
          page: number,
          image: canvas.toDataURL(),
        });
      } finally {
        canvas.width = canvas.height = 0;
      }
    }
    return items;
  }

  private canvasContext(
    canvas: HTMLCanvasElement,
    message: string,
  ): CanvasRenderingContext2D {
    const context = canvas.getContext('2d');
    if (!context) throw new Error(message);
    return context;
  }

  private createPrintFrame(): HTMLIFrameElement {
    const frame = this.ownerDocument.createElement('iframe');
    frame.title = 'PDF print preview';
    frame.setAttribute('aria-hidden', 'true');
    frame.style.cssText =
      'position:fixed;left:-10000px;top:0;width:1px;height:1px;border:0;';
    this.ownerDocument.body.appendChild(frame);
    this.printFrame = frame;
    return frame;
  }

  private async renderPrintDocument(
    pdf: PDFDocumentProxy,
    document: Document,
  ): Promise<void> {
    const style = document.createElement('style');
    style.textContent = PRINT_STYLES;
    document.head.appendChild(style);
    this.tools?.editor('Select');
    const storage = pdf.annotationStorage?.print;
    for (let number = 1; number <= pdf.numPages; number++) {
      const page = await pdf.getPage(number);
      if (this.destroyed) return;
      await this.renderPrintPage(page, number, document, style, storage);
      if (this.destroyed) return;
    }
  }

  private async renderPrintPage(
    page: PDFPageProxy,
    number: number,
    document: Document,
    style: HTMLStyleElement,
    storage: PrintStorage,
  ): Promise<void> {
    const viewport = page.getViewport({ scale: 1 });
    const scale = PDF_SETTINGS.printDpi / PDF_SETTINGS.pdfDpi;
    const sheet = document.createElement('section');
    sheet.style.page = `pdf-page-${number}`;
    style.textContent += `@page pdf-page-${number}{size:${viewport.width}pt ${viewport.height}pt;margin:0}`;
    const canvas = document.createElement('canvas');
    canvas.width = Math.ceil(viewport.width * scale);
    canvas.height = Math.ceil(viewport.height * scale);
    canvas.style.width = `${viewport.width}pt`;
    canvas.style.height = `${viewport.height}pt`;
    sheet.appendChild(canvas);
    document.body.appendChild(sheet);
    const context = this.canvasContext(canvas, 'Print canvas is unavailable');
    this.printRenderTask = page.render({
      canvas,
      canvasContext: context,
      viewport,
      transform: [scale, 0, 0, scale, 0, 0],
      intent: 'print',
      background: 'rgb(255,255,255)',
      annotationMode: AnnotationMode.ENABLE_STORAGE,
      printAnnotationStorage: storage,
    });
    await this.printRenderTask.promise;
    this.printRenderTask = undefined;
  }

  private observePrintCompletion(window: Window): void {
    const cleanup = () => this.clearPrintPreview();
    window.addEventListener('afterprint', cleanup, { once: true });
    this.stopPrinting = () => window.removeEventListener('afterprint', cleanup);
  }
}
