import { FormControl, ValidationErrors, ValidatorFn } from '@angular/forms';
import { IBmbInputError } from '../types/input';
export const BROKEN_IMAGE = 'assets/images/empty-state/broken-image.jpg';

export const hasTextOverflow = (
  element: HTMLElement | null | undefined,
): boolean =>
  !!element &&
  element.clientWidth > 0 &&
  (element.scrollWidth > element.clientWidth ||
    element.scrollHeight > element.clientHeight);

export const isExternalLink = (link: string): boolean => {
  // Match URL parsing for whitespace, scheme casing and network-path references.
  const normalized = link.trim().replace(/[\t\n\r]/g, '');
  return /^(?:https?:|mailto:|tel:|app:|#|[\\/]{2})/i.test(normalized);
};

export const orderDayNames = (
  days: (string | undefined)[],
): (string | undefined)[] => {
  const lastElement: string | undefined = days.pop();
  days.unshift(lastElement);
  return days;
};

export const isImage = (url: string): boolean => {
  const regx = /\.|\//gm;
  return regx.test(url);
};

export const handleImageNotFoundError = (
  imageName: string,
  event: Event,
): void => {
  const target = event.target as HTMLImageElement | null;
  const fallback = BROKEN_IMAGE;

  if (target && target.tagName === 'IMG') {
    if (!target.src.includes('broken-image.jpg')) {
      target.onerror = null;
      const parentElement = target.parentElement as HTMLImageElement;

      if (
        parentElement &&
        parentElement?.childElementCount &&
        parentElement?.firstElementChild?.tagName === 'SOURCE'
      ) {
        Array.from(parentElement.children).forEach((element) => {
          element.setAttribute('srcset', fallback);
          if (element.hasAttribute('src')) {
            element.setAttribute('src', fallback);
          }
        });
      } else {
        target.setAttribute('src', fallback);
        if (target.hasAttribute('srcset')) {
          target.setAttribute('srcset', fallback);
        }
      }
    }
  }

  console.error('Image not found error:', imageName);
};

export const getListingOnOneLine = (
  elements: string[],
  template = '',
): string => {
  let listingOnOneLine = '';
  elements.forEach((element, index) => {
    listingOnOneLine += `${template ? template.replaceAll('[__]', element) : element}`;
    listingOnOneLine +=
      index == elements.length - 2
        ? ' and '
        : elements.length > 1 && index < elements.length - 1
          ? ', '
          : '';
  });

  return listingOnOneLine;
};

export const buildErrorMessage = (inputs: string[]): string => {
  let elements = '';

  elements = getListingOnOneLine(inputs);

  if (inputs.length) {
    return `"${elements}" input${inputs.length > 1 ? 's' : ''} ${inputs.length > 1 ? 'are' : 'is'}`;
  }

  return elements;
};

export const buildMaxElementsErrorMessage = (maxElements: number): string => {
  return `Remember that, according to the guidelines, a maximum of ${maxElements} items will be displayed; in this case, any items beyond that limit are discarded.`;
};

export const getPositionClass = (
  className: string,
  labelPosition: string,
): string => {
  if (labelPosition) return `${className}-${labelPosition}`;
  return '';
};

export const getUUID = (): string => {
  return globalThis.crypto.randomUUID();
};

export const isErrorMessageSet = (
  errorMessage: string | IBmbInputError,
): boolean => {
  return !!errorMessage && typeof errorMessage !== 'string';
};

export const getCustomValidation = (
  customValidation: ValidatorFn,
  formControl: FormControl,
): ValidationErrors | null => {
  if (typeof customValidation === 'function') {
    return customValidation(formControl);
  }
  return null;
};

export const getCustomValidationMessage = (
  result: ValidationErrors | null,
  errorMessage: string | IBmbInputError,
): string => {
  if (!!result && typeof result === 'object' && !!result['customValidation']) {
    const errorMessages = errorMessage as IBmbInputError;

    return isErrorMessageSet(errorMessage)
      ? errorMessages.customValidation || ''
      : '';
  }

  return '';
};

export const getMobileResolutionSize = (isMobile = true): string => {
  if (isMobile) return '(max-width: 1000px)';
  return '(min-width: 1001px)';
};

export const forbidTagsAndAttributes = {
  FORBID_TAGS: [
    'script',
    'style',
    'iframe',
    'object',
    'embed',
    'base',
    'meta',
    'form',
  ],
  FORBID_ATTR: [
    'style',
    'onerror',
    'onclick',
    'onkeyup',
    'onload',
    'onmouseover',
    'onfocus',
    'onkeydown',
    'onchange',
    'onblur',
    'onsubmit',
  ],
};

export const getRGBColorKeyValue = (color: string): Record<string, string> => {
  const newColor =
    color.includes('mitec') ||
    color === 'black-tint' ||
    color === 'black-light' ||
    color === 'black-min' ||
    color === 'white-tint' ||
    color === 'white-light' ||
    color === 'white-min'
      ? `var(--${color})`
      : `rgb(var(--${color}))`;
  return {
    'background-color': newColor,
  };
};
