import { AlertSection } from '../components/AlertSection';
import { PieceCard } from '../components/PieceCard';
import { Reveal } from '../components/Reveal';
import { TransitionLink } from '../context/TransitionContext';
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
      <section className="page-intro" aria-labelledby="collection-titre">
        <div className="container">
          <div className="page-intro__inner">
            <p className="mono eyebrow">{collectionPrises01.repere}</p>
            <h1 id="collection-titre" className="page-intro__title">
              {collectionPrises01.titre}
            </h1>
            <p className="page-intro__lead">{collectionPrises01.introduction}</p>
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
            <TransitionLink
              key={piece.slug}
              to={`/pieces/${piece.slug}`}
              className="collection-index__row"
            >
              <span className="mono">{piece.numero}</span>
              <span className="collection-index__name">{piece.nom}</span>
              <span className="mono" style={{ color: 'var(--graphite)' }}>
                {piece.fonction}
              </span>
            </TransitionLink>
          ))}
        </div>
      </section>

      <section
        className="collection-pieces-band"
        aria-label="Les deux pièces de Prises / 01"
      >
        <div className="container">
          <div className="pieces-showcase">
            {pieces.map((piece, idx) => (
              <Reveal key={piece.slug} delay={idx * 100}>
                <PieceCard piece={piece} showText />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <AlertSection />
    </>
  );
}
