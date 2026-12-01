import { ComponentFixture, TestBed } from '@angular/core/testing';
import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist';
import { PdfJs } from './pdf-js';
import { PdfTools } from './pdf-tools';
import { By } from '@angular/platform-browser';
import { BmbPaginatorComponent, BmbIconService } from 'ui-angular';

jest.mock('pdfjs-dist', () => ({
  getDocument: jest.fn(),
  GlobalWorkerOptions: { workerSrc: '' },
  AnnotationMode: { ENABLE_STORAGE: 3 },
  AnnotationEditorType: {
    NONE: 0,
    FREETEXT: 3,
    HIGHLIGHT: 9,
    INK: 15,
    STAMP: 13,
  },
  AnnotationEditorParamsType: {
    FREETEXT_COLOR: 1,
    INK_COLOR: 2,
    HIGHLIGHT_COLOR: 3,
  },
}));

describe('PdfJs', () => {
  let fixture: ComponentFixture<PdfJs>;
  const cancel = jest.fn();
  const destroy = jest.fn().mockResolvedValue(undefined);
  const render = jest.fn();
  const getPage = jest.fn();
  const getViewport = jest.fn();
  const getData = jest.fn();
  const saveDocument = jest.fn();
  const getMetadata = jest.fn();

  beforeEach(async () => {
    jest.clearAllMocks();
    render.mockReturnValue({ promise: Promise.resolve(), cancel });
    getViewport.mockReturnValue({ width: 612, height: 792 });
    getData.mockResolvedValue(new Uint8Array([37, 80, 68, 70]));
    saveDocument.mockResolvedValue(new Uint8Array([37, 80, 68, 70]));
    getMetadata.mockResolvedValue({ info: { Title: 'Test document' } });
    jest
      .spyOn(PdfTools.prototype, 'initialize')
      .mockImplementation(async function () {
        this.viewer = {
          currentPageNumber: 1,
          currentScaleValue: '1.25',
          pagesRotation: 0,
          scrollMode: 3,
          spreadMode: 0,
          setDocument: jest.fn(),
          cleanup: jest.fn(),
        } as unknown as PdfTools['viewer'];
        this.links = {
          goToDestination: jest.fn(),
        } as unknown as PdfTools['links'];
      });
    jest.spyOn(PdfTools.prototype, 'setDocument').mockResolvedValue();
    jest.spyOn(PdfTools.prototype, 'showPage').mockResolvedValue();
    jest.spyOn(PdfTools.prototype, 'search').mockImplementation(() => {});
    jest.spyOn(PdfTools.prototype, 'editor').mockImplementation(() => {});
    jest.spyOn(PdfTools.prototype, 'editorColor').mockImplementation(() => {});
    jest.spyOn(PdfTools.prototype, 'editAction').mockImplementation(() => {});
    getPage.mockResolvedValue({
      getViewport,
      render,
    });
    jest.mocked(getDocument).mockReturnValue({
      promise: Promise.resolve({
        numPages: 2,
        getPage,
        getData,
        saveDocument,
        getMetadata,
      }),
      destroy,
    } as unknown as ReturnType<typeof getDocument>);
    jest
      .spyOn(HTMLCanvasElement.prototype, 'getContext')
      .mockReturnValue({} as CanvasRenderingContext2D);
    jest
      .spyOn(HTMLCanvasElement.prototype, 'toDataURL')
      .mockReturnValue('data:image/png;base64,');
    await TestBed.configureTestingModule({
      imports: [PdfJs],
      providers: [
        {
          provide: BmbIconService,
          useValue: { loadIconSvg: async () => '<svg></svg>' },
        },
      ],
    }).compileComponents();
    fixture = TestBed.createComponent(PdfJs);
    const loadSample = jest.spyOn(fixture.componentInstance, 'loadSample');
    fixture.detectChanges();
    await loadSample.mock.results[0].value;
    await fixture.whenStable();
    fixture.detectChanges();
  });

  afterEach(() => {
    fixture.destroy();
    jest.restoreAllMocks();
  });

  it('loads and renders the sample with the local worker', () => {
    expect(GlobalWorkerOptions.workerSrc).toContain(
      '/assets/pdfjs/build/pdf.worker.min.mjs',
    );
    expect(getDocument).toHaveBeenCalledWith(
      expect.objectContaining({ data: expect.any(Uint8Array) }),
    );
    expect(render).toHaveBeenCalled();
    const paginator = fixture.debugElement.query(
      By.directive(BmbPaginatorComponent),
    ).componentInstance;
    expect(paginator.totalItems()).toBe(2);
    expect(paginator.itemsPerPage()).toBe(1);
    expect(paginator.currentPage()).toBe(1);
    expect(fixture.nativeElement.querySelector('canvas').hidden).toBe(false);
  });

  it('navigates pages and prevents out-of-range navigation', async () => {
    await fixture.componentInstance.changePage(0);
    expect(getPage).toHaveBeenCalledTimes(1);
    await fixture.componentInstance.changePage(2);
    expect(getPage).toHaveBeenLastCalledWith(2);
    await fixture.componentInstance.changePage(3);
    expect(getPage).toHaveBeenCalledTimes(2);
    expect(fixture.componentInstance.pageNumber()).toBe(2);
  });

  it('switches toolbar variants without reloading the document', () => {
    const component = fixture.componentInstance;
    component.toolbarVariant.set('basic');
    fixture.detectChanges();
    expect(
      fixture.nativeElement.querySelector('bmb-button-icon[icon="print"]'),
    ).toBeNull();
    component.toolbarVariant.set('standard');
    fixture.detectChanges();
    expect(
      fixture.nativeElement.querySelector('bmb-button-icon[icon="print"]'),
    ).not.toBeNull();
    expect(
      fixture.nativeElement.querySelector('bmb-dropdown[name="pdf-page"]'),
    ).not.toBeNull();
    component.toolbarVariant.set('full');
    fixture.detectChanges();
    expect(
      fixture.nativeElement.querySelector('bmb-dropdown[name="pdf-page"]'),
    ).not.toBeNull();
    expect(getDocument).toHaveBeenCalledTimes(1);
  });

  it('rerenders with zoom and rotation and preserves them on navigation', async () => {
    await fixture.componentInstance.setView(150, 90);
    expect(getViewport).toHaveBeenLastCalledWith({ scale: 1.5, rotation: 90 });
    await fixture.componentInstance.changePage(2);
    expect(getViewport).toHaveBeenLastCalledWith({ scale: 1.5, rotation: 90 });
    fixture.componentInstance.busy.set(true);
    await fixture.componentInstance.setView(200);
    expect(fixture.componentInstance.zoom()).toBe(150);
    fixture.componentInstance.busy.set(false);
  });

  it('downloads the original PDF bytes with a PDF filename', async () => {
    const create = jest.fn().mockReturnValue('blob:pdf-download');
    const revoke = jest.fn();
    Object.defineProperty(URL, 'createObjectURL', {
      configurable: true,
      value: create,
    });
    Object.defineProperty(URL, 'revokeObjectURL', {
      configurable: true,
      value: revoke,
    });
    const click = jest
      .spyOn(HTMLAnchorElement.prototype, 'click')
      .mockImplementation(() => {});
    await fixture.componentInstance.downloadPdf();
    expect(getData).toHaveBeenCalledTimes(1);
    expect(create).toHaveBeenCalledWith(expect.any(Blob));
    expect(click.mock.instances[0].download).toBe('PDF.js sample.pdf');
    expect(fixture.componentInstance.busy()).toBe(false);
  });

  it('initializes advanced tools only once and retains the loaded PDF across variants', async () => {
    const component = fixture.componentInstance;
    await component.setToolbarVariant('standard');
    expect(component.enhanced()).toBe(true);
    await component.setToolbarVariant('full');
    expect(PdfTools.prototype.initialize).toHaveBeenCalledTimes(1);
    component.searchText.set('Hello');
    component.runSearch();
    expect(PdfTools.prototype.search).toHaveBeenCalledWith(
      'Hello',
      false,
      false,
      false,
      false,
    );
    component.setEditor('Draw');
    expect(PdfTools.prototype.editor).toHaveBeenLastCalledWith('Draw');
    component.toggleHand();
    expect(component.handTool()).toBe(true);
    await component.setToolbarVariant('compact');
    expect(component.zoom()).toBe(100);
    expect(component.fit()).toBe('100%');
    expect(PdfTools.prototype.setDocument).toHaveBeenLastCalledWith(
      expect.anything(),
      1,
      '1',
      0,
      undefined,
    );
    fixture.detectChanges();
    const toolbar = fixture.nativeElement.querySelector('.pdf-toolbar-compact');
    expect(toolbar.querySelector('bmb-paginator')).not.toBeNull();
    expect(
      Array.from(toolbar.querySelectorAll('bmb-button-icon'), (button) =>
        (button as Element).getAttribute('icon'),
      ),
    ).toEqual([
      'rotate_left',
      'rotate_right',
      'upload_file',
      'download',
      'print',
      'undo',
      'redo',
      'delete',
      'save',
    ]);
    expect(
      Array.from(toolbar.querySelectorAll('bmb-dropdown'), (field) =>
        (field as Element).getAttribute('name'),
      ),
    ).toEqual(['pdf-editor', 'pdf-color']);
    expect(toolbar.querySelector('bmb-input')).toBeNull();
    expect(component.handTool()).toBe(false);
    expect(component.enhancedReady()).toBe(true);
    await component.setToolbarVariant('basic');
    expect(component.enhanced()).toBe(false);
    expect(getDocument).toHaveBeenCalledTimes(1);
  });

  it('shows compact thumbnails, navigates to a page, and toggles the sidebar', async () => {
    await fixture.componentInstance.setToolbarVariant('compact');
    fixture.detectChanges();
    const host: HTMLElement = fixture.nativeElement;
    const toggle = host.querySelector<HTMLButtonElement>(
      'button[aria-label="Page thumbnails"]',
    )!;
    const thumbnails = () =>
      host.querySelectorAll<HTMLButtonElement>('.pdf-thumbnail-sidebar button');
    expect(toggle.getAttribute('aria-pressed')).toBe('true');
    expect(thumbnails()).toHaveLength(2);
    expect(host.querySelector('.pdf-thumbnail-sidebar .bmb_btn-rounded')).toBeNull();
    thumbnails()[1].click();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(fixture.componentInstance.pageNumber()).toBe(2);
    expect(thumbnails()[1].getAttribute('aria-current')).toBe('page');
    toggle.click();
    fixture.detectChanges();
    expect(toggle.getAttribute('aria-pressed')).toBe('false');
    expect(thumbnails()).toHaveLength(0);
    toggle.click();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(thumbnails()).toHaveLength(2);
  });

  it('falls back to basic viewing if the viewer module cannot initialize', async () => {
    jest
      .mocked(PdfTools.prototype.initialize)
      .mockRejectedValueOnce(new Error('Module failed'));
    await fixture.componentInstance.setToolbarVariant('full');
    expect(fixture.componentInstance.enhanced()).toBe(false);
    expect(fixture.componentInstance.toolbarVariant()).toBe('basic');
    expect(fixture.componentInstance.error()).toContain(
      'Basic viewing is still available',
    );
  });

  it('draws the requested thumbnail page in Basic if advanced navigation fails', async () => {
    const component = fixture.componentInstance;
    await component.setToolbarVariant('compact');
    jest
      .mocked(PdfTools.prototype.showPage)
      .mockRejectedValueOnce(new Error('Page did not render'));

    await component.changePage(2);
    fixture.detectChanges();

    expect(component.toolbarVariant()).toBe('basic');
    expect(component.pageNumber()).toBe(2);
    expect(getPage).toHaveBeenLastCalledWith(2);
    const canvas = component.canvas().nativeElement;
    expect(canvas.closest('[hidden]')).toBeNull();
    expect(render).toHaveBeenLastCalledWith(expect.objectContaining({ canvas }));
  });

  it('keeps the Basic preview until the advanced page has finished rendering', async () => {
    let ready!: () => void;
    jest.mocked(PdfTools.prototype.setDocument).mockReturnValueOnce(
      new Promise<void>((resolve) => {
        ready = resolve;
      }),
    );
    const pending = fixture.componentInstance.setToolbarVariant('standard');
    await new Promise<void>((resolve) =>
      requestAnimationFrame(() => resolve()),
    );
    fixture.detectChanges();
    const canvas: HTMLCanvasElement =
      fixture.nativeElement.querySelector('canvas[role="img"]');
    const fallback = canvas.closest('bmb-container')!.parentElement!;
    expect(fallback.hidden).toBe(false);
    expect(fixture.componentInstance.enhancedReady()).toBe(false);
    ready();
    await pending;
    fixture.detectChanges();
    expect(fallback.hidden).toBe(true);
    expect(fixture.componentInstance.enhancedReady()).toBe(true);
  });

  it('renders the current page in Basic if switching advanced variants fails', async () => {
    const component = fixture.componentInstance;
    await component.setToolbarVariant('full');
    await component.changePage(2);
    jest
      .mocked(PdfTools.prototype.setDocument)
      .mockRejectedValueOnce(new Error('Page did not render'));

    await component.setToolbarVariant('compact');
    fixture.detectChanges();

    expect(component.toolbarVariant()).toBe('basic');
    expect(component.pageNumber()).toBe(2);
    expect(getPage).toHaveBeenLastCalledWith(2);
    expect(render).toHaveBeenLastCalledWith(
      expect.objectContaining({ canvas: component.canvas().nativeElement }),
    );
    expect(getDocument).toHaveBeenCalledTimes(1);
  });

  it('loads document properties and prevents stale panel results', async () => {
    const component = fixture.componentInstance;
    await component.showPanel('Properties');
    expect(component.documentItems()).toContainEqual({
      label: 'Title',
      detail: 'Test document',
    });
    let finish!: (metadata: { info: object }) => void;
    getMetadata.mockReturnValueOnce(
      new Promise((resolve) => {
        finish = resolve;
      }),
    );
    const pending = component.showPanel('Properties');
    await component.showPanel('None');
    finish({ info: { Title: 'Stale' } });
    await pending;
    expect(component.documentItems()).toEqual([]);
    expect(component.panelLoading()).toBe(false);
  });

  it('saves form and annotation changes through PDF.js saveDocument', async () => {
    Object.defineProperty(URL, 'createObjectURL', {
      configurable: true,
      value: jest.fn().mockReturnValue('blob:edited'),
    });
    Object.defineProperty(URL, 'revokeObjectURL', {
      configurable: true,
      value: jest.fn(),
    });
    jest
      .spyOn(HTMLAnchorElement.prototype, 'click')
      .mockImplementation(() => {});
    await fixture.componentInstance.downloadPdf(true);
    expect(saveDocument).toHaveBeenCalledTimes(1);
    expect(getData).not.toHaveBeenCalled();
  });

  it('prompts for a PDF password and submits it without reloading the file', async () => {
    let resolve!: (pdf: object) => void;
    const task = {
      promise: new Promise((done) => {
        resolve = done;
      }),
      destroy,
      onPassword: undefined as unknown as (
        update: (password: string) => void,
        reason: number,
      ) => void,
    };
    jest
      .mocked(getDocument)
      .mockReturnValueOnce(task as unknown as ReturnType<typeof getDocument>);
    const pending = fixture.componentInstance.loadSample();
    await Promise.resolve();
    await Promise.resolve();
    const update = jest.fn();
    task.onPassword(update, 1);
    expect(fixture.componentInstance.passwordRequired()).toBe(true);
    fixture.componentInstance.passwordValue.set('secret');
    fixture.componentInstance.unlockPdf();
    expect(update).toHaveBeenCalledWith('secret');
    expect(fixture.componentInstance.passwordValue()).toBe('');
    resolve({ numPages: 2, getPage });
    await pending;
    expect(fixture.componentInstance.pageNumber()).toBe(1);
  });

  it('applies preview tokens without reloading or rerendering the PDF', async () => {
    const component = fixture.componentInstance;
    component.setPreviewStyle('shadow', '5');
    component.setPreviewStyle('radius', '3');
    component.setPreviewStyle('padding', 'xl');
    component.setPreviewStyle('background', 'containers-modal');
    component.setPreviewStyle('border', 'general-contrasts-25');
    component.setPreviewStyle('width', '75%');
    fixture.detectChanges();
    const canvas: HTMLCanvasElement =
      fixture.nativeElement.querySelector('canvas');
    expect(canvas.style.boxShadow).toBe('var(--bmb-box-shadow-5)');
    expect(canvas.style.borderRadius).toBe('var(--bmb-radius-3)');
    expect(canvas.style.maxWidth).toBe('75%');
    expect(canvas.parentElement!.style.padding).toBe('var(--bmb-padding-xl)');
    expect(canvas.parentElement!.style.backgroundColor).toBe(
      'var(--containers-modal)',
    );
    expect(getDocument).toHaveBeenCalledTimes(1);
    expect(render).toHaveBeenCalledTimes(1);
    await component.changePage(2);
    expect(canvas.style.maxWidth).toBe('75%');
    component.setPreviewStyle('shadow', 'invalid');
    expect(component.previewStyles()['shadow']).toBe('5');
  });

  it('connects paginator navigation and ignores changes while rendering', async () => {
    const paginator = fixture.debugElement.query(
      By.directive(BmbPaginatorComponent),
    ).componentInstance;
    fixture.componentInstance.busy.set(true);
    paginator.pageChange.emit(2);
    expect(getPage).toHaveBeenCalledTimes(1);
    fixture.componentInstance.busy.set(false);
    paginator.pageChange.emit(2);
    await fixture.whenStable();
    fixture.detectChanges();
    expect(getPage).toHaveBeenLastCalledWith(2);
    expect(paginator.currentPage()).toBe(2);
    paginator.pageChange.emit(1);
    await fixture.whenStable();
    expect(fixture.componentInstance.pageNumber()).toBe(1);
  });

  it('opens a selected local PDF and releases the previous document', async () => {
    const input = {
      files: [
        { name: 'local.pdf', arrayBuffer: async () => new ArrayBuffer(4) },
      ],
      value: 'local.pdf',
    };
    await fixture.componentInstance.openFile({
      target: input,
    } as unknown as Event);
    expect(destroy).toHaveBeenCalledTimes(1);
    expect(fixture.componentInstance.fileName()).toBe('local.pdf');
    expect(getDocument).toHaveBeenCalledTimes(2);
    expect(input.value).toBe('');
  });

  it('shows a recoverable error for an invalid PDF', async () => {
    jest.mocked(getDocument).mockReturnValueOnce({
      promise: Promise.reject(new Error('Invalid PDF')),
      destroy,
    } as unknown as ReturnType<typeof getDocument>);
    await fixture.componentInstance.loadSample();
    fixture.detectChanges();
    expect(
      fixture.nativeElement.querySelector('[role="alert"]').textContent,
    ).toContain('Unable to display this PDF');
    expect(fixture.componentInstance.busy()).toBe(false);
    expect(fixture.componentInstance.pageNumber()).toBe(0);
    await fixture.componentInstance.loadSample();
    expect(fixture.componentInstance.pageNumber()).toBe(1);
    expect(fixture.componentInstance.error()).toBe('');
  });

  it('cancels rendering and destroys the loading task on teardown', () => {
    fixture.destroy();
    expect(cancel).toHaveBeenCalledTimes(1);
    expect(destroy).toHaveBeenCalledTimes(1);
  });

  it('prints every page in an isolated document and cleans up after the dialog', async () => {
    const component = fixture.componentInstance;
    const printing = component.printPdf();
    const frame = document.querySelector(
      'iframe[title="PDF print preview"]',
    ) as HTMLIFrameElement;
    const printWindow = frame.contentWindow!;
    jest
      .spyOn(
        Object.getPrototypeOf(frame.contentDocument!.createElement('canvas')),
        'getContext',
      )
      .mockReturnValue({} as CanvasRenderingContext2D);
    const print = jest.spyOn(printWindow, 'print').mockImplementation(() => {});
    jest.spyOn(printWindow, 'focus').mockImplementation(() => {});
    printWindow.requestAnimationFrame = (callback) => {
      callback(0);
      return 0;
    };
    await component.printPdf();
    await component.changePage(2);
    await printing;
    expect(getPage.mock.calls.map(([page]) => page)).toEqual([1, 1, 2]);
    expect(frame.contentDocument!.querySelectorAll('canvas')).toHaveLength(2);
    expect(frame.contentDocument!.querySelector('bmb-paginator')).toBeNull();
    expect(render).toHaveBeenLastCalledWith(
      expect.objectContaining({
        intent: 'print',
        background: 'rgb(255,255,255)',
      }),
    );
    expect(print).toHaveBeenCalledTimes(1);
    expect(component.pageNumber()).toBe(1);
    printWindow.dispatchEvent(new Event('afterprint'));
    expect(frame.isConnected).toBe(false);
    expect(component.printing()).toBe(false);
  });

  it('removes the print frame and allows retry when print rendering fails', async () => {
    getPage.mockRejectedValueOnce(new Error('Print failed'));
    await fixture.componentInstance.printPdf();
    expect(fixture.componentInstance.printing()).toBe(false);
    expect(fixture.componentInstance.error()).toContain('Unable to prepare');
    expect(
      document.querySelector('iframe[title="PDF print preview"]'),
    ).toBeNull();
  });

  it('cancels an active print render when the component is destroyed', async () => {
    let finish!: () => void;
    render.mockReturnValueOnce({
      promise: new Promise<void>((resolve) => {
        finish = resolve;
      }),
      cancel,
    });
    const printing = fixture.componentInstance.printPdf();
    const frame = document.querySelector(
      'iframe[title="PDF print preview"]',
    ) as HTMLIFrameElement;
    jest
      .spyOn(
        Object.getPrototypeOf(frame.contentDocument!.createElement('canvas')),
        'getContext',
      )
      .mockReturnValue({} as CanvasRenderingContext2D);
    while (render.mock.calls.length < 2) await Promise.resolve();
    fixture.destroy();
    finish();
    await printing;
    expect(
      document.querySelector('iframe[title="PDF print preview"]'),
    ).toBeNull();
    expect(cancel).toHaveBeenCalledTimes(2);
  });
});
