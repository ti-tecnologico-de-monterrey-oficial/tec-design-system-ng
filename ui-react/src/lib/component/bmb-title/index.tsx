import './title.scss';
import { getClassNames } from '../../_shared/logic/components/title';
import type { IBmbFontWeightContent } from '../../_shared/types/components/title';

export type { IBmbFontWeightContent };

export interface BmbTitleProps {
  componentTitle: string;
  titleSize?: string;
  titleFontWeight?: string;
  subtitle?: string;
  subtitleSize?: string;
  subtitleFontWeight?: string;
  isCenterContent?: boolean;
}

export const BmbTitle = ({
  componentTitle,
  titleSize = '5',
  titleFontWeight = '600',
  subtitle = '',
  subtitleSize = '3',
  subtitleFontWeight = '400',
  isCenterContent = false,
}: BmbTitleProps) => {
  const titleClasses = [
    'bmb_title-wrapper-title',
    ...getClassNames(
      'bmb_title-wrapper-title',
      titleSize,
      titleFontWeight as IBmbFontWeightContent,
      isCenterContent,
    ),
  ].join(' ');
  const subtitleClasses = [
    'bmb_title-wrapper-subtitle',
    ...getClassNames(
      'bmb_title-wrapper-subtitle',
      subtitleSize,
      subtitleFontWeight as IBmbFontWeightContent,
      isCenterContent,
    ),
  ].join(' ');

  return (
    <section className="bmb_title">
      <section className="bmb_title-wrapper">
        {!!componentTitle && <h2 className={titleClasses}>{componentTitle}</h2>}
        {!!subtitle && <h3 className={subtitleClasses}>{subtitle}</h3>}
      </section>
    </section>
  );
};
