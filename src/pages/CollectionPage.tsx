import { EditionSection } from '../components/EditionSection';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import { TransitionLink } from '../context/TransitionContext';
import { brand, seoDefaults } from '../data/brand';
import {
  editionChapitreI,
  editionChapitreII,
  editions,
} from '../data/collection';
import { usePageMeta } from '../hooks/usePageMeta';

export function CollectionPage() {
  usePageMeta({
    title: seoDefaults.editionsIndexTitre,
    description: seoDefaults.editionsIndexDescription,
    path: '/collection',
  });

  const { scrollToTarget } = useSmoothScroll();

  return (
    <>
      <section className="page-intro" aria-labelledby="editions-titre">
        <div className="container">
          <div className="page-intro__inner">
            <h1 id="editions-titre" className="page-intro__title">
              Éditions
            </h1>
            <p className="page-intro__lead">{brand.presentationCourte}</p>
          </div>

          <nav className="editions-summary" aria-label="Index des chapitres">
            {editions.map((edition) => (
              <div key={edition.id} className="editions-summary__row">
                <span className="mono editions-summary__chapter">
                  {edition.legendeCouverture}
                </span>
                <a
                  href={`#${edition.id}`}
                  className="editions-summary__title"
                  onClick={(event) => {
                    event.preventDefault();
                    scrollToTarget(`#${edition.id}`);
                  }}
                >
                  {edition.titre}
                </a>
                {edition.route !== '/collection' ? (
                  <TransitionLink to={edition.route} className="text-link">
                    Voir l’édition
                  </TransitionLink>
                ) : (
                  <TransitionLink to="/" className="text-link">
                    Couverture
                  </TransitionLink>
                )}
              </div>
            ))}
          </nav>
        </div>
      </section>

      <EditionSection
        id="les-heures-creuses"
        edition={editionChapitreI}
        headingAs="h2"
        borderTop
      />

      <EditionSection
        id="la-quatrieme-vue"
        edition={editionChapitreII}
        headingAs="h2"
        showChapterLink
        borderTop
      />
    </>
  );
}
