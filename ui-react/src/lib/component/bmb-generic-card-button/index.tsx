import type { KeyboardEvent, MouseEvent, ReactNode } from 'react';
import type { IBmbGenericCardButtonAppearance } from '../../_shared/types/components/generic-card-button';
import './generic-card-button.scss';

export type { IBmbGenericCardButtonAppearance } from '../../_shared/types/components/generic-card-button';

export interface BmbGenericCardButtonProps {
  disabled?: boolean;
  appearance?: IBmbGenericCardButtonAppearance;
  cardClick?: (
    event: MouseEvent<HTMLElement> | KeyboardEvent<HTMLElement>,
  ) => void;
  children?: ReactNode;
  mediumContent?: ReactNode;
  largeContent?: ReactNode;
}

export function BmbGenericCardButton({
  disabled = false,
  appearance = 'default',
  cardClick,
  children,
  mediumContent,
  largeContent,
}: Readonly<BmbGenericCardButtonProps>) {
  const classes = ['bmb_generic-card-button'];
  if (disabled) classes.push('bmb_generic-card-button-disabled');
  if (appearance === 'alternative') {
    classes.push('bmb_generic-card-button-alternative');
  }

  return (
    <section
      className={classes.join(' ')}
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled || undefined}
      onClick={(event) => {
        if (!disabled) cardClick?.(event);
      }}
      onKeyDown={(event) => {
        if (disabled || (event.key !== 'Enter' && event.key !== ' ')) return;
        event.preventDefault();
        cardClick?.(event);
      }}
    >
      <div className="bmb_generic-card-button-slot bmb_generic-card-button-slot-medium">
        {mediumContent}
      </div>
      <div className="bmb_generic-card-button-slot bmb_generic-card-button-slot-large">
        {largeContent}
      </div>
      <div className="bmb_generic-card-button-slot bmb_generic-card-button-slot-default">
        {children}
      </div>
    </section>
  );
}
