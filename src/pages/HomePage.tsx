import { EditionSection } from '../components/EditionSection';
import { Reveal } from '../components/Reveal';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import { TransitionLink } from '../context/TransitionContext';
import { coverCopy, seoDefaults } from '../data/brand';
import { editionChapitreI, editionChapitreII } from '../data/collection';
import { carnetNotes } from '../data/editorial';
import { inesMedia, naelMedia } from '../data/media';
import { usePageMeta } from '../hooks/usePageMeta';

export function HomePage() {
  usePageMeta({
    title: seoDefaults.accueilTitre,
    description: seoDefaults.accueilDescription,
    path: '/',
  });

  const { scrollToTarget } = useSmoothScroll();
  const coverPhoto = naelMedia.campagne;

  return (
    <>
      <section className="cover" aria-labelledby="couverture-titre">
        <div className="cover__media">
          <img
            src={coverPhoto.src}
            alt={coverPhoto.alt}
            width={coverPhoto.width}
            height={coverPhoto.height}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="cover__img"
          />
          <div className="cover__top-scrim" aria-hidden="true" />
          <div className="cover__bottom-scrim" aria-hidden="true" />
        </div>

        <div className="cover__content">
          <div className="cover__content-inner">
            <p className="mono cover__legend">{coverCopy.legende}</p>
            <h1 id="couverture-titre" className="cover__title">
              {coverCopy.titre}
            </h1>
            <a
              href="#edition"
              className="text-link cover__link"
              onClick={(event) => {
                event.preventDefault();
                scrollToTarget('#edition');
              }}
            >
              {coverCopy.lien}
            </a>
          </div>
        </div>
      </section>

      <EditionSection id="edition" edition={editionChapitreI} headingAs="h2" />

      <section
        className="editions-index-section"
        aria-labelledby="index-editions-titre"
      >
        <div className="container">
          <Reveal>
            <div className="editions-index-header">
              <h2 id="index-editions-titre" className="mono editions-index__label">
                Éditions
              </h2>
              <TransitionLink to="/collection" className="text-link">
                Voir les deux chapitres
              </TransitionLink>
            </div>

            <div className="editions-index-grid">
              <TransitionLink
                to="/collection#les-heures-creuses"
                className="chapter-card"
              >
                <div className="chapter-card__media">
                  <img
                    src={naelMedia.campagne.src}
                    alt={naelMedia.campagne.alt}
                    width={naelMedia.campagne.width}
                    height={naelMedia.campagne.height}
                    loading="lazy"
                    decoding="async"
                    className="chapter-card__img"
                  />
                </div>
                <div className="chapter-card__meta">
                  <span className="chapter-card__title">
                    {editionChapitreI.titre}
                  </span>
                  <span className="mono chapter-card__ref">
                    {editionChapitreI.legendeCouverture}
                  </span>
                </div>
              </TransitionLink>

              <TransitionLink
                to="/editions/la-quatrieme-vue"
                className="chapter-card"
              >
                <div className="chapter-card__media">
                  <img
                    src={inesMedia.campagne.src}
                    alt={inesMedia.campagne.alt}
                    width={inesMedia.campagne.width}
                    height={inesMedia.campagne.height}
                    loading="lazy"
                    decoding="async"
                    className="chapter-card__img"
                  />
                </div>
                <div className="chapter-card__meta">
                  <span className="chapter-card__title">
                    {editionChapitreII.titre}
                  </span>
                  <span className="mono chapter-card__ref">
                    {editionChapitreII.legendeCouverture}
                  </span>
                </div>
              </TransitionLink>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        className="carnet-teaser-section"
        aria-labelledby="carnet-entree-titre"
      >
        <div className="container">
          <Reveal>
            <div className="carnet-teaser">
              <TransitionLink
                to="/journal"
                className="carnet-teaser__media"
                tabIndex={-1}
              >
                <img
                  src={carnetNotes.palier.detailTempe.src}
                  alt={carnetNotes.palier.detailTempe.alt}
                  width={carnetNotes.palier.detailTempe.width}
                  height={carnetNotes.palier.detailTempe.height}
                  loading="lazy"
                  decoding="async"
                  className="carnet-teaser__img"
                />
              </TransitionLink>

              <div className="carnet-teaser__body">
                <h2 id="carnet-entree-titre" className="carnet-teaser__title">
                  {carnetNotes.palier.titre}
                </h2>
                <TransitionLink to="/journal" className="text-link">
                  Carnet
                </TransitionLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
