import { AnnotationEditorType, AnnotationEditorParamsType } from 'pdfjs-dist';
import type { PDFDocumentProxy } from 'pdfjs-dist';
import type {
  PDFViewer,
  EventBus,
  PDFFindController,
  PDFLinkService,
} from 'pdfjs-dist/types/web/pdf_viewer.component';

/** PDF.js owns document interaction layers; Angular/Bamboo owns the toolbar. */
export class PdfTools {
  viewer!: PDFViewer;
  bus!: EventBus;
  find!: PDFFindController;
  links!: PDFLinkService;
  private pdf?: PDFDocumentProxy;
  private disposed = false;
  private readonly listeners = new AbortController();

  async initialize(
    container: HTMLDivElement,
    content: HTMLDivElement,
    onPage: (page: number) => void,
    onMatches: (text: string) => void,
    onPageSize: (height: number) => void = () => {},
  ): Promise<void> {
    const library = await import('pdfjs-dist/web/pdf_viewer.mjs');
    if (this.disposed) return;
    this.bus = new library.EventBus();
    this.links = new library.PDFLinkService({
      eventBus: this.bus,
      externalLinkTarget: 2,
    });
    this.find = new library.PDFFindController({
      eventBus: this.bus,
      linkService: this.links,
    });
    this.viewer = new library.PDFViewer({
      container,
      viewer: content,
      eventBus: this.bus,
      linkService: this.links,
      findController: this.find,
      downloadManager: new library.DownloadManager(),
      annotationEditorMode: AnnotationEditorType.NONE,
      enablePermissions: true,
      imageResourcesPath: 'assets/pdfjs/images/',
    });
    this.links.setViewer(this.viewer);
    this.viewer.scrollMode = 3;
    this.bus.on(
      'pagerendered',
      ({ source }: { source: { viewport: { height: number } } }) => {
        onPageSize(source.viewport.height);
      },
      { signal: this.listeners.signal },
    );
    this.bus.on(
      'pagechanging',
      ({ pageNumber }: { pageNumber: number }) => onPage(pageNumber),
      { signal: this.listeners.signal },
    );
    this.bus.on(
      'updatefindmatchescount',
      ({
        matchesCount,
      }: {
        matchesCount: { current: number; total: number };
      }) => onMatches(`${matchesCount.current} / ${matchesCount.total}`),
      { signal: this.listeners.signal },
    );
    this.bus.on(
      'updatefindcontrolstate',
      ({ state }: { state: number }) => {
        if (state === 1) onMatches('No matches');
      },
      { signal: this.listeners.signal },
    );
    this.bus.on(
      'switchannotationeditormode',
      ({ mode }: { mode: number }) => {
        this.viewer.annotationEditorMode = { mode };
      },
      { signal: this.listeners.signal },
    );
  }

  async setDocument(
    pdf: PDFDocumentProxy,
    page: number,
    scale: string,
    rotation: number,
    displayWidth?: number,
  ): Promise<void> {
    if (this.disposed || !this.viewer) return;
    const pdfPage = await pdf.getPage(page);
    if (this.disposed) return;
    // PDFViewer uses 96-DPI CSS units; the Basic canvas uses 72-DPI PDF units.
    const baseWidth = pdfPage.getViewport({ scale: 1, rotation }).width;
    const viewerScale = String(
      ((displayWidth && displayWidth > 0
        ? displayWidth / baseWidth
        : Number(scale)) *
        72) /
        96,
    );
    if (this.pdf === pdf) {
      this.viewer.pagesRotation = rotation;
      this.viewer.currentScaleValue = viewerScale;
      this.viewer.currentPageNumber = page;
      this.viewer.update();
      return;
    }
    this.pdf = pdf;
    await new Promise<void>((resolve, reject) => {
      const rendered = ({
        pageNumber,
        error,
      }: {
        pageNumber: number;
        error?: unknown;
      }) => {
        if (pageNumber !== page) return;
        this.bus.off('pagerendered', rendered);
        if (error) reject(error);
        else resolve();
      };
      this.listeners.signal.addEventListener(
        'abort',
        () => {
          this.bus.off('pagesinit', ready);
          this.bus.off('pagerendered', rendered);
          resolve();
        },
        { once: true },
      );
      const ready = () => {
        this.bus.off('pagesinit', ready);
        this.viewer.pagesRotation = rotation;
        this.viewer.currentScaleValue = viewerScale;
        this.viewer.currentPageNumber = page;
        this.viewer.update();
      };
      this.bus.on('pagesinit', ready);
      this.bus.on('pagerendered', rendered);
      this.links.setDocument(pdf);
      this.viewer.setDocument(pdf);
    });
  }

  search(
    query: string,
    previous = false,
    again = false,
    caseSensitive = false,
    entireWord = false,
  ): void {
    this.bus.dispatch('find', {
      source: this,
      type: again ? 'again' : '',
      query,
      caseSensitive,
      entireWord,
      highlightAll: true,
      findPrevious: previous,
      matchDiacritics: false,
    });
  }

  editor(tool: string): void {
    const modes: Record<string, number> = {
      Select: AnnotationEditorType.NONE,
      Text: AnnotationEditorType.FREETEXT,
      Draw: AnnotationEditorType.INK,
      Highlight: AnnotationEditorType.HIGHLIGHT,
      Image: AnnotationEditorType.STAMP,
    };
    if (tool in modes) this.viewer.annotationEditorMode = { mode: modes[tool] };
  }

  editorColor(color: string): void {
    for (const type of [
      AnnotationEditorParamsType.FREETEXT_COLOR,
      AnnotationEditorParamsType.INK_COLOR,
      AnnotationEditorParamsType.HIGHLIGHT_COLOR,
    ])
      this.bus.dispatch('switchannotationeditorparams', {
        source: this,
        type,
        value: color,
      });
  }

  editAction(name: 'undo' | 'redo' | 'delete'): void {
    this.bus.dispatch('editingaction', { source: this, name });
  }

  editorSize(size: number): void {
    this.bus.dispatch('switchannotationeditorparams', {
      source: this,
      type: AnnotationEditorParamsType.FREETEXT_SIZE,
      value: size,
    });
  }

  editorThickness(size: number): void {
    this.bus.dispatch('switchannotationeditorparams', {
      source: this,
      type: AnnotationEditorParamsType.INK_THICKNESS,
      value: size,
    });
  }

  destroy(): void {
    this.disposed = true;
    this.listeners.abort();
    this.viewer?.setDocument(null);
    this.viewer?.cleanup();
    this.pdf = undefined;
  }
}
