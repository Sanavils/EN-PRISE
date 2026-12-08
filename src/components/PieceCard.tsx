import { TransitionLink } from '../context/TransitionContext';
import type { PieceData } from '../data/collection';
import { SuivantIcon } from './Icons';

interface PieceCardProps {
  piece: PieceData;
  showText?: boolean;
}

export function PieceCard({ piece, showText = false }: PieceCardProps) {
  const cover = piece.galerie[0];

  return (
    <article className="piece-card">
      <TransitionLink
        to={`/pieces/${piece.slug}`}
        className="piece-card__visual"
        tabIndex={-1}
      >
        <div className="piece-card__stage">
          <img
            src={cover.src}
            alt={cover.alt}
            width={cover.width}
            height={cover.height}
            loading="lazy"
            decoding="async"
            className="piece-card__img"
          />
        </div>
      </TransitionLink>

      <div className="piece-card__meta">
        <div className="piece-card__top">
          <TransitionLink
            to={`/pieces/${piece.slug}`}
            className="piece-card__title"
          >
            <span>{piece.nom}</span>
            <SuivantIcon className="icon" />
          </TransitionLink>
          <span className="mono piece-card__ref">{piece.repere}</span>
        </div>

        {showText && <p className="piece-card__desc">{piece.texte}</p>}
      </div>
    </article>
  );
}
