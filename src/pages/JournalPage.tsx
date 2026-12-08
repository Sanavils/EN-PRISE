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
            <p className="page-hero__lead">{journalPageData.chapeau}</p>
          </div>
        </div>
      </section>

      <article className="section section--chalk">
        <div className="container">
          <div className="journal-article">
            <div className="journal-article__body">
              <div className="mono" style={{ color: 'var(--graphite)' }}>
                <p>PIÈCE 02 · À L’ÉPAULE</p>
                <p style={{ marginTop: '0.35rem' }}>PORTE-BRIQUET</p>
              </div>
              <p className="journal-article__text">{journalPageData.noteComplete}</p>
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
                  <figcaption className="journal-plate__caption">
                    <span className="journal-plate__obs">
                      {planche.observation}
                    </span>
                    <span className="mono journal-plate__angle">
                      {String(index + 1).padStart(2, '0')} · {planche.media.legende}
                    </span>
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
                <span>Voir À l’épaule</span>
                <SuivantIcon className="icon" />
              </Link>
              <Link to="/collection" className="text-action">
                <span>Retour à Prises / 01</span>
                <SuivantIcon className="icon" />
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
