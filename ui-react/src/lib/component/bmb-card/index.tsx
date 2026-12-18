import type { ReactNode } from 'react';
import {
  getCardClasses,
  getCardStyles,
  getPaddingClasses,
  getPaddingStyles,
} from '../../_shared/logic/components/card';
import type { SizeNames } from '../../_shared/types';
import type {
  IBmbBgColor,
  IBmbBoxShadowStyle,
  IBmbCardType,
} from '../../_shared/types/components/card';
import './card.scss';

export interface BmbCardProps {
  borderRadius?: SizeNames | SizeNames[];
  margin?: SizeNames | SizeNames[];
  type?: IBmbCardType;
  state?: 'disabled' | 'error' | 'normal';
  boxShadowStyle?: IBmbBoxShadowStyle | 'none';
  borderColor?: IBmbBgColor | 'default';
  children?: ReactNode;
}

export function BmbCard({
  borderRadius = 'm',
  margin = 'm',
  type = 'normal',
  boxShadowStyle = 'none',
  borderColor = 'default',
  children,
}: Readonly<BmbCardProps>) {
  const classes = getCardClasses({
    borderRadius,
    margin,
    type,
    boxShadowStyle,
  });
  const styles = getCardStyles({ borderRadius, margin, borderColor });

  return (
    <section
      className={['bmb_card', ...classes].join(' ')}
      style={{
        borderRadius: styles['border-radius'],
        margin: styles.margin,
        borderColor: styles['border-color'],
      }}
    >
      {children}
    </section>
  );
}

export interface BmbCardSectionProps {
  padding?: SizeNames | SizeNames[];
  colorBackground?: IBmbBgColor | null;
  children?: ReactNode;
}

export interface BmbCardContentProps extends BmbCardSectionProps {
  setBorderRadius?: boolean;
}

interface CardSectionProps extends BmbCardSectionProps {
  element: 'header' | 'section' | 'footer';
  className: string;
}

function CardSection({
  element: Element,
  className,
  padding = 'm',
  colorBackground = null,
  children,
}: Readonly<CardSectionProps>) {
  const styles = getPaddingStyles({ padding, colorBackground });

  return (
    <Element
      className={[className, ...getPaddingClasses(padding)].join(' ')}
      style={{
        padding: styles.padding,
        backgroundColor: styles['background-color'],
      }}
    >
      {children}
    </Element>
  );
}

export function BmbCardHeader(props: Readonly<BmbCardSectionProps>) {
  return (
    <CardSection {...props} element="header" className="bmb_card-header" />
  );
}

export function BmbCardFooter(props: Readonly<BmbCardSectionProps>) {
  return (
    <CardSection {...props} element="footer" className="bmb_card-footer" />
  );
}

export function BmbCardContent({
  setBorderRadius = false,
  ...props
}: Readonly<BmbCardContentProps>) {
  const className = setBorderRadius
    ? 'bmb_card-content bmb_card-content-with-radius'
    : 'bmb_card-content';

  return <CardSection {...props} element="section" className={className} />;
}
