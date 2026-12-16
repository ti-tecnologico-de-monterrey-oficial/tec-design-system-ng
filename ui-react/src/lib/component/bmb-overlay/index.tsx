import { useRef } from 'react';
import { getUUID } from '../../_shared/logic/utils';
import './overlay.scss';

export interface BmbOverlayProps {
  active?: boolean;
  uid?: string;
  onClick?: (uid: string) => void;
}

export function BmbOverlay({
  active = false,
  uid,
  onClick,
}: Readonly<BmbOverlayProps>) {
  const generatedUid = useRef<string | undefined>(undefined);

  if (!active) return null;

  if (!onClick) return <div className="bmb_overlay" aria-hidden="true" />;

  const handleClick = () => {
    if (uid !== undefined) {
      onClick(uid);
      return;
    }

    generatedUid.current ??= getUUID();
    onClick(generatedUid.current);
  };

  return (
    <button
      type="button"
      className="bmb_overlay"
      aria-label="Dismiss overlay"
      onClick={handleClick}
    />
  );
}
