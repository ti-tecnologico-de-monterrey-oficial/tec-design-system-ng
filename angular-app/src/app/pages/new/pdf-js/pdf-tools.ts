import { AnnotationEditorType, AnnotationEditorParamsType } from 'pdfjs-dist';
import type { PDFDocumentProxy } from 'pdfjs-dist';
import type {
  PDFViewer,
  EventBus,
  PDFFindController,
  PDFLinkService,
} from 'pdfjs-dist/types/web/pdf_viewer.component';

const PAGE_RENDER_TIMEOUT_MS = 10_000;

/** PDF.js owns document interaction layers; Angular/Bamboo owns the toolbar. */
export class PdfTools {
  viewer!: PDFViewer;
  bus!: EventBus;
  find!: PDFFindController;
  links!: PDFLinkService;
  private pdf?: PDFDocumentProxy;
  private finishedRenderingState?: number;
  private viewportObserver?: ResizeObserver;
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
    this.finishedRenderingState = library.RenderingStates.FINISHED;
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
    this.viewportObserver = new ResizeObserver(() => this.viewer.update());
    this.viewportObserver.observe(container);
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
    const newDocument = this.pdf !== pdf ? pdf : undefined;
    await this.waitForPage(
      page,
      () => {
        this.viewer.pagesRotation = rotation;
        this.viewer.currentScaleValue = viewerScale;
      },
      newDocument,
    );
  }

  showPage(page: number): Promise<void> {
    return this.waitForPage(page);
  }

  private waitForPage(
    page: number,
    configure?: () => void,
    newDocument?: PDFDocumentProxy,
  ): Promise<void> {
    return new Promise<void>((resolve, reject) => {
      let frame = 0;
      let configured = false;
      const cleanup = () => {
        clearTimeout(timeout);
        cancelAnimationFrame(frame);
        this.bus.off('pagesinit', ready);
        this.bus.off('pagerendered', rendered);
        this.listeners.signal.removeEventListener('abort', abort);
      };
      const abort = () => {
        cleanup();
        resolve();
      };
      const rendered = ({
        pageNumber,
        error,
        isDetailView,
      }: {
        pageNumber: number;
        error?: unknown;
        isDetailView?: boolean;
      }) => {
        if (!configured || pageNumber !== page || isDetailView) return;
        if (!error && !this.hasRenderedPage(page)) return;
        cleanup();
        if (error) reject(error);
        else resolve();
      };
      const ready = () => {
        this.bus.off('pagesinit', ready);
        frame = requestAnimationFrame(() => {
          try {
            configure?.();
            this.viewer.currentPageNumber = page;
            configured = true;
            this.viewer.update();
            if (this.hasRenderedPage(page)) abort();
          } catch (error) {
            cleanup();
            reject(error);
          }
        });
      };
      const timeout = setTimeout(() => {
        cleanup();
        reject(new Error('The PDF page did not finish rendering.'));
      }, PAGE_RENDER_TIMEOUT_MS);
      this.listeners.signal.addEventListener('abort', abort, { once: true });
      this.bus.on('pagerendered', rendered);
      try {
        if (!newDocument) {
          ready();
        } else {
          this.pdf = newDocument;
          this.bus.on('pagesinit', ready);
          this.links.setDocument(newDocument);
          this.viewer.setDocument(newDocument);
        }
      } catch (error) {
        cleanup();
        reject(error);
      }
    });
  }

  private hasRenderedPage(page: number): boolean {
    const view = this.viewer.getPageView(page - 1);
    return !!(
      view &&
      view.renderingState === this.finishedRenderingState &&
      view.div.querySelector('.canvasWrapper canvas:not([hidden])')
    );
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
    // PDF.js declares the getter with the setter's object type, but returns a number.
    const currentMode: unknown = this.viewer.annotationEditorMode;
    if (currentMode === AnnotationEditorType.DISABLE) return;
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
    this.viewportObserver?.disconnect();
    this.listeners.abort();
    this.viewer?.setDocument(null);
    this.viewer?.cleanup();
    this.pdf = undefined;
  }
}
