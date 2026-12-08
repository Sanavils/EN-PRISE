import { Link } from 'react-router-dom';
import { AlertSection } from '../components/AlertSection';
import { PieceCard } from '../components/PieceCard';
import { seoDefaults } from '../data/brand';
import { collectionPrises01, pieces } from '../data/collection';
import { usePageMeta } from '../hooks/usePageMeta';

export function CollectionPage() {
  usePageMeta({
    title: seoDefaults.collectionTitre,
    description: seoDefaults.collectionDescription,
    path: '/collection',
  });

  return (
    <>
      <section className="page-hero" aria-labelledby="collection-titre">
        <div className="container">
          <div className="page-hero__inner">
            <p className="mono section__eyebrow">{collectionPrises01.repere}</p>
            <h1 id="collection-titre" className="page-hero__title">
              {collectionPrises01.titre}
            </h1>
            <p className="page-hero__lead">{collectionPrises01.introduction}</p>
          </div>
        </div>
      </section>

      <section className="collection-index" aria-label="Index des pièces">
        <div className="container">
          <div className="collection-index__row collection-index__row--head mono">
            <span>Réf.</span>
            <span>Nom</span>
            <span>Objet</span>
          </div>
          {pieces.map((piece) => (
            <Link
              key={piece.slug}
              to={`/pieces/${piece.slug}`}
              className="collection-index__row"
            >
              <span className="mono">{piece.numero}</span>
              <span className="collection-index__name">{piece.nom}</span>
              <span className="mono" style={{ color: 'var(--graphite)' }}>
                {piece.fonction}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section
        className="section section--chalk"
        aria-label="Les deux pièces de Prises / 01"
      >
        <div className="container">
          <div className="collection-grid">
            {pieces.map((piece) => (
              <PieceCard key={piece.slug} piece={piece} showText />
            ))}
          </div>
        </div>
      </section>

      <AlertSection />
    </>
  );
}
