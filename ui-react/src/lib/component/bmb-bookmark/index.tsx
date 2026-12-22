import { useState } from 'react';
import type { MouseEvent } from 'react';
import {
  stopPropagation,
  toggleBookmark,
} from '../../_shared/logic/components/bookmark';
import { useOptionalBmbTranslate } from '../../context/bmb-translate';
import './bookmark.scss';

export interface BmbBookmarkProps {
  isActive?: boolean;
  onIsActiveChange?: (isActive: boolean) => void;
}

export const BmbBookmark = ({
  isActive,
  onIsActiveChange,
}: Readonly<BmbBookmarkProps>) => {
  const [internalActive, setInternalActive] = useState(false);
  const active = isActive ?? internalActive;
  const translation = useOptionalBmbTranslate();
  const translatedLabel = translation?.translate('bookmark.bookmark');
  const fallbackLabel = translation?.getCurrentLanguage() === 'en' ? 'Bookmark' : 'Marcador';
  const label = translatedLabel && translatedLabel !== 'bookmark.bookmark'
    ? translatedLabel
    : fallbackLabel;

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    stopPropagation(event);
    const nextActive = toggleBookmark(active);
    setInternalActive(nextActive);
    onIsActiveChange?.(nextActive);
  };

  return (
    <span className={`bmb_bookmark bmb_action-icon${active ? ' active' : ''}`}>
      <span className="bmb_check-external-link-button bmb_action-icon-button-link">
        <button
          type="button"
          name="bookmark"
          className="bmb_check-external-link-button-element"
          aria-label={label}
          aria-pressed={active}
          title={label}
          onClick={handleClick}
        >
          <span className="bmb_action-icon-icon bmb_bookmark-icon" aria-hidden="true" />
        </button>
      </span>
    </span>
  );
};
