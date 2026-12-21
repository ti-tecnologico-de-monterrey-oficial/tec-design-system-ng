import { customIconPaths } from '../../../_shared/logic/components/custom-icons';
import type { BmbCustomIconListType } from '../../../_shared/types/components/icon';
import { getIconImageStyles } from '../../../_shared/logic/components/icon';

export function BmbCustomIcons({
  icon,
  size = 16,
  testId,
}: Readonly<{
  icon: BmbCustomIconListType;
  size?: number;
  testId: string;
}>) {
  const { width, height } = getIconImageStyles(size);
  return (
    <svg
      aria-hidden="true"
      width={width}
      height={height}
      viewBox="0 0 24 24"
      data-automation-id={testId}
    >
      {customIconPaths[icon].map((path) => (
        <path
          key={path.d}
          d={path.d}
          fill="currentColor"
          fillRule={path.evenOdd ? 'evenodd' : undefined}
          clipRule={path.clipEvenOdd ? 'evenodd' : undefined}
        />
      ))}
    </svg>
  );
}
