import { EditionSection } from '../components/EditionSection';
import { Reveal } from '../components/Reveal';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import { TransitionLink } from '../context/TransitionContext';
import { coverInesCopy, seoDefaults } from '../data/brand';
import { editionChapitreI, editionChapitreII } from '../data/collection';
import { carnetNotes } from '../data/editorial';
import { inesMedia } from '../data/media';
import { usePageMeta } from '../hooks/usePageMeta';

export function EditionInesPage() {
  usePageMeta({
    title: seoDefaults.editionInesTitre,
    description: seoDefaults.editionInesDescription,
    path: '/editions/la-quatrieme-vue',
  });

  const { scrollToTarget } = useSmoothScroll();

  return (
    <>
      <section className="cover" aria-labelledby="couverture-ines-titre">
        <div className="cover__media cover__media--ines">
          <picture>
            <source
              media="(max-width: 767px)"
              srcSet={inesMedia.couvertureMobile.src}
            />
            <img
              src={inesMedia.campagne.src}
              alt={inesMedia.campagne.alt}
              width={inesMedia.campagne.width}
              height={inesMedia.campagne.height}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="cover__img cover__img--ines"
            />
          </picture>
          <div className="cover__top-scrim" aria-hidden="true" />
          <div className="cover__bottom-scrim" aria-hidden="true" />
        </div>

        <div className="cover__content">
          <div className="cover__content-inner">
            <p className="mono cover__legend">{coverInesCopy.legende}</p>
            <h1 id="couverture-ines-titre" className="cover__title">
              {coverInesCopy.titre}
            </h1>
            <a
              href="#edition-ines"
              className="text-link cover__link"
              onClick={(event) => {
                event.preventDefault();
                scrollToTarget('#edition-ines');
              }}
            >
              {coverInesCopy.lien}
            </a>
          </div>
        </div>
      </section>

      <EditionSection
        id="edition-ines"
        edition={editionChapitreII}
        headingAs="h2"
      />

      <section
        className="chapter-bridge-section"
        aria-label="Carnet et premier chapitre"
      >
        <div className="container">
          <Reveal>
            <div className="chapter-bridge">
              <div className="chapter-bridge__item">
                <p className="mono chapter-bridge__meta">Carnet</p>
                <h2 className="chapter-bridge__title">
                  {carnetNotes.rainure.titre}
                </h2>
                <TransitionLink
                  to="/journal#dans-la-rainure"
                  className="text-link"
                >
                  Carnet
                </TransitionLink>
              </div>

              <div className="chapter-bridge__item">
                <p className="mono chapter-bridge__meta">
                  {editionChapitreI.legendeCouverture}
                </p>
                <h2 className="chapter-bridge__title">
                  {editionChapitreI.titre}
                </h2>
                <TransitionLink to="/" className="text-link">
                  {carnetNotes.rainure.lienRetour}
                </TransitionLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
