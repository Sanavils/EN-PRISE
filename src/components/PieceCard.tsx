import { Link } from 'react-router-dom';
import type { PieceData } from '../data/collection';
import { SuivantIcon } from './Icons';

interface PieceCardProps {
  piece: PieceData;
  showText?: boolean;
}

export function PieceCard({ piece, showText = false }: PieceCardProps) {
  const cover = piece.galerie[0];

  return (
    <article className="piece-entry">
      <Link
        to={`/pieces/${piece.slug}`}
        className="piece-entry__media-link"
        tabIndex={-1}
      >
        <div className="piece-entry__stage">
          <img
            src={cover.src}
            alt={cover.alt}
            width={cover.width}
            height={cover.height}
            loading="lazy"
            decoding="async"
            className="piece-entry__img"
          />
        </div>
      </Link>

      <div className="piece-entry__footer">
        <div className="piece-entry__title-wrap">
          <Link to={`/pieces/${piece.slug}`} className="piece-entry__name-link">
            <span>{piece.nom}</span>
            <SuivantIcon className="icon" />
          </Link>
          <span className="mono piece-entry__ref">{piece.repere}</span>
        </div>

        {showText && <p className="piece-entry__desc">{piece.texte}</p>}
      </div>
    </article>
  );
}
