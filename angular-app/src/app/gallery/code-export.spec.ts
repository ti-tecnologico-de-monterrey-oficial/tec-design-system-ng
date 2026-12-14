import { TestBed } from '@angular/core/testing';
import { CodeExport, PUBLISHED_PACKAGE, toPublishedSource } from './code-export';

const WORKSPACE_SOURCE =
  "import { BmbButtonDirective } from 'ui-angular';\r\nexport class Example {}\r\n";

describe('toPublishedSource', () => {
  it('should import from the published package and use unix line endings', () => {
    expect(toPublishedSource(WORKSPACE_SOURCE)).toBe(
      `import { BmbButtonDirective } from '${PUBLISHED_PACKAGE}';\nexport class Example {}\n`,
    );
  });
});

describe('CodeExport', () => {
  let codeExport: CodeExport;

  beforeEach(() => {
    codeExport = TestBed.inject(CodeExport);
  });

  it('should copy the published source to the clipboard', async () => {
    const writeText = jest.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });

    await expect(codeExport.copy(WORKSPACE_SOURCE)).resolves.toBe(true);
    expect(writeText).toHaveBeenCalledWith(toPublishedSource(WORKSPACE_SOURCE));
  });

  it('should report a failed copy', async () => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: jest.fn().mockRejectedValue(new Error('denied')) },
    });

    await expect(codeExport.copy(WORKSPACE_SOURCE)).resolves.toBe(false);
  });

  it('should download the published source with the example file name', () => {
    const createObjectURL = jest.fn().mockReturnValue('blob:example');
    const revokeObjectURL = jest.fn();
    Object.assign(URL, { createObjectURL, revokeObjectURL });
    const click = jest
      .spyOn(HTMLAnchorElement.prototype, 'click')
      .mockImplementation();

    codeExport.download('example.ts', WORKSPACE_SOURCE);

    const blob = createObjectURL.mock.calls[0][0] as Blob;
    expect(blob.type).toBe('text/typescript');
    expect(click).toHaveBeenCalled();
    expect(revokeObjectURL).toHaveBeenCalledWith('blob:example');
  });
});
