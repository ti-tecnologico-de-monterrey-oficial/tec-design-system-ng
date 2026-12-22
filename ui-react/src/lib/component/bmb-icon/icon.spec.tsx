import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { BmbIcon } from './index';
import { BmbCustomIconList } from '../../_shared/types/components/icon';

describe('BmbIcon', () => {
  const original = globalThis.fetch;
  afterEach(() => {
    globalThis.fetch = original;
  });
  it('normalizes and caches Material icons, sanitizes SVG and displays a counter', async () => {
    globalThis.fetch = jest.fn().mockResolvedValue({
      ok: true,
      text: async () => '<svg onload="alert(1)"><path/></svg>',
    });
    const { container, rerender } = render(
      <BmbIcon icon=" My Home " dotNotification={3} size={24} testId="home" />,
    );
    await waitFor(() =>
      expect(container.querySelector('svg path')).toBeTruthy(),
    );
    expect(container.querySelector('svg')?.hasAttribute('onload')).toBe(false);
    expect(
      container.querySelector<HTMLElement>('[data-automation-id="home"]')?.style
        .width,
    ).toBe('24px');
    expect(screen.getByText('3')).toBeTruthy();
    rerender(<BmbIcon icon="my_home" />);
    await waitFor(() => expect(container.querySelector('svg')).toBeTruthy());
    expect(globalThis.fetch).toHaveBeenCalledWith(
      '/assets/icons/material-rounded/my_home-fill.svg',
    );
    expect(globalThis.fetch).toHaveBeenCalledTimes(1);
  });
  it('loads the outlined variant and exposes the label once', async () => {
    globalThis.fetch = jest.fn().mockResolvedValue({
      ok: true,
      text: async () => '<svg><path/></svg>',
    });
    const { container } = render(
      <BmbIcon icon="star" isFill={false} alt="Favorite" />,
    );
    await waitFor(() => expect(container.querySelector('svg')).toBeTruthy());
    expect(globalThis.fetch).toHaveBeenCalledWith(
      '/assets/icons/material-rounded/star.svg',
    );
    expect(screen.getByText('Favorite')).toBeTruthy();
    expect(
      container.querySelector('svg')?.closest('[aria-hidden="true"]'),
    ).toBeTruthy();
  });
  it.each(BmbCustomIconList)('renders %s locally', (icon) => {
    globalThis.fetch = jest.fn();
    const { container } = render(<BmbIcon icon={icon} />);
    expect(container.querySelectorAll('svg path').length).toBe(
      ['bmb_drive', 'bmb_teams'].includes(icon) ? 2 : 1,
    );
    expect(globalThis.fetch).not.toHaveBeenCalled();
  });
  it('renders projected SVG', () => {
    render(
      <BmbIcon isSVGTemplate alt="Star">
        <svg>
          <title>Star graphic</title>
        </svg>
      </BmbIcon>,
    );
    expect(screen.getByTitle('Star graphic')).toBeTruthy();
  });
  it('uses the fallback once', () => {
    const handler = jest.fn();
    render(
      <BmbIcon icon="/missing.png" alt="Logo" onImageNotFoundError={handler} />,
    );
    const img = screen.getByAltText('Logo');
    fireEvent.error(img);
    fireEvent.error(img);
    expect(img.getAttribute('src')).toContain('broken-image.jpg');
    expect(handler).toHaveBeenCalledTimes(1);
  });
  it('requires alternative text for images', () => {
    expect(() => render(<BmbIcon icon="image.png" />)).toThrow(
      /alt is required/,
    );
  });
});
