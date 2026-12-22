import { setupZoneTestEnv } from 'jest-preset-angular/setup-env/zone';

setupZoneTestEnv();

// IconService descarga los SVG con fetch, que jsdom no incluye.
globalThis.fetch = jest.fn().mockResolvedValue({
  ok: true,
  status: 200,
  text: () => Promise.resolve('<svg></svg>'),
}) as unknown as typeof fetch;

// El acordeón observa su contenido con ResizeObserver, que jsdom no incluye.
class ResizeObserverMock {
  constructor(_callback: ResizeObserverCallback) {}
  unobserve(): void {}
  disconnect(): void {}
}

// jsdom no implementa la propiedad loading de HTMLImageElement.
if (!('loading' in HTMLImageElement.prototype)) {
  Object.defineProperty(HTMLImageElement.prototype, 'loading', {
    configurable: true,
    writable: true,
    value: 'eager',
  });
}
