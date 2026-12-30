import { isExternalLink } from '../utils';

const allowedProtocols = new Set([
  'http:',
  'https:',
  'mailto:',
  'tel:',
  'app:',
]);

export function isAllowedLink(link: string): boolean {
  if (!link.trim()) return false;
  try {
    // Resolve relative routes without depending on a browser during SSR.
    return allowedProtocols.has(
      new URL(link, 'https://example.invalid/').protocol,
    );
  } catch {
    return false;
  }
}

export const isButtonExternalLink = (link: string): boolean => {
  return (!!link && isExternalLink(link)) || false;
};

export const isButton = (isLink: boolean): boolean => {
  return !isLink;
};
