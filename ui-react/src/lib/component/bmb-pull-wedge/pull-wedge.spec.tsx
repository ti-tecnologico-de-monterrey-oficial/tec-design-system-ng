import { fireEvent, render, screen } from '@testing-library/react';
import { BmbPullWedge } from './index';

describe('BmbPullWedge', () => {
  it('renders collapsed by default and preserves its projected content', () => {
    const { container } = render(<BmbPullWedge>Content</BmbPullWedge>);
    expect(screen.getByText('Content')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Pull' }).getAttribute('aria-expanded')).toBe('false');
    expect(container.querySelector<HTMLElement>('.bmb_pull_wedge-content')?.style.height).toBe('100px');
  });

  it('toggles the height and emits the open state', () => {
    const onIsOpenChange = jest.fn();
    const { container } = render(
      <BmbPullWedge initialHeight={250} minContentHeight={80} onIsOpenChange={onIsOpenChange} />,
    );
    const button = screen.getByRole('button', { name: 'Pull' });
    const content = container.querySelector<HTMLElement>('.bmb_pull_wedge-content');
    fireEvent.click(button);
    expect(button.getAttribute('aria-expanded')).toBe('true');
    expect(content?.style.height).toBe('250px');
    expect(onIsOpenChange).toHaveBeenLastCalledWith(true);
    fireEvent.click(button);
    expect(content?.style.height).toBe('80px');
    expect(onIsOpenChange).toHaveBeenLastCalledWith(false);
  });

  it('responds to controlled state and height changes', () => {
    const { container, rerender } = render(<BmbPullWedge isOpen initialHeight={200} />);
    const content = container.querySelector<HTMLElement>('.bmb_pull_wedge-content');
    expect(content?.style.height).toBe('200px');
    rerender(<BmbPullWedge isOpen={false} minContentHeight={60} />);
    expect(content?.style.height).toBe('60px');
  });

  it('changes height on drag, snaps open or closed, and suppresses the trailing click', () => {
    const onIsOpenChange = jest.fn();
    const { container } = render(<BmbPullWedge onIsOpenChange={onIsOpenChange} />);
    const button = screen.getByRole('button', { name: 'Pull' });
    const content = container.querySelector<HTMLElement>('.bmb_pull_wedge-content');
    const pointer = (type: string, clientY: number) => {
      const event = new MouseEvent(type, { bubbles: true, clientY, button: 0 });
      Object.defineProperties(event, {
        isPrimary: { value: true },
        pointerId: { value: 1 },
      });
      fireEvent(button, event);
    };

    pointer('pointerdown', 100);
    pointer('pointermove', 200);
    expect(content?.style.height).toBe('200px');
    pointer('pointerup', 200);
    fireEvent.click(button, { detail: 1 });
    expect(content?.style.height).toBe('300px');
    expect(onIsOpenChange).toHaveBeenLastCalledWith(true);

    pointer('pointerdown', 300);
    pointer('pointermove', 100);
    pointer('pointerup', 100);
    fireEvent.click(button, { detail: 1 });
    expect(content?.style.height).toBe('100px');
    expect(onIsOpenChange).toHaveBeenLastCalledWith(false);
  });
});
