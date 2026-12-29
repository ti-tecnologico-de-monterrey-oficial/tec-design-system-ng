import { render, screen } from '@testing-library/react';
import { BmbTextLink } from './BmbTextLin';

jest.mock('../bmb-icon/icon-loader', () => ({
  loadIconSvg: jest.fn().mockResolvedValue(''),
}));

describe('BmbTextLink', () => {
  it('renders the default external link and right icon with matching IDs', () => {
    const { container } = render(
      <BmbTextLink link="https://tec.mx" textLink="Tec" testId="tec" />,
    );
    const link = screen.getByRole('link', { name: 'Tec' });
    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.getAttribute('rel')).toBe('noopener noreferrer');
    expect(
      container.firstElementChild?.getAttribute('data-automation-id'),
    ).toBe('tec');
    expect(screen.getByTestId('tec').className).toBe(
      'bmb_text-link-item icon reverse',
    );
    expect(link.querySelector('[data-automation-id="tec-icon"]')).toBeTruthy();
  });

  it('preserves the generated ID and text order across style changes', () => {
    const { container, rerender } = render(
      <BmbTextLink link="/profile" textLink="My " iconPosition="left" disabled>
        <strong>profile</strong>
      </BmbTextLink>,
    );
    const root = container.firstElementChild!;
    const id = root.getAttribute('data-automation-id')!;
    expect(id).toBeTruthy();
    expect(root.classList.contains('disabled')).toBe(true);
    expect(screen.getByTestId(id).className).toBe('bmb_text-link-item icon');
    const link = screen.getByRole('link', { name: 'My profile' });
    expect(link.hasAttribute('href')).toBe(false);
    expect(link.getAttribute('aria-disabled')).toBe('true');
    link.focus();
    expect(document.activeElement).not.toBe(link);
    expect(link.hasAttribute('target')).toBe(false);
    rerender(
      <BmbTextLink link="/profile" textLinkStyle="underlined">
        Profile
      </BmbTextLink>,
    );
    expect(screen.getByTestId(id).className).toBe('bmb_text-link-item');
    expect(root.querySelector('.bmb_text-link-icon')).toBeNull();
    expect(root.classList.contains('disabled')).toBe(false);
    expect(screen.getByRole('link').getAttribute('href')).toBe('/profile');
  });

  it('only generates a UUID when the explicit ID is removed', () => {
    const uuid = jest.spyOn(globalThis.crypto, 'randomUUID');
    try {
      const { rerender } = render(
        <BmbTextLink link="/" testId="home" icon="" />,
      );
      expect(uuid).not.toHaveBeenCalled();
      rerender(<BmbTextLink link="/" icon="" />);
      expect(uuid).toHaveBeenCalledTimes(1);
    } finally {
      uuid.mockRestore();
    }
  });

  it('disables the native fallback button for an empty destination', () => {
    render(<BmbTextLink link="" disabled icon="" />);
    expect(screen.getByRole('button').hasAttribute('disabled')).toBe(true);
  });

  it('keeps an accessible name for icon-only links', () => {
    render(
      <BmbTextLink link="/" icon="home">
        {false}
      </BmbTextLink>,
    );
    expect(screen.getByRole('link', { name: 'home' })).toBeTruthy();
  });

  it('supports an empty icon and an explicit target', () => {
    render(
      <BmbTextLink link="https://tec.mx" icon="" target="_self">
        Tec
      </BmbTextLink>,
    );
    const link = screen.getByRole('link');
    expect(link.getAttribute('target')).toBe('_self');
    expect(link.querySelector('.bmb_text-link-icon')).toBeNull();
  });
});
