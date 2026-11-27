import { setupZoneTestEnv } from 'jest-preset-angular/setup-env/zone';

setupZoneTestEnv();

// IconService descarga los SVG con fetch, que jsdom no incluye.
globalThis.fetch = jest.fn().mockResolvedValue({
  ok: true,
  status: 200,
  text: () => Promise.resolve('<svg></svg>'),
}) as unknown as typeof fetch;
