import { EmblemeTeteSign } from '../components/Icons';
import { Reveal } from '../components/Reveal';
import { TransitionLink } from '../context/TransitionContext';
import { coverCopy, seoDefaults, uiLabels } from '../data/brand';
import { portraitNaelData } from '../data/editorial';
import { usePageMeta } from '../hooks/usePageMeta';

export function PersonnagePage() {
  usePageMeta({
    title: seoDefaults.portraitNaelTitre,
    description: seoDefaults.portraitNaelDescription,
    path: '/personnage',
  });

  const { media } = portraitNaelData;

  return (
    <>
      <section className="page-intro" aria-labelledby="portrait-titre">
        <div className="container">
          <div className="page-intro__inner">
            <p className="mono" style={{ color: 'var(--graphite)' }}>
              {portraitNaelData.legende}
            </p>
            <h1 id="portrait-titre" className="page-intro__title">
              {portraitNaelData.titre}
            </h1>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="portrait-layout">
            <figure className="portrait-figure">
              <img
                src={media.silhouette.src}
                alt={media.silhouette.alt}
                width={media.silhouette.width}
                height={media.silhouette.height}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="portrait-figure__img"
              />
            </figure>

            <div className="portrait-body">
              <p className="portrait-body__text">{portraitNaelData.texte}</p>

              <Reveal>
                <figure className="portrait-detail">
                  <img
                    src={media.barrette.src}
                    alt={media.barrette.alt}
                    width={media.barrette.width}
                    height={media.barrette.height}
                    loading="lazy"
                    decoding="async"
                    className="portrait-detail__img"
                  />
                </figure>
              </Reveal>

              <div className="edition-header__links">
                <TransitionLink to="/collection" className="text-link">
                  {coverCopy.lien}
                </TransitionLink>
                <TransitionLink to="/personnages/ines" className="text-link">
                  {uiLabels.portraitInesLien}
                </TransitionLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="colophon-section" aria-label="EN PRISE">
        <div className="container">
          <Reveal>
            <div className="colophon-grid">
              <EmblemeTeteSign className="colophon-emblem" />
              <div className="colophon-copy">
                <p className="colophon-copy__lead">
                  {portraitNaelData.presentationCourte}
                </p>
                <p className="colophon-copy__text">
                  {portraitNaelData.texteStudio}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
