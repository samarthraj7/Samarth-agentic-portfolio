import { useState } from 'react';
import { Meta } from './editorial';

/**
 * An image frame that degrades into a labelled slot when the file is missing,
 * so the layout is complete before the photos are.
 */
export default function Photo({ src, alt, className = 'frame', hint }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={className}>
      {!failed && <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />}
      {failed && (
        <div className="photo-slot">
          <Meta tone="moss">Photo</Meta>
          <span className="t-small">{hint || src.replace('/images/', '')}</span>
        </div>
      )}
    </div>
  );
}
