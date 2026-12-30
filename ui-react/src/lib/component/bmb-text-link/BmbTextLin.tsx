import { useRef, type PropsWithChildren } from 'react';
import { getUUID } from '../../_shared/logic/utils';
import type { IBmbTextLink } from '../../_shared/types';
import { BmbCheckExternalLinkButton } from '../bmb-check-external-link-button';
import { BmbIcon } from '../bmb-icon';
import './text-link.scss';

export type BmbTextLinkProps = PropsWithChildren<IBmbTextLink>;

export function BmbTextLink({
  link,
  textLink,
  textLinkStyle = 'icon',
  target = '_blank',
  icon = 'arrow_forward',
  iconPosition = 'right',
  disabled = false,
  testId,
  children,
}: Readonly<BmbTextLinkProps>) {
  const defaultId = useRef<string | undefined>(undefined);
  const id = testId ?? (defaultId.current ??= getUUID());
  const hasContent =
    Boolean(textLink) ||
    (children != null && typeof children !== 'boolean' && children !== '');
  const withIcon = textLinkStyle === 'icon';
  let itemClass = 'bmb_text-link-item';
  if (withIcon) itemClass += ' icon';
  if (withIcon && iconPosition === 'right') itemClass += ' reverse';

  return (
    <span
      className={disabled ? 'bmb_text-link disabled' : 'bmb_text-link'}
      data-automation-id={id}
    >
      <span className={itemClass} data-testid={id}>
        <BmbCheckExternalLinkButton
          link={link}
          target={target}
          disabled={disabled}
        >
          {withIcon && icon && (
            <span
              className="bmb_text-link-icon"
              aria-hidden={hasContent || undefined}
            >
              <BmbIcon
                icon={icon}
                size={20}
                alt={textLink || icon}
                testId={`${id}-icon`}
              />
            </span>
          )}
          <span className="bmb_text-link-text">
            {textLink}
            {children}
          </span>
        </BmbCheckExternalLinkButton>
      </span>
    </span>
  );
}
