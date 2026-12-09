import { EmblemeTeteSign } from '../components/Icons';
import { Reveal } from '../components/Reveal';
import { TransitionLink } from '../context/TransitionContext';
import { seoDefaults } from '../data/brand';
import { portraitInesData } from '../data/editorial';
import { usePageMeta } from '../hooks/usePageMeta';

export function PersonnageInesPage() {
  const { media } = portraitInesData;

  usePageMeta({
    title: seoDefaults.portraitInesTitre,
    description: seoDefaults.portraitInesDescription,
    path: '/personnages/ines',
    image: media.campagne.src,
    imageAlt: media.campagne.alt,
  });

  return (
    <>
      <section className="page-intro" aria-labelledby="portrait-ines-titre">
        <div className="container">
          <div className="page-intro__inner">
            <p className="mono page-intro__label">{portraitInesData.label}</p>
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
              <div className="portrait-body__paragraphs">
                {portraitInesData.paragraphes.map((paragraph) => (
                  <p key={paragraph} className="portrait-body__text">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="edition-header__links">
                <TransitionLink
                  to={portraitInesData.lienEdition.to}
                  className="text-link"
                >
                  {portraitInesData.lienEdition.label}
                </TransitionLink>
                <TransitionLink
                  to={portraitInesData.lienSecondaire.to}
                  className="text-link"
                >
                  {portraitInesData.lienSecondaire.label}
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
                {portraitInesData.colophonParagraphes.map((paragraph, idx) => (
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
