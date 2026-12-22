import {
  cloneElement,
  isValidElement,
  useId,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
  type Ref,
} from 'react';
import { createPortal } from 'react-dom';
import {
  buildTooltipStyle,
  calculateTooltipPosition,
} from '../../_shared/logic/components/tooltip';
import './tooltip-base.scss';

export interface BmbTooltipBaseHandle {
  showTooltip: () => void;
  hideTooltip: () => void;
  readonly floatingElement: HTMLDivElement | null;
}

export interface BmbTooltipBaseProps {
  text?: string;
  componentTitle?: string;
  manual?: boolean;
  anchor?: HTMLElement;
  children?: ReactNode;
  ref?: Ref<BmbTooltipBaseHandle>;
}

export function BmbTooltipBase({
  text = '',
  componentTitle,
  manual = false,
  anchor,
  children,
  ref,
}: Readonly<BmbTooltipBaseProps>) {
  const tooltipId = useId();
  const container = useRef<HTMLSpanElement>(null);
  const floating = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useImperativeHandle(ref, () => ({
    showTooltip: () => setVisible(true),
    hideTooltip: () => setVisible(false),
    get floatingElement() {
      return floating.current;
    },
  }));

  useLayoutEffect(() => {
    if (!visible) return;

    const updatePosition = () => {
      const target = anchor ?? container.current;
      const tooltip = floating.current;
      if (!target || !tooltip) return;

      const position = calculateTooltipPosition({
        targetElement: target,
        tooltipWidth: tooltip.offsetWidth || 280,
        windowWidth: window.innerWidth,
        windowHeight: window.innerHeight,
      });
      Object.assign(tooltip.style, buildTooltipStyle(position));
    };
    const hide = () => setVisible(false);
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') hide();
    };

    updatePosition();
    window.addEventListener('resize', updatePosition);
    window.addEventListener('scroll', updatePosition, true);
    window.addEventListener('blur', hide);
    window.addEventListener('keydown', handleEscape);
    return () => {
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('scroll', updatePosition, true);
      window.removeEventListener('blur', hide);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [visible, anchor, componentTitle, text, manual]);

  const showAutomatically = () => {
    if (!manual) setVisible(true);
  };
  const hideAutomatically = () => {
    if (!manual) setVisible(false);
  };
  const describedChild =
    visible && isValidElement<{ 'aria-describedby'?: string }>(children)
      ? cloneElement(children, {
          'aria-describedby': [children.props['aria-describedby'], tooltipId]
            .filter(Boolean)
            .join(' '),
        })
      : children;

  return (
    <>
      <span
        ref={container}
        className="bmb_tooltip-container"
        hidden={manual}
        style={manual ? { display: 'none' } : undefined}
        aria-describedby={visible ? tooltipId : undefined}
        onPointerEnter={showAutomatically}
        onPointerLeave={hideAutomatically}
        onPointerDown={showAutomatically}
        onPointerUp={hideAutomatically}
        onPointerCancel={hideAutomatically}
        onFocus={(event) => {
          if (event.target.matches(':focus-visible')) showAutomatically();
        }}
        onBlur={hideAutomatically}
      >
        {describedChild}
      </span>
      {visible &&
        createPortal(
          <div
            id={tooltipId}
            ref={floating}
            role="tooltip"
            className={`bmb_tooltip-dialog bmb_tooltip-dialog--floating${manual ? ' bmb_tooltip-dialog--manual' : ''}`}
            lang={document.documentElement.lang || undefined}
          >
            <div className="bmb_tooltip">
              {componentTitle && <strong>{componentTitle}</strong>}
              {text && <span>{text}</span>}
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
