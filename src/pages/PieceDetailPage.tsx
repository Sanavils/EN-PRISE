import { Link, useParams } from 'react-router-dom';
import {
  BarretteSign,
  PorteBriquetIcon,
  PorteClesIcon,
  SuivantIcon,
} from '../components/Icons';
import { ProductGallery } from '../components/ProductGallery';
import { isAlertServiceConfigured } from '../config/site';
import { alerteCopy } from '../data/brand';
import { collectionPrises01, getPieceBySlug } from '../data/collection';
import { usePageMeta } from '../hooks/usePageMeta';
import { NotFoundPage } from './NotFoundPage';

export function PieceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const piece = getPieceBySlug(slug);
  const otherPiece = piece ? getPieceBySlug(piece.autrePieceSlug) : undefined;

  usePageMeta({
    title: piece?.seoTitle ?? 'Page introuvable | EN PRISE',
    description: piece?.seoDescription ?? collectionPrises01.introduction,
    path: piece ? `/pieces/${piece.slug}` : '/pieces',
  });

  if (!piece) {
    return <NotFoundPage />;
  }

  const alertConfigured = isAlertServiceConfigured();
  const alertActionLabel = alertConfigured
    ? alerteCopy.boutonActif
    : alerteCopy.actionAttente;

  return (
    <>
      <nav className="breadcrumb" aria-label="Fil d’Ariane">
        <div className="container">
          <ol className="breadcrumb__list mono">
            <li>
              <Link to="/" className="breadcrumb__link">
                Accueil
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link to="/collection" className="breadcrumb__link">
                {collectionPrises01.titre}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">{piece.nom}</li>
          </ol>
        </div>
      </nav>

      <section className="section section--chalk">
        <div className="container">
          <div className="monolith-product">
            <div className="monolith-product__info">
              <header className="monolith-info__head">
                <div className="monolith-info__meta mono">
                  <span className="monolith-info__repere">
                    {piece.iconKey === 'porte-cles' ? (
                      <PorteClesIcon className="icon" />
                    ) : (
                      <PorteBriquetIcon className="icon" />
                    )}
                    <span>{piece.repere}</span>
                  </span>
                  <span className="monolith-info__status">
                    {piece.statutLibelle}
                  </span>
                </div>

                <h1 className="monolith-info__title">{piece.nom}</h1>
              </header>

              <p className="monolith-info__text">{piece.texte}</p>

              <p className="monolith-info__detail-note mono">
                <BarretteSign className="detail-frame__barrette" />
                <span>{piece.legendeDetail}</span>
              </p>

              <div className="monolith-info__actions">
                <Link to="/#alerte-sortie" className="btn btn--primary-on-chalk">
                  {alertActionLabel}
                </Link>
                {!alertConfigured && (
                  <p className="mono" style={{ color: 'var(--graphite)' }}>
                    {alerteCopy.indisponible}
                  </p>
                )}
              </div>

              {otherPiece && (
                <Link
                  to={`/pieces/${otherPiece.slug}`}
                  className="monolith-info__cross"
                >
                  <div>
                    <p
                      className="mono"
                      style={{ color: 'var(--graphite)', marginBottom: '0.3rem' }}
                    >
                      {otherPiece.repere}
                    </p>
                    <span className="text-action">
                      <span>{piece.autrePieceLabel}</span>
                      <SuivantIcon className="icon" />
                    </span>
                  </div>
                  <span className="monolith-info__cross-thumb" aria-hidden="true">
                    <img
                      src={otherPiece.galerie[0].src}
                      alt=""
                      width={otherPiece.galerie[0].width}
                      height={otherPiece.galerie[0].height}
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                </Link>
              )}
            </div>

            <div className="monolith-product__gallery">
              <ProductGallery pieceName={piece.nom} items={piece.galerie} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
