import { Link } from 'react-router-dom';
import { DetailFrame } from '../components/DetailFrame';
import { EmblemeTeteSign, SuivantIcon } from '../components/Icons';
import { seoDefaults } from '../data/brand';
import { pieces } from '../data/collection';
import { personnagePageData } from '../data/editorial';
import { usePageMeta } from '../hooks/usePageMeta';

export function PersonnagePage() {
  usePageMeta({
    title: seoDefaults.personnageTitre,
    description: seoDefaults.personnageDescription,
    path: '/personnage',
  });

  const { media } = personnagePageData;

  return (
    <>
      <section className="page-hero" aria-labelledby="personnage-titre">
        <div className="container">
          <div className="page-hero__inner">
            <p className="mono section__eyebrow">{personnagePageData.repere}</p>
            <h1 id="personnage-titre" className="page-hero__title">
              {personnagePageData.titre}
            </h1>
            <p className="page-hero__lead">{personnagePageData.sousTitre}</p>
          </div>
        </div>
      </section>

      <section className="section section--chalk">
        <div className="container">
          <div className="character-showcase">
            <figure className="character-silhouette">
              <div className="character-silhouette__stage">
                <img
                  src={media.silhouette.src}
                  alt={media.silhouette.alt}
                  width={media.silhouette.width}
                  height={media.silhouette.height}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="character-silhouette__img"
                />
              </div>
              <figcaption className="hero__visual-caption mono">
                <span>{media.silhouette.legende}</span>
                <span>01 / SILHOUETTE</span>
              </figcaption>
            </figure>

            <div className="character-narrative">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <p className="character-narrative__quote">
                  {personnagePageData.texteDeMarque}
                </p>
                <p className="section__lead">{personnagePageData.descriptionCourte}</p>
              </div>

              <div className="character-pillars">
                {personnagePageData.reperes.map((item) => (
                  <div key={item.index} className="character-pillar">
                    <span className="mono" style={{ color: 'var(--graphite)' }}>
                      {item.index}
                    </span>
                    <div>
                      <h2 className="character-pillar__title">{item.titre}</h2>
                      <p className="character-pillar__text">{item.texte}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--ink" aria-label="Portrait, emblème et geste de la main">
        <div className="container">
          <div className="identity-plate">
            <figure className="identity-plate__figure">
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
                <span>02 / PORTRAIT & EMBLÈME</span>
              </figcaption>
            </figure>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', alignItems: 'flex-start' }}>
              <DetailFrame
                media={media.barrette}
                caption="03 / Le geste de la main — La barrette"
              />

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--graphite)', width: '100%' }}>
                <EmblemeTeteSign style={{ width: '48px', height: '44px', color: 'var(--craie)', flexShrink: 0 }} />
                <p className="mono" style={{ color: 'var(--argent)' }}>
                  D’une pièce à l’autre, cherchez le petit rectangle argenté dans sa frange.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--chalk" aria-label="Découvrir les deux poses">
        <div className="container">
          <div className="section__header" style={{ borderBottom: 'none' }}>
            <div>
              <p className="mono section__eyebrow">Prises / 01</p>
              <h2 className="section__title">Les deux premières poses</h2>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem' }}>
              {pieces.map((piece) => (
                <Link
                  key={piece.slug}
                  to={`/pieces/${piece.slug}`}
                  className="btn btn--ghost-on-chalk"
                >
                  <span>
                    {piece.nom} · {piece.fonction}
                  </span>
                  <SuivantIcon className="icon" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
