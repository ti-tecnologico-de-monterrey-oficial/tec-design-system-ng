import { fireEvent, render, screen } from '@testing-library/react';
import { BmbGenericCardButton } from './index';

describe('BmbGenericCardButton', () => {
  it('activates on click, Enter and Space and ignores other keys', () => {
    const cardClick = jest.fn();
    render(
      <BmbGenericCardButton cardClick={cardClick}>
        Summary
      </BmbGenericCardButton>,
    );
    const card = screen.getByRole('button', { name: 'Summary' });

    fireEvent.click(card);
    fireEvent.keyDown(card, { key: 'Enter' });
    fireEvent.keyDown(card, { key: ' ' });
    fireEvent.keyDown(card, { key: 'Tab' });

    expect(cardClick.mock.calls.map(([event]) => event.type)).toEqual([
      'click',
      'keydown',
      'keydown',
    ]);
  });

  it('keeps disabled cards out of the tab order and suppresses activation', () => {
    const cardClick = jest.fn();
    render(
      <BmbGenericCardButton
        disabled
        appearance="alternative"
        cardClick={cardClick}
      >
        Summary
      </BmbGenericCardButton>,
    );
    const card = screen.getByRole('button');
    expect((card as HTMLButtonElement).disabled).toBe(true);
    expect(card.parentElement?.className).toContain(
      'bmb_generic-card-button-alternative',
    );
    fireEvent.click(card);
    fireEvent.keyDown(card, { key: 'Enter' });
    expect(cardClick).not.toHaveBeenCalled();
  });

  it('projects each supplied layout into its responsive slot', () => {
    render(
      <BmbGenericCardButton mediumContent="Medium" largeContent="Large">
        Default
      </BmbGenericCardButton>,
    );
    expect(screen.getByText('Medium').className).toContain('slot-medium');
    expect(screen.getByText('Large').className).toContain('slot-large');
    expect(screen.getByText('Default').className).toContain('slot-default');
  });

  it('keeps controls inside the card independent of its primary action', () => {
    const cardClick = jest.fn();
    const menuClick = jest.fn();
    render(
      <BmbGenericCardButton cardClick={cardClick}>
        Summary
        <button type="button" onClick={menuClick}>
          More options
        </button>
      </BmbGenericCardButton>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'More options' }));
    expect(menuClick).toHaveBeenCalledTimes(1);
    expect(cardClick).not.toHaveBeenCalled();
  });
});
