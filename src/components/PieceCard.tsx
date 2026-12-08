import { Link } from 'react-router-dom';
import type { PieceData } from '../data/collection';
import { PorteBriquetIcon, PorteClesIcon, SuivantIcon } from './Icons';

interface PieceCardProps {
  piece: PieceData;
  showDescription?: boolean;
}

export function PieceCard({ piece, showDescription = false }: PieceCardProps) {
  const cover = piece.galerie[0];

  return (
    <article className="piece-card">
      <div>
        <div className="piece-card__meta mono">
          <span className="piece-card__ref">
            {piece.iconKey === 'porte-cles' ? (
              <PorteClesIcon className="icon" />
            ) : (
              <PorteBriquetIcon className="icon" />
            )}
            <span>
              Pièce {piece.numero} · {piece.fonction}
            </span>
          </span>
          <span className="piece-card__status">{piece.statutLibelle}</span>
        </div>

        <Link
          to={`/pieces/${piece.slug}`}
          className="piece-card__media-link"
          aria-label={`${piece.actionCarte} — ${piece.fonction}`}
        >
          <div className="piece-card__frame">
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
        </Link>

        <div className="piece-card__body">
          <div className="piece-card__title-row">
            <h3 className="piece-card__title">{piece.nom}</h3>
            <span className="mono piece-card__fonction">{piece.fonction}</span>
          </div>
          <p className="piece-card__accroche">{piece.accroche}</p>
          {showDescription && (
            <p className="product-info__description">{piece.description}</p>
          )}
        </div>
      </div>

      <div className="piece-card__footer">
        <Link to={`/pieces/${piece.slug}`} className="text-action">
          <span>{piece.actionCarte}</span>
          <SuivantIcon className="icon" />
        </Link>
      </div>
    </article>
  );
}
