import type { MediaItem } from '../data/media';
import { BarretteSign, CadreDetailSign } from './Icons';

interface DetailFrameProps {
  media: MediaItem;
  caption?: string;
  priority?: boolean;
  className?: string;
}

/**
 * Cadre réservé aux photographies de détail (macros) :
 * utilise le cadre d'angle (cadre-detail.svg) et le signe barrette (barrette.svg).
 */
export function DetailFrame({
  media,
  caption,
  priority = false,
  className = '',
}: DetailFrameProps) {
  return (
    <figure className={`detail-frame ${className}`.trim()}>
      <div className="detail-frame__stage">
        <CadreDetailSign className="detail-frame__corners" />
        <img
          src={media.src}
          alt={media.alt}
          width={media.width}
          height={media.height}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className="detail-frame__img"
        />
      </div>
      <figcaption className="detail-frame__caption">
        <BarretteSign className="detail-frame__barrette" />
        <span className="mono">{caption ?? media.legende}</span>
      </figcaption>
    </figure>
  );
}
