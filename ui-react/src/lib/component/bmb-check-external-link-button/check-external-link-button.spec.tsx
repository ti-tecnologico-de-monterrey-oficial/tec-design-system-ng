import { fireEvent, render, screen } from '@testing-library/react';
import { BmbCheckExternalLinkButton } from './index';

describe('BmbCheckExternalLinkButton', () => {
  it.each(['javascript:void(0)', 'data:text/plain,hello', 'https://[', '   '])(
    'removes navigation for invalid or unsupported destination %s',
    (link) => {
      render(
        <BmbCheckExternalLinkButton link={link}>
          Open
        </BmbCheckExternalLinkButton>,
      );
      const anchor = screen.getByRole('link');
      expect(anchor.hasAttribute('href')).toBe(false);
      expect(anchor.hasAttribute('target')).toBe(false);
      expect(anchor.getAttribute('aria-disabled')).toBe('true');
    },
  );

  it.each([
    'http://example.com',
    '#section',
    'mailto:a@example.com',
    'tel:123',
    'app://home',
    '../help',
  ])('preserves the supported destination %s', (link) => {
    render(
      <BmbCheckExternalLinkButton link={link}>Open</BmbCheckExternalLinkButton>,
    );
    expect(screen.getByRole('link').getAttribute('href')).toBe(link);
  });
  it('dispatches button events and stops click and press propagation', () => {
    const buttonClick = jest.fn();
    const buttonPress = jest.fn();
    const buttonKeyPress = jest.fn();
    const parentClick = jest.fn();
    render(
      <div onClick={parentClick} onMouseDown={parentClick}>
        <BmbCheckExternalLinkButton
          buttonName="Open"
          buttonClick={buttonClick}
          buttonPress={buttonPress}
          buttonKeyPress={buttonKeyPress}
        />
      </div>,
    );
    const button = screen.getByRole('button', { name: 'Open' });
    fireEvent.mouseDown(button);
    fireEvent.keyDown(button, { key: 'Tab' });
    fireEvent.keyDown(button, { key: 'Enter' });
    fireEvent.click(button);
    expect(buttonClick).toHaveBeenCalledTimes(1);
    expect(buttonPress).toHaveBeenCalledTimes(1);
    expect(buttonKeyPress).toHaveBeenCalledTimes(1);
    expect(parentClick).not.toHaveBeenCalled();
  });

  it('disables the native button', () => {
    render(<BmbCheckExternalLinkButton disabled />);
    expect((screen.getByRole('button') as HTMLButtonElement).disabled).toBe(
      true,
    );
  });

  it('preserves external link attributes and uses native routing for internal links', () => {
    const { rerender } = render(
      <BmbCheckExternalLinkButton link="https://example.com/">
        Open
      </BmbCheckExternalLinkButton>,
    );
    expect(screen.getByRole('link').getAttribute('target')).toBe('_blank');
    expect(screen.getByRole('link').getAttribute('rel')).toBe(
      'noopener noreferrer',
    );

    rerender(
      <BmbCheckExternalLinkButton link="/internal">
        Open
      </BmbCheckExternalLinkButton>,
    );
    expect(screen.getByRole('link').getAttribute('href')).toBe('/internal');
    expect(screen.getByRole('link').hasAttribute('target')).toBe(false);
  });
});
