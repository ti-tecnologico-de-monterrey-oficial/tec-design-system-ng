import type { KeyboardEvent, MouseEvent, ReactNode } from 'react';
import {
  isButton,
  isButtonExternalLink,
} from '../../_shared/logic/components/check-external-link-button';
import type { IBmbTargetLink } from '../../_shared/types';
import './check-external-link-button.scss';

export interface BmbCheckExternalLinkButtonProps {
  idElement?: string;
  link?: string;
  target?: IBmbTargetLink;
  disabled?: boolean;
  buttonName?: string;
  linkLabel?: string;
  buttonPress?: (event: MouseEvent<HTMLButtonElement>) => void;
  buttonClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  buttonKeyPress?: (event: KeyboardEvent<HTMLButtonElement>) => void;
  children?: ReactNode;
}

const elementClass = 'bmb_check-external-link-button-element';

export function BmbCheckExternalLinkButton({
  idElement,
  link = '',
  target = '_blank',
  disabled = false,
  buttonName = 'button',
  linkLabel,
  buttonPress,
  buttonClick,
  buttonKeyPress,
  children,
}: Readonly<BmbCheckExternalLinkButtonProps>) {
  const external = isButtonExternalLink(link);

  return (
    <span className="bmb_check-external-link-button">
      {isButton(Boolean(link)) ? (
        <button
          type="button"
          id={idElement}
          name={buttonName}
          aria-label={buttonName}
          className={
            disabled ? `${elementClass} ${elementClass}-disabled` : elementClass
          }
          disabled={disabled}
          onClick={(event) => {
            event.stopPropagation();
            buttonClick?.(event);
          }}
          onMouseDown={(event) => {
            event.stopPropagation();
            buttonPress?.(event);
          }}
          onKeyDown={(event) => {
            if (event.key.length === 1 || event.key === 'Enter') {
              buttonKeyPress?.(event);
            }
          }}
        >
          {children}
        </button>
      ) : (
        <a
          aria-label={linkLabel}
          id={idElement}
          className={elementClass}
          href={link}
          target={external ? target || '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
        >
          {children}
        </a>
      )}
    </span>
  );
}
