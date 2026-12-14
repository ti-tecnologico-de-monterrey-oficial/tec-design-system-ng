import { DOCUMENT, inject, Injectable } from '@angular/core';

export const PUBLISHED_PACKAGE = '@ti-tecnologico-de-monterrey-oficial/ds-ng';

const WORKSPACE_IMPORT = /from 'ui-angular'/g;
const WINDOWS_LINE_ENDING = /\r\n/g;

export function toPublishedSource(source: string): string {
  return source
    .replace(WINDOWS_LINE_ENDING, '\n')
    .replace(WORKSPACE_IMPORT, `from '${PUBLISHED_PACKAGE}'`);
}

@Injectable({ providedIn: 'root' })
export class CodeExport {
  private readonly document = inject(DOCUMENT);

  async copy(source: string): Promise<boolean> {
    try {
      await this.document.defaultView?.navigator.clipboard.writeText(
        toPublishedSource(source),
      );
      return true;
    } catch {
      return false;
    }
  }

  download(fileName: string, source: string): void {
    const blob = new Blob([toPublishedSource(source)], {
      type: 'text/typescript',
    });
    const url = URL.createObjectURL(blob);
    const link = this.document.createElement('a');
    link.href = url;
    link.download = fileName;
    link.click();
    URL.revokeObjectURL(url);
  }
}
