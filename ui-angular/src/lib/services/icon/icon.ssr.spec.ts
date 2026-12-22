import { PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { BmbIconService } from './icon.service';

it('skips icon requests during server rendering', async () => {
  TestBed.configureTestingModule({
    providers: [{ provide: PLATFORM_ID, useValue: 'server' }],
  });
  const original = globalThis.fetch;
  globalThis.fetch = jest.fn();
  try {
    expect(
      await TestBed.inject(BmbIconService).loadIconSvg('info', true),
    ).toBeNull();
    expect(globalThis.fetch).not.toHaveBeenCalled();
  } finally {
    globalThis.fetch = original;
  }
});
