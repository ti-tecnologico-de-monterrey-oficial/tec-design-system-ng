import { createRef } from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { BmbTooltipBase, type BmbTooltipBaseHandle } from './index';

describe('BmbTooltipBase', () => {
  it('shows the tooltip on pointer entry and removes it on departure', () => {
    render(
      <BmbTooltipBase componentTitle="Title" text="Description">
        <button type="button">Trigger</button>
      </BmbTooltipBase>,
    );
    const trigger = screen.getByRole('button');
    expect(screen.queryByRole('tooltip')).toBeNull();
    fireEvent.pointerOver(trigger);
    expect(screen.getByRole('tooltip').textContent).toBe('TitleDescription');
    fireEvent.pointerOut(trigger);
    expect(screen.queryByRole('tooltip')).toBeNull();
  });

  it('supports manual visibility and removes the portal on unmount', () => {
    const ref = createRef<BmbTooltipBaseHandle>();
    const { unmount } = render(
      <BmbTooltipBase ref={ref} manual text="Description">
        Trigger
      </BmbTooltipBase>,
    );
    fireEvent.pointerOver(screen.getByText('Trigger'));
    expect(screen.queryByRole('tooltip')).toBeNull();
    act(() => ref.current?.showTooltip());
    expect(ref.current?.floatingElement).toBe(screen.getByRole('tooltip'));
    act(() => ref.current?.hideTooltip());
    expect(screen.queryByRole('tooltip')).toBeNull();
    act(() => ref.current?.showTooltip());
    unmount();
    expect(screen.queryByRole('tooltip')).toBeNull();
  });

  it('dismisses a visible tooltip on Escape', () => {
    render(<BmbTooltipBase text="Description">Trigger</BmbTooltipBase>);
    fireEvent.pointerDown(screen.getByText('Trigger'));
    expect(screen.getByRole('tooltip')).not.toBeNull();
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('tooltip')).toBeNull();
  });
});
