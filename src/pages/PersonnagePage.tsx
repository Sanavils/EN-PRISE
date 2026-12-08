import { Link } from 'react-router-dom';
import { DetailFrame } from '../components/DetailFrame';
import { EmblemeTeteSign, SuivantIcon } from '../components/Icons';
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
      <section className="page-hero" aria-labelledby="personnage-titre">
        <div className="container">
          <div className="page-hero__inner">
            <p className="mono section__eyebrow">{personnagePageData.repere}</p>
            <h1 id="personnage-titre" className="page-hero__title">
              {personnagePageData.titre}
            </h1>
            <p className="page-hero__lead">{studio.presentationCourte}</p>
          </div>
        </div>
      </section>

      <section className="section section--chalk">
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
              <figcaption className="character-figure__caption mono">
                <span>{media.silhouette.legende}</span>
                <span>01 / SILHOUETTE</span>
              </figcaption>
            </figure>

            <div className="character-text-col">
              <p className="character-text-col__lead">
                {personnagePageData.texte}
              </p>

              <DetailFrame
                media={media.barrette}
                caption={personnagePageData.legendePortrait}
              />

              <Link to="/collection" className="btn btn--primary-on-chalk">
                <span>{personnagePageData.lienCollection}</span>
                <SuivantIcon className="icon" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        className="section section--ink"
        aria-labelledby="studio-titre"
      >
        <div className="container">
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
              <figcaption className="identity-plate__caption mono">
                <span>{media.identite.legende}</span>
                <span>02 / EMBLÈME</span>
              </figcaption>
            </figure>

            <div className="studio-band__copy">
              <p className="mono section__eyebrow">{studio.repere}</p>
              <h2 id="studio-titre" className="section__title">
                {studio.signature}
              </h2>
              <p className="studio-band__text">{studio.texteDeMarque}</p>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.85rem',
                  paddingTop: '1rem',
                  borderTop: '1px solid var(--graphite)',
                  width: '100%',
                }}
              >
                <EmblemeTeteSign
                  style={{ width: '38px', height: '35px', color: 'var(--craie)' }}
                />
                <span className="mono" style={{ color: 'var(--argent)' }}>
                  EN PRISE — {studio.signature}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
