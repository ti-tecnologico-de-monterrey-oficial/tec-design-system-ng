import {
  useId,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from 'react';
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
  const labelId = useId();
  const classes = ['bmb_generic-card-button'];
  if (disabled) classes.push('bmb_generic-card-button-disabled');
  if (appearance === 'alternative') {
    classes.push('bmb_generic-card-button-alternative');
  }

  return (
    <section className={classes.join(' ')}>
      <button
        type="button"
        className="bmb_generic-card-button-trigger"
        aria-labelledby={labelId}
        disabled={disabled}
        onClick={cardClick}
        onKeyDown={(event) => {
          if (disabled || (event.key !== 'Enter' && event.key !== ' ')) return;
          event.preventDefault();
          cardClick?.(event);
        }}
      />
      <div className="bmb_generic-card-button-slot bmb_generic-card-button-slot-medium">
        {mediumContent}
      </div>
      <div className="bmb_generic-card-button-slot bmb_generic-card-button-slot-large">
        {largeContent}
      </div>
      <div
        id={labelId}
        className="bmb_generic-card-button-slot bmb_generic-card-button-slot-default"
      >
        {children}
      </div>
    </section>
  );
}
