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
    description: piece?.seoDescription ?? collectionPrises01.intro,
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
          <div className="product-layout">
            <div className="product-gallery-col">
              <ProductGallery pieceName={piece.nom} items={piece.galerie} />
            </div>

            <div className="product-info-col">
              <header className="product-info__header">
                <div className="product-info__kicker mono">
                  <span>{piece.codeReference}</span>
                  <span className="product-info__type">
                    {piece.iconKey === 'porte-cles' ? (
                      <PorteClesIcon className="icon" />
                    ) : (
                      <PorteBriquetIcon className="icon" />
                    )}
                    <span>{piece.fonction}</span>
                  </span>
                </div>

                <h1 className="product-info__title">{piece.nom}</h1>

                <p className="product-info__status-line mono">
                  <BarretteSign className="detail-frame__barrette" />
                  <span>
                    {collectionPrises01.titre} · {piece.statutLibelle}
                  </span>
                </p>
              </header>

              <p className="product-info__accroche">{piece.accroche}</p>
              <p className="product-info__description">{piece.description}</p>

              <div className="product-info__reperes" aria-label="Points observés">
                {piece.reperesDetails.map((repere, idx) => (
                  <div key={repere} className="product-info__repere-row">
                    <span className="mono product-info__repere-num">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{repere}</span>
                  </div>
                ))}
              </div>

              <div className="product-info__actions">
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
                  className="product-crosslink"
                >
                  <div>
                    <p
                      className="mono"
                      style={{ color: 'var(--graphite)', marginBottom: '0.35rem' }}
                    >
                      {otherPiece.codeReference} · {otherPiece.fonction}
                    </p>
                    <span className="product-crosslink__action">
                      <span>{piece.autrePieceLabel}</span>
                      <SuivantIcon className="icon" />
                    </span>
                  </div>
                  <span className="product-crosslink__thumb" aria-hidden="true">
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
          </div>
        </div>
      </section>
    </>
  );
}
