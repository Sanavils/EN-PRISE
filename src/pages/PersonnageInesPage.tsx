import { EmblemeTeteSign } from '../components/Icons';
import { Reveal } from '../components/Reveal';
import { TransitionLink } from '../context/TransitionContext';
import { coverInesCopy, seoDefaults, uiLabels } from '../data/brand';
import { portraitInesData } from '../data/editorial';
import { usePageMeta } from '../hooks/usePageMeta';

export function PersonnageInesPage() {
  usePageMeta({
    title: seoDefaults.portraitInesTitre,
    description: seoDefaults.portraitInesDescription,
    path: '/personnages/ines',
  });

  const { media } = portraitInesData;

  return (
    <>
      <section className="page-intro" aria-labelledby="portrait-ines-titre">
        <div className="container">
          <div className="page-intro__inner">
            <p className="mono" style={{ color: 'var(--graphite)' }}>
              {portraitInesData.legende}
            </p>
            <h1 id="portrait-ines-titre" className="page-intro__title">
              {portraitInesData.titre}
            </h1>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="portrait-layout">
            <figure className="portrait-figure portrait-figure--tall">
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
              <p className="portrait-body__text">{portraitInesData.texte}</p>

              <div className="edition-header__links">
                <TransitionLink
                  to="/editions/la-quatrieme-vue"
                  className="text-link"
                >
                  {coverInesCopy.lien}
                </TransitionLink>
                <TransitionLink to="/personnage" className="text-link">
                  {uiLabels.portraitNaelLien}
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
                  {portraitInesData.presentationCourte}
                </p>
                <p className="colophon-copy__text">
                  {portraitInesData.texteStudio}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
