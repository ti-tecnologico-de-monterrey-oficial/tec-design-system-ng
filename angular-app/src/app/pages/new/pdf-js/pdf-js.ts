import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import {
  getDocument,
  GlobalWorkerOptions,
  type PDFDocumentLoadingTask,
  type PDFDocumentProxy,
  type RenderTask,
} from 'pdfjs-dist';
import { createDemoPdf } from './sample-pdf';

@Component({
  selector: 'app-pdf-js',
  templateUrl: './pdf-js.html',
  styleUrl: './pdf-js.scss',
})
export class PdfJs implements AfterViewInit, OnDestroy {
  private readonly host = inject(ElementRef<HTMLElement>);
  readonly canvas =
    viewChild.required<ElementRef<HTMLCanvasElement>>('pdfCanvas');
  readonly busy = signal(false);
  readonly error = signal('');
  readonly pageNumber = signal(0);
  readonly pageCount = signal(0);
  readonly fileName = signal('PDF.js sample');
  private document?: PDFDocumentProxy;
  private loadingTask?: PDFDocumentLoadingTask;
  private renderTask?: RenderTask;
  private destroyed = false;

  ngAfterViewInit(): void {
    GlobalWorkerOptions.workerSrc = this.assetUrl('build/pdf.worker.min.mjs');
    void this.loadSample();
  }

  private assetUrl(path: string): string {
    return new URL(
      `assets/pdfjs/${path}`,
      this.host.nativeElement.ownerDocument.baseURI,
    ).href;
  }

  async loadSample(): Promise<void> {
    if (this.busy()) return;
    await this.loadPdf(createDemoPdf(), 'PDF.js sample');
  }

  async openFile(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file || this.busy()) return;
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

  private async loadPdf(data: Uint8Array, name: string): Promise<void> {
    this.busy.set(true);
    this.error.set('');
    this.pageNumber.set(0);
    this.pageCount.set(0);
    this.fileName.set(name);
    try {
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
      this.document = await this.loadingTask.promise;
      if (this.destroyed) return;
      this.pageCount.set(this.document.numPages);
      await this.renderPage(1);
    } catch {
      if (!this.destroyed)
        this.error.set(
          'Unable to display this PDF. Choose a valid, unprotected PDF and try again.',
        );
    } finally {
      if (!this.destroyed) this.busy.set(false);
    }
  }

  async changePage(delta: number): Promise<void> {
    const next = this.pageNumber() + delta;
    if (this.busy() || next < 1 || next > this.pageCount()) return;
    this.busy.set(true);
    this.error.set('');
    try {
      await this.renderPage(next);
    } catch {
      if (!this.destroyed)
        this.error.set('Unable to render this page. Please try again.');
    } finally {
      if (!this.destroyed) this.busy.set(false);
    }
  }

  private async renderPage(number: number): Promise<void> {
    if (!this.document) return;
    const page = await this.document.getPage(number);
    if (this.destroyed) return;
    const canvas = this.canvas().nativeElement;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Canvas is unavailable');
    const viewport = page.getViewport({ scale: 1.25 });
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(viewport.width * ratio);
    canvas.height = Math.floor(viewport.height * ratio);
    canvas.style.width = `${viewport.width}px`;
    this.renderTask = page.render({
      canvas,
      canvasContext: context,
      viewport,
      transform: [ratio, 0, 0, ratio, 0, 0],
    });
    await this.renderTask.promise;
    if (!this.destroyed) this.pageNumber.set(number);
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.renderTask?.cancel();
    void this.loadingTask?.destroy();
  }
}
