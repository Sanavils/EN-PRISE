import { Link } from 'react-router-dom';
import { SuivantIcon } from '../components/Icons';
import { seoDefaults } from '../data/brand';
import { journalPageData } from '../data/editorial';
import { usePageMeta } from '../hooks/usePageMeta';

export function JournalPage() {
  usePageMeta({
    title: seoDefaults.journalTitre,
    description: seoDefaults.journalDescription,
    path: '/journal',
  });

  return (
    <>
      <section className="page-hero" aria-labelledby="journal-titre">
        <div className="container">
          <div className="page-hero__inner">
            <p className="mono section__eyebrow">{journalPageData.repere}</p>
            <h1 id="journal-titre" className="page-hero__title">
              {journalPageData.titre}
            </h1>
          </div>
        </div>
      </section>

      <article className="section section--chalk">
        <div className="container">
          <div className="journal-article">
            <div className="journal-article__grid">
              <div className="mono" style={{ color: 'var(--graphite)' }}>
                <p>02 / PORTE-BRIQUET</p>
                <p style={{ marginTop: '0.35rem' }}>À L’ÉPAULE</p>
              </div>
              <div className="journal-article__paragraphs">
                {journalPageData.paragraphes.map((paragraph) => (
                  <p key={paragraph} className="journal-article__p">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <div className="journal-diptych">
              {journalPageData.planches.map((planche, index) => (
                <figure key={planche.media.id} className="journal-plate">
                  <div className="journal-plate__stage">
                    <img
                      src={planche.media.src}
                      alt={planche.media.alt}
                      width={planche.media.width}
                      height={planche.media.height}
                      loading={index === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      className="journal-plate__img"
                    />
                  </div>
                  <figcaption className="journal-plate__caption mono">
                    <span>{planche.legende}</span>
                    <span>{planche.media.legende}</span>
                  </figcaption>
                </figure>
              ))}
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem',
                paddingTop: '1.5rem',
                borderTop: '1px solid var(--encre)',
              }}
            >
              <Link to="/pieces/a-lepaule" className="btn btn--primary-on-chalk">
                <span>{journalPageData.lienFin}</span>
                <SuivantIcon className="icon" />
              </Link>
              <Link to="/collection" className="text-action">
                <span>Voir la collection</span>
                <SuivantIcon className="icon" />
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
