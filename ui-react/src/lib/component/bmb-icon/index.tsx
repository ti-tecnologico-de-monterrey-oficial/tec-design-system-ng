import { useEffect, useId, useState, type ReactNode } from 'react';
import { getIconImageStyles } from '../../_shared/logic/components/icon';
import { BROKEN_IMAGE, isImage } from '../../_shared/logic/utils';
import { BmbCustomIconList } from '../../_shared/types/components/icon';
import { BmbNotificationCounter } from '../bmb-notification-counter';
import { BmbCustomIcons } from './bmb-custom-icons';
import { loadIconSvg } from './icon-loader';
import './icon.scss';

export interface BmbIconProps {
  icon?: string;
  isFill?: boolean;
  size?: number;
  alt?: string;
  dotNotification?: number;
  isSVGTemplate?: boolean;
  children?: ReactNode;
  testId?: string;
  onImageNotFoundError?: () => void;
}

function MaterialIcon({
  name,
  isFill,
  size,
  alt,
  testId,
}: Readonly<{
  isFill: boolean;
  name: string;
  size?: number;
  alt: string;
  testId: string;
}>) {
  const [svg, setSvg] = useState('');
  useEffect(() => {
    let active = true;
    void loadIconSvg(name, isFill).then((content) => {
      if (active) setSvg(content);
    });
    return () => {
      active = false;
    };
  }, [name, isFill]);

  return (
    <>
      {alt && <span className="bmb_icon-label">{alt}</span>}
      <span
        className={
          size ? 'bmb_icon-svg bmb_icon-svg-auto-size' : 'bmb_icon-svg'
        }
        style={getIconImageStyles(size)}
        data-automation-id={testId}
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: svg }}
      />
    </>
  );
}

export function BmbIcon({
  icon = '',
  size,
  alt = '',
  isFill = true,
  dotNotification,
  isSVGTemplate,
  children,
  testId,
  onImageNotFoundError,
}: Readonly<BmbIconProps>) {
  const defaultId = useId();
  const id = testId ?? defaultId;
  const style = getIconImageStyles(size);
  const custom = BmbCustomIconList.find((name) => name === icon);
  if (isImage(icon) && !alt)
    throw new Error('alt is required when the icon is an image.');

  if (custom || (isSVGTemplate && children != null)) {
    return (
      <figure
        className="bmb_icon-figure"
        style={style}
        aria-label={alt || icon}
        data-automation-id={custom ? undefined : id}
      >
        {custom ? (
          <BmbCustomIcons icon={custom} size={size} testId={id} />
        ) : (
          children
        )}
      </figure>
    );
  }
  if (isImage(icon)) {
    return (
      <figure className="bmb_icon-figure" style={style}>
        <img
          key={icon}
          className="bmb_icon-figure-image"
          style={style}
          src={icon}
          alt={alt}
          data-automation-id={id}
          onError={({ currentTarget }) => {
            if (currentTarget.getAttribute('src') === BROKEN_IMAGE) return;
            currentTarget.src = BROKEN_IMAGE;
            onImageNotFoundError?.();
          }}
        />
      </figure>
    );
  }
  if (!icon) return null;
  const material = (
    <MaterialIcon
      key={icon}
      name={icon}
      isFill={isFill}
      size={size}
      alt={alt}
      testId={id}
    />
  );
  return dotNotification ? (
    <BmbNotificationCounter counter={dotNotification}>
      {material}
    </BmbNotificationCounter>
  ) : (
    material
  );
}

export type { BmbCustomIconListType } from '../../_shared/types/components/icon';
