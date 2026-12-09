import { EditionSection } from '../components/EditionSection';
import { Reveal } from '../components/Reveal';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import { TransitionLink } from '../context/TransitionContext';
import { coverCopy, seoDefaults } from '../data/brand';
import { carnetData } from '../data/editorial';
import { personnageMedia } from '../data/media';
import { usePageMeta } from '../hooks/usePageMeta';

export function HomePage() {
  usePageMeta({
    title: seoDefaults.accueilTitre,
    description: seoDefaults.accueilDescription,
    path: '/',
  });

  const { scrollToTarget } = useSmoothScroll();
  const coverPhoto = personnageMedia.campagne;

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

      <EditionSection id="edition" headingAs="h2" />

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
                  src={carnetData.detailTempe.src}
                  alt={carnetData.detailTempe.alt}
                  width={carnetData.detailTempe.width}
                  height={carnetData.detailTempe.height}
                  loading="lazy"
                  decoding="async"
                  className="carnet-teaser__img"
                />
              </TransitionLink>

              <div className="carnet-teaser__body">
                <h2 id="carnet-entree-titre" className="carnet-teaser__title">
                  {carnetData.titre}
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
