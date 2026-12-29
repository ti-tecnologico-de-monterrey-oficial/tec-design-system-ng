import { useState, useSyncExternalStore, type ReactNode } from 'react';
import { getActionIcon } from '../../_shared/logic/components/action-icon';
import { isAllowedLink } from '../../_shared/logic/components/check-external-link-button';
import { isExternalLink, isImage } from '../../_shared/logic/utils';
import type { IBmbTargetLink } from '../../_shared/types';
import { BmbCheckExternalLinkButton } from '../bmb-check-external-link-button';
import { BmbIcon } from '../bmb-icon';
import { BmbTooltipBase } from '../bmb-tooltip-base';
import './action-icon.scss';

export interface BmbActionIconProps {
  testId?: string;
  idElement?: string;
  icon: string;
  alt?: string;
  iconSize?: number;
  /** @deprecated Action icons always use the filled variant. */
  isFill?: boolean;
  toggleIconActive?: string;
  isToggleActive?: boolean;
  isAccentColor?: boolean;
  dotNotification?: number;
  target?: IBmbTargetLink;
  link?: string;
  disabled?: boolean;
  isSVGTemplate?: boolean;
  tooltipText?: string;
  children?: ReactNode;
  imageNotFoundError?: () => void;
  buttonPress?: (event: MouseEvent) => void;
  buttonClick?: (event: MouseEvent) => void;
  isToggleActiveChange?: (active: boolean) => void;
}

function subscribeToNavigation(update: () => void) {
  window.addEventListener('popstate', update);
  return () => window.removeEventListener('popstate', update);
}

function InternalLink({
  link,
  label,
  idElement,
  children,
}: Readonly<{
  link: string;
  label: string;
  idElement?: string;
  children: ReactNode;
}>) {
  const current = useSyncExternalStore(
    subscribeToNavigation,
    () => window.location.href,
    () => '',
  );
  const active = current && new URL(link, document.baseURI).href === current;
  return (
    <span className="bmb_check-external-link-button">
      <a
        href={link}
        aria-label={label}
        id={idElement}
        aria-current={active ? 'page' : undefined}
        className={
          active
            ? 'bmb_check-external-link-button-element bmb-active-link'
            : 'bmb_check-external-link-button-element'
        }
      >
        {children}
      </a>
    </span>
  );
}

export function BmbActionIcon({
  testId = 'action-icon-button',
  idElement,
  icon,
  alt = '',
  iconSize,
  toggleIconActive,
  isToggleActive,
  isAccentColor = true,
  dotNotification,
  target,
  link,
  disabled = false,
  isSVGTemplate,
  tooltipText = '',
  children,
  imageNotFoundError,
  buttonPress,
  buttonClick,
  isToggleActiveChange,
}: Readonly<BmbActionIconProps>) {
  const [localActive, setLocalActive] = useState(false);
  const active = isToggleActive ?? localActive;
  const name = getActionIcon({
    icon,
    toggleIconActive,
    isToggleActive: active,
  });
  const tooltip = tooltipText || (isImage(name) && alt) || name;
  const linkLabel = tooltipText.trim() || alt.trim() || name;

  function handleClick(event: MouseEvent) {
    if (toggleIconActive) {
      if (isToggleActive === undefined) setLocalActive(!active);
      isToggleActiveChange?.(!active);
    }
    buttonClick?.(event);
  }

  const content = (
    <span
      className={
        toggleIconActive && isAccentColor
          ? 'bmb_action-icon-icon bmb_action-icon-icon-toggle_icon'
          : 'bmb_action-icon-icon'
      }
    >
      {isSVGTemplate && children != null ? (
        <BmbIcon size={iconSize} isSVGTemplate alt={alt || name}>
          {children}
        </BmbIcon>
      ) : (
        <BmbIcon
          icon={name}
          size={iconSize}
          isFill
          dotNotification={dotNotification}
          alt={alt}
          onImageNotFoundError={imageNotFoundError}
        />
      )}
    </span>
  );

  return (
    <BmbTooltipBase text={tooltip}>
      <span className="bmb_action-icon">
        <span data-testid={testId} className="bmb_action-icon-button-link">
          {link && !disabled && !isExternalLink(link) && isAllowedLink(link) ? (
            <InternalLink link={link} label={linkLabel} idElement={idElement}>
              {content}
            </InternalLink>
          ) : (
            <BmbCheckExternalLinkButton
              idElement={idElement}
              link={link}
              target={target}
              disabled={disabled}
              buttonName={name}
              linkLabel={linkLabel}
              buttonPress={(event) => buttonPress?.(event.nativeEvent)}
              buttonClick={(event) => handleClick(event.nativeEvent)}
            >
              {content}
            </BmbCheckExternalLinkButton>
          )}
        </span>
      </span>
    </BmbTooltipBase>
  );
}
