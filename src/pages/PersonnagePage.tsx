import { DetailFrame } from '../components/DetailFrame';
import { EmblemeTeteSign, SuivantIcon } from '../components/Icons';
import { Reveal } from '../components/Reveal';
import { TransitionLink } from '../context/TransitionContext';
import { seoDefaults } from '../data/brand';
import { personnagePageData } from '../data/editorial';
import { usePageMeta } from '../hooks/usePageMeta';

export function PersonnagePage() {
  usePageMeta({
    title: seoDefaults.personnageTitre,
    description: seoDefaults.personnageDescription,
    path: '/personnage',
  });

  const { media, studio } = personnagePageData;

  return (
    <>
      <section className="page-intro" aria-labelledby="personnage-titre">
        <div className="container">
          <div className="page-intro__inner">
            <p className="mono eyebrow">{personnagePageData.repere}</p>
            <h1 id="personnage-titre" className="page-intro__title">
              {personnagePageData.titre}
            </h1>
            <p className="page-intro__lead">{studio.presentationCourte}</p>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="character-layout">
            <figure className="character-figure">
              <div className="character-figure__stage">
                <img
                  src={media.silhouette.src}
                  alt={media.silhouette.alt}
                  width={media.silhouette.width}
                  height={media.silhouette.height}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="character-figure__img"
                />
              </div>
            </figure>

            <div className="character-text-col">
              <p className="character-text-col__lead">
                {personnagePageData.texte}
              </p>

              <Reveal>
                <DetailFrame
                  media={media.barrette}
                  caption={personnagePageData.legendePortrait}
                />
              </Reveal>

              <TransitionLink
                to="/collection"
                className="btn btn--primary-on-chalk"
              >
                <span>{personnagePageData.lienCollection}</span>
                <SuivantIcon className="icon" />
              </TransitionLink>
            </div>
          </div>
        </div>
      </section>

      <section className="studio-section" aria-labelledby="studio-titre">
        <div className="container">
          <Reveal>
            <div className="studio-band">
              <figure>
                <img
                  src={media.identite.src}
                  alt={media.identite.alt}
                  width={media.identite.width}
                  height={media.identite.height}
                  loading="lazy"
                  decoding="async"
                  className="identity-plate__img"
                />
              </figure>

              <div className="studio-band__copy">
                <p className="mono eyebrow--on-ink">{studio.repere}</p>
                <h2 id="studio-titre" className="editorial-title">
                  {studio.signature}
                </h2>
                <p className="studio-band__text">{studio.texteDeMarque}</p>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.85rem',
                    paddingTop: '1rem',
                    borderTop: '1px solid var(--filet-sombre)',
                    width: '100%',
                  }}
                >
                  <EmblemeTeteSign
                    style={{
                      width: '34px',
                      height: '31px',
                      color: 'var(--craie)',
                    }}
                  />
                  <span className="mono" style={{ color: 'var(--argent)' }}>
                    EN PRISE — {studio.signature}
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
