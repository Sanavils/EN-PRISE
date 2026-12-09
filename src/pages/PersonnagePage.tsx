import { EmblemeTeteSign } from '../components/Icons';
import { Reveal } from '../components/Reveal';
import { TransitionLink } from '../context/TransitionContext';
import { seoDefaults } from '../data/brand';
import { portraitNaelData } from '../data/editorial';
import { usePageMeta } from '../hooks/usePageMeta';

export function PersonnagePage() {
  const { media } = portraitNaelData;

  usePageMeta({
    title: seoDefaults.portraitNaelTitre,
    description: seoDefaults.portraitNaelDescription,
    path: '/personnage',
    image: media.campagne.src,
    imageAlt: media.campagne.alt,
  });

  return (
    <>
      <section className="page-intro" aria-labelledby="portrait-titre">
        <div className="container">
          <div className="page-intro__inner">
            <p className="mono page-intro__label">{portraitNaelData.label}</p>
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
              <div className="portrait-body__paragraphs">
                {portraitNaelData.paragraphes.map((paragraph) => (
                  <p key={paragraph} className="portrait-body__text">
                    {paragraph}
                  </p>
                ))}
              </div>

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
                <TransitionLink
                  to={portraitNaelData.lienEdition.to}
                  className="text-link"
                >
                  {portraitNaelData.lienEdition.label}
                </TransitionLink>
                <TransitionLink
                  to={portraitNaelData.lienSecondaire.to}
                  className="text-link"
                >
                  {portraitNaelData.lienSecondaire.label}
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
                {portraitNaelData.colophonParagraphes.map((paragraph, idx) => (
                  <p
                    key={paragraph}
                    className={
                      idx === 0
                        ? 'colophon-copy__lead'
                        : 'colophon-copy__text'
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
