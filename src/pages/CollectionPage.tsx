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
            <p className="mono section__eyebrow">
              {collectionPrises01.repere} · 02 pièces
            </p>
            <h1 id="collection-titre" className="page-hero__title">
              {collectionPrises01.titre}
            </h1>
            <p className="page-hero__lead">{collectionPrises01.intro}</p>
          </div>
        </div>
      </section>

      <section className="section section--chalk" aria-label="Les deux pièces de Prises / 01">
        <div className="container">
          <div className="pieces-grid">
            {pieces.map((piece) => (
              <PieceCard key={piece.slug} piece={piece} showDescription />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--chalk">
        <div className="container">
          <div className="section__header" style={{ borderBottom: 'none' }}>
            <div>
              <p className="mono section__eyebrow">Note de dessin</p>
              <p className="section__lead">
                Comment la pose assise d’À l’épaule a trouvé sa place autour du briquet.
              </p>
            </div>
            <Link to="/journal" className="text-action">
              Lire « Trouver la prise »
            </Link>
          </div>
        </div>
      </section>

      <AlertSection />
    </>
  );
}
