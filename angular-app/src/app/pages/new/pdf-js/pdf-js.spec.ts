import { ComponentFixture, TestBed } from '@angular/core/testing';
import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist';
import { PdfJs } from './pdf-js';

jest.mock('pdfjs-dist', () => ({
  getDocument: jest.fn(),
  GlobalWorkerOptions: { workerSrc: '' },
}));

describe('PdfJs', () => {
  let fixture: ComponentFixture<PdfJs>;
  const cancel = jest.fn();
  const destroy = jest.fn().mockResolvedValue(undefined);
  const render = jest.fn();
  const getPage = jest.fn();

  beforeEach(async () => {
    jest.clearAllMocks();
    render.mockReturnValue({ promise: Promise.resolve(), cancel });
    getPage.mockResolvedValue({
      getViewport: () => ({ width: 612, height: 792 }),
      render,
    });
    jest.mocked(getDocument).mockReturnValue({
      promise: Promise.resolve({ numPages: 2, getPage }),
      destroy,
    } as unknown as ReturnType<typeof getDocument>);
    jest
      .spyOn(HTMLCanvasElement.prototype, 'getContext')
      .mockReturnValue({} as CanvasRenderingContext2D);
    await TestBed.configureTestingModule({
      imports: [PdfJs],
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
    expect(fixture.nativeElement.textContent).toContain('Page 1 of 2');
    expect(fixture.nativeElement.querySelector('canvas').hidden).toBe(false);
  });

  it('navigates pages and prevents out-of-range navigation', async () => {
    await fixture.componentInstance.changePage(-1);
    expect(getPage).toHaveBeenCalledTimes(1);
    await fixture.componentInstance.changePage(1);
    expect(getPage).toHaveBeenLastCalledWith(2);
    await fixture.componentInstance.changePage(1);
    expect(getPage).toHaveBeenCalledTimes(2);
    expect(fixture.componentInstance.pageNumber()).toBe(2);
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
});
