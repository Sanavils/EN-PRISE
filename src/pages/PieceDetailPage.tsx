import { useParams } from 'react-router-dom';
import { DeplierIcon } from '../components/Icons';
import { ProductGallery } from '../components/ProductGallery';
import { TransitionLink } from '../context/TransitionContext';
import { uiLabels } from '../data/brand';
import { editionChapitreI, getPieceBySlug } from '../data/collection';
import { usePageMeta } from '../hooks/usePageMeta';
import { NotFoundPage } from './NotFoundPage';

export function PieceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const piece = getPieceBySlug(slug);
  const otherPiece = piece ? getPieceBySlug(piece.autrePieceSlug) : undefined;

  usePageMeta({
    title: piece?.seoTitle ?? 'Page introuvable — EN PRISE',
    description:
      piece?.seoDescription ?? editionChapitreI.paragraphesIntroduction[0],
    path: piece ? `/pieces/${piece.slug}` : '/pieces',
    image: piece?.galerie[0]?.src,
    imageAlt: piece?.galerie[0]?.alt,
  });

  if (!piece) {
    return <NotFoundPage />;
  }

  return (
    <section className="product-page">
      <div className="container">
        <div className="monolith-product">
          <div className="monolith-product__info">
            <header className="monolith-info__head">
              <div className="monolith-info__meta-row mono">
                <span>{piece.code}</span>
                <span>{piece.personnageChapitre}</span>
              </div>
              <h1 className="monolith-info__title">{piece.nom}</h1>
              <p className="mono monolith-info__status">{piece.statutLibelle}</p>
            </header>

            <p className="monolith-info__text">{piece.texte}</p>

            <details className="notice-disclosure">
              <summary className="notice-disclosure__summary">
                <span>{uiLabels.noticeTitre}</span>
                <DeplierIcon className="notice-disclosure__icon" />
              </summary>
              <p className="mono notice-disclosure__body">{piece.notice}</p>
            </details>

            {otherPiece && (
              <div className="monolith-info__next">
                <span className="mono monolith-info__next-label">
                  {piece.autrePieceCode}
                </span>
                <TransitionLink
                  to={`/pieces/${otherPiece.slug}`}
                  className="text-link"
                  aria-label={`${otherPiece.code} ${otherPiece.nom} — ${otherPiece.fonctionAccessible}`}
                >
                  {piece.autrePieceNom}
                </TransitionLink>
              </div>
            )}

            <div className="monolith-info__edition-back">
              <TransitionLink
                to={piece.editionRoute}
                className="mono edition-back-link"
              >
                ← {piece.editionTitre}
              </TransitionLink>
            </div>
          </div>

          <div className="monolith-product__gallery">
            <ProductGallery pieceName={piece.nom} items={piece.galerie} />
          </div>
        </div>
      </div>
    </section>
  );
}
