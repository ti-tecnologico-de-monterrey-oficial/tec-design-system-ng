import type { ReactNode } from 'react';
import {
  getContainerClasses,
  type IBmbAppearanceType,
} from '../../_shared/logic/components/container';
import './container.scss';

export type { IBmbAppearanceType } from '../../_shared/logic/components/container';

export interface BmbContainerProps {
  appearance?: IBmbAppearanceType;
  isHidden?: boolean;
  children?: ReactNode;
}

export function BmbContainer({
  appearance = 'primary-container',
  isHidden = false,
  children,
}: Readonly<BmbContainerProps>) {
  const className = getContainerClasses({ appearance, isHidden }).join(' ');
  return <div className={className}>{children}</div>;
}
