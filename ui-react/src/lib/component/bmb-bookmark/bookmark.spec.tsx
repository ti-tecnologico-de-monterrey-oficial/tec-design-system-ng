import { fireEvent, render, screen } from '@testing-library/react';
import { BmbBookmark } from './index';
import { BmbTranslateProvider } from '../../context/bmb-translate';

describe('BmbBookmark', () => {
  it('renders inactive and toggles the active state without propagating the click', () => {
    const onParentClick = jest.fn();
    const onIsActiveChange = jest.fn();
    const { container } = render(
      <div onClick={onParentClick}>
        <BmbBookmark onIsActiveChange={onIsActiveChange} />
      </div>,
    );
    const button = screen.getByRole('button', { name: 'Marcador' });
    const bookmark = container.querySelector('.bmb_bookmark');

    expect(button.getAttribute('aria-pressed')).toBe('false');
    expect(bookmark?.classList.contains('active')).toBe(false);
    fireEvent.click(button);
    expect(button.getAttribute('aria-pressed')).toBe('true');
    expect(bookmark?.classList.contains('active')).toBe(true);
    expect(onIsActiveChange).toHaveBeenLastCalledWith(true);
    fireEvent.click(button);
    expect(button.getAttribute('aria-pressed')).toBe('false');
    expect(onIsActiveChange).toHaveBeenLastCalledWith(false);
    expect(onParentClick).not.toHaveBeenCalled();
  });

  it('renders the controlled value and requests a change', () => {
    const onIsActiveChange = jest.fn();
    const { rerender } = render(<BmbBookmark isActive onIsActiveChange={onIsActiveChange} />);
    const button = screen.getByRole('button', { name: 'Marcador' });
    expect(button.getAttribute('aria-pressed')).toBe('true');
    fireEvent.click(button);
    expect(onIsActiveChange).toHaveBeenCalledWith(false);
    expect(button.getAttribute('aria-pressed')).toBe('true');
    rerender(<BmbBookmark isActive={false} onIsActiveChange={onIsActiveChange} />);
    expect(button.getAttribute('aria-pressed')).toBe('false');
  });

  it('uses the configured translation for the accessible label and tooltip', () => {
    const originalFetch = globalThis.fetch;
    globalThis.fetch = jest.fn().mockResolvedValue({ ok: false });
    try {
      render(
        <BmbTranslateProvider
          defaultLanguage="en"
          dictionaries={{ en: { bookmark: { bookmark: 'Bookmark' } } }}
        >
          <BmbBookmark />
        </BmbTranslateProvider>,
      );
      expect(screen.getByRole('button', { name: 'Bookmark' }).getAttribute('title')).toBe('Bookmark');
    } finally {
      globalThis.fetch = originalFetch;
    }
  });

  it('falls back to the current language while dictionaries load', () => {
    const originalFetch = globalThis.fetch;
    globalThis.fetch = jest.fn().mockResolvedValue({ ok: false });
    try {
      render(
        <BmbTranslateProvider defaultLanguage="en">
          <BmbBookmark />
        </BmbTranslateProvider>,
      );
      expect(screen.getByRole('button', { name: 'Bookmark' }).getAttribute('title')).toBe('Bookmark');
    } finally {
      globalThis.fetch = originalFetch;
    }
  });
});
