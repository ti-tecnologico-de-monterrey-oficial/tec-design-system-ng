import { useId, useRef, useState } from 'react';
import type { PointerEvent, ReactNode } from 'react';
import {
  getPullWedgeContentHeight,
  getPullWedgeDragHeight,
  getPullWedgeMaxDragHeight,
} from '../../_shared/logic/components/pull-wedge';
import './pull-wedge.scss';

export interface BmbPullWedgeProps {
  initialHeight?: number;
  minContentHeight?: number;
  isOpen?: boolean;
  onIsOpenChange?: (isOpen: boolean) => void;
  children?: ReactNode;
}

export const BmbPullWedge = ({
  initialHeight = 300,
  minContentHeight = 100,
  isOpen,
  onIsOpenChange,
  children,
}: BmbPullWedgeProps) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const [dragHeight, setDragHeight] = useState<number>();
  const drag = useRef<{ startY: number; initialHeight: number; height: number } | null>(null);
  const suppressClick = useRef(false);
  const contentId = useId();
  const open = isOpen ?? internalOpen;
  const height = dragHeight ?? getPullWedgeContentHeight(open, initialHeight, minContentHeight);

  const changeOpen = (next: boolean) => {
    setDragHeight(undefined);
    setInternalOpen(next);
    if (next !== open) onIsOpenChange?.(next);
  };

  const startDrag = (event: PointerEvent<HTMLButtonElement>) => {
    if (!event.isPrimary || event.button !== 0) return;
    suppressClick.current = false;
    drag.current = { startY: event.clientY, initialHeight: height, height };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const moveDrag = (event: PointerEvent<HTMLButtonElement>) => {
    if (!drag.current || !event.isPrimary) return;
    const distance = event.clientY - drag.current.startY;
    if (distance === 0 && !suppressClick.current) return;
    suppressClick.current = true;
    const nextHeight = getPullWedgeDragHeight(
      drag.current.initialHeight, distance, initialHeight, minContentHeight,
    );
    if (nextHeight !== null) {
      drag.current.height = nextHeight;
      setDragHeight(nextHeight);
    }
  };

  const endDrag = () => {
    const current = drag.current;
    drag.current = null;
    if (!current || !suppressClick.current) return;

    if (current.height >= getPullWedgeMaxDragHeight(initialHeight)) {
      changeOpen(true);
    } else if (current.height < 150) {
      changeOpen(false);
    }
  };

  const cancelDrag = () => {
    drag.current = null;
    setDragHeight(undefined);
    suppressClick.current = false;
  };

  return (
    <div className="bmb_pull_wedge" style={{ minHeight: minContentHeight }}>
      <div className="bmb_pull_wedge-wrapper">
        <div
          id={contentId}
          className={`bmb_pull_wedge-content visible${open ? ' bmb_pull_wedge-content-open' : ''}`}
          style={{ height }}
        >
          {children}
        </div>
        <div className="bmb_pull_wedge-drag">
          <button
            type="button"
            name="bmb_pull_wedge-button"
            className="bmb_pull_wedge-button"
            aria-expanded={open}
            aria-controls={contentId}
            style={{ touchAction: 'none' }}
            onPointerDown={startDrag}
            onPointerMove={moveDrag}
            onPointerUp={endDrag}
            onPointerCancel={cancelDrag}
            onClick={(event) => {
              if (suppressClick.current && event.detail > 0) {
                suppressClick.current = false;
                return;
              }
              suppressClick.current = false;
              changeOpen(!open);
            }}
          >
            Pull
          </button>
        </div>
      </div>
    </div>
  );
};
