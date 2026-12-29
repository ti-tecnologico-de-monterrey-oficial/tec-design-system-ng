import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { BmbActionIcon } from './action-icon';

describe('BmbActionIcon', () => {
  const original = globalThis.fetch;
  beforeEach(() => {
    globalThis.fetch = jest
      .fn()
      .mockResolvedValue({ ok: true, text: async () => '<svg><path/></svg>' });
  });
  const icons = { icon: 'bmb_android', toggleIconActive: 'bmb_apple' };
  it('emits native events and toggles before click', () => {
    const calls: unknown[] = [];
    render(
      <BmbActionIcon
        {...icons}
        idElement="toggle"
        buttonPress={(e) => calls.push(e)}
        buttonClick={(e) => calls.push(e)}
        isToggleActiveChange={(v) => calls.push(v)}
      />,
    );
    const button = screen.getByRole('button', { name: icons.icon });
    expect(button.id).toBe('toggle');
    expect(screen.getByTestId('action-icon-button').contains(button)).toBe(
      true,
    );
    expect(
      button.querySelector('.bmb_action-icon-icon-toggle_icon'),
    ).toBeTruthy();
    fireEvent.mouseDown(button);
    fireEvent.click(button);
    expect(calls).toEqual([
      expect.any(MouseEvent),
      true,
      expect.any(MouseEvent),
    ]);
    expect(button.getAttribute('name')).toBe(icons.toggleIconActive);
    fireEvent.click(button);
    expect(calls[3]).toBe(false);
  });
  it('respects controlled updates, disabled state and accent opt-out', () => {
    const change = jest.fn();
    const props = {
      ...icons,
      isToggleActiveChange: change,
      isAccentColor: false,
    };
    const { rerender } = render(
      <BmbActionIcon {...props} isToggleActive disabled />,
    );
    const button = screen.getByRole('button');
    fireEvent.click(button);
    expect(change).not.toHaveBeenCalled();
    rerender(<BmbActionIcon {...props} isToggleActive />);
    fireEvent.click(button);
    expect(change).toHaveBeenCalledWith(false);
    expect(button.getAttribute('name')).toBe(icons.toggleIconActive);
    expect(
      button.querySelector('.bmb_action-icon-icon-toggle_icon'),
    ).toBeNull();
    rerender(<BmbActionIcon {...props} isToggleActive={false} />);
    expect(button.getAttribute('name')).toBe(icons.icon);
  });
  it('uses the current icon name unless tooltip text is supplied', () => {
    const { rerender } = render(<BmbActionIcon {...icons} />);
    fireEvent.pointerOver(screen.getByRole('button'));
    expect(screen.getByRole('tooltip').textContent).toBe(icons.icon);
    fireEvent.click(screen.getByRole('button'));
    expect(screen.getByRole('tooltip').textContent).toBe(
      icons.toggleIconActive,
    );
    rerender(<BmbActionIcon {...icons} tooltipText="Custom" />);
    expect(screen.getByRole('tooltip').textContent).toBe('Custom');
  });
  it('uses image alt and forwards failures once', () => {
    const error = jest.fn();
    render(
      <BmbActionIcon icon="/logo.png" alt="Logo" imageNotFoundError={error} />,
    );
    const image = screen.getByAltText('Logo');
    fireEvent.pointerOver(image);
    expect(screen.getByRole('tooltip').textContent).toBe('Logo');
    fireEvent.error(image);
    fireEvent.error(image);
    expect(error).toHaveBeenCalledTimes(1);
  });
  it('projects SVG and falls back to the icon without children', () => {
    const { rerender } = render(
      <BmbActionIcon icon="bmb_android" isSVGTemplate>
        <svg aria-hidden="true">
          <circle />
        </svg>
      </BmbActionIcon>,
    );
    expect(screen.getByRole('button').querySelector('circle')).toBeTruthy();
    rerender(<BmbActionIcon icon="bmb_android" isSVGTemplate />);
    expect(screen.getByRole('button').querySelector('path')).toBeTruthy();
  });
  it.each(['/settings', 'https://tec.mx'])(
    'names the link to %s',
    async (link) => {
      const props = { icon: 'settings', link };
      const { rerender } = render(<BmbActionIcon {...props} />);
      expect(
        await screen.findByRole('link', { name: 'settings' }),
      ).toBeTruthy();

      rerender(<BmbActionIcon {...props} alt="Preferences" />);
      expect(screen.getByRole('link', { name: 'Preferences' })).toBeTruthy();

      rerender(
        <BmbActionIcon
          {...props}
          alt="Preferences"
          tooltipText="Open settings"
        />,
      );
      expect(screen.getByRole('link', { name: 'Open settings' })).toBeTruthy();
    },
  );

  it.each([
    'HTTPS://tec.mx',
    '//tec.mx',
    '  https://tec.mx  ',
    'MAILTO:a@tec.mx',
  ])('preserves external navigation attributes for %s', (link) => {
    render(<BmbActionIcon icon="bmb_android" link={link} target="_self" />);
    const anchor = screen.getByRole('link');
    expect(anchor.getAttribute('href')).toBe(link);
    expect(anchor.getAttribute('target')).toBe('_self');
    expect(anchor.getAttribute('rel')).toBe('noopener noreferrer');
  });

  it('uses exact internal links and secure external links', () => {
    const { rerender } = render(
      <BmbActionIcon icon="bmb_android" link="/" testId="internal" />,
    );
    expect(
      screen.getByTestId('internal').querySelector('a.bmb-active-link'),
    ).toBeTruthy();
    rerender(<BmbActionIcon icon="bmb_android" link="/other" />);
    expect(screen.getByRole('link').classList.contains('bmb-active-link')).toBe(
      false,
    );
    rerender(
      <BmbActionIcon icon="bmb_android" link="https://tec.mx" target="_self" />,
    );
    const link = screen.getByRole('link');
    expect(link.getAttribute('target')).toBe('_self');
    expect(link.getAttribute('rel')).toBe('noopener noreferrer');
  });
  it('keeps filled icons, sizing and counters without toggling', async () => {
    const change = jest.fn();
    render(
      <BmbActionIcon
        icon="mail"
        iconSize={28}
        isFill={false}
        dotNotification={3}
        isToggleActiveChange={change}
      />,
    );
    const button = screen.getByRole('button');
    await waitFor(() => expect(button.querySelector('svg')).toBeTruthy());
    expect(globalThis.fetch).toHaveBeenCalledWith(
      '/assets/icons/material-rounded/mail-fill.svg',
    );
    expect(
      button.querySelector<HTMLElement>('.bmb_icon-svg')?.style.width,
    ).toBe('28px');
    expect(screen.getByText('3')).toBeTruthy();
    fireEvent.click(button);
    expect(change).not.toHaveBeenCalled();
  });
  it('blocks disabled internal links and unsupported protocols', () => {
    const { rerender } = render(
      <BmbActionIcon icon="bmb_android" link="/" disabled />,
    );
    expect(screen.getByRole('link').hasAttribute('href')).toBe(false);
    rerender(<BmbActionIcon icon="bmb_android" link="data:text/plain,hello" />);
    expect(screen.getByRole('link').hasAttribute('href')).toBe(false);
  });
  afterEach(() => {
    globalThis.fetch = original;
  });
});
