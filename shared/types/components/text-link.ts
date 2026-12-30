import type { IBmbLinkInfo } from '../utils/utils';

export type IBmbIconPosition = 'left' | 'right';
export type IBmbTextLinkStyle = 'icon' | 'underlined';

export interface IBmbTextLink extends IBmbLinkInfo {
  textLink?: string;
  textLinkStyle?: IBmbTextLinkStyle;
  icon?: string;
  iconPosition?: IBmbIconPosition;
  disabled?: boolean;
  testId?: string;
}
