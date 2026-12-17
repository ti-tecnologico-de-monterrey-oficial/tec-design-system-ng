import { sanitizeContent } from '../../_shared/logic/sanitizeContent';

const cache = new Map<string, Promise<string>>();

export function loadIconSvg(name: string) {
  const key = name.trim().replace(/\s+/g, '_').toLowerCase();
  if (!/^[a-z0-9_-]+$/.test(key)) return Promise.resolve('');
  const cached = cache.get(key);
  if (cached) return cached;

  const request = fetch(`/assets/icons/material-rounded/${key}-fill.svg`)
    .then((response) => (response.ok ? response.text() : ''))
    .then((svg) => (/^\s*<svg[\s>]/i.test(svg) ? sanitizeContent(svg) : ''))
    .catch(() => '')
    .then((svg) => {
      if (!svg) cache.delete(key);
      return svg;
    });
  cache.set(key, request);
  return request;
}
