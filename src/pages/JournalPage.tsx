import { SuivantIcon } from '../components/Icons';
import { Reveal } from '../components/Reveal';
import { TransitionLink } from '../context/TransitionContext';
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
      <section className="page-intro" aria-labelledby="journal-titre">
        <div className="container">
          <div className="page-intro__inner">
            <p className="mono eyebrow">{journalPageData.repere}</p>
            <h1 id="journal-titre" className="page-intro__title">
              {journalPageData.titre}
            </h1>
          </div>
        </div>
      </section>

      <article>
        <div className="container">
          <div className="journal-article">
            <div className="journal-article__paragraphs">
              {journalPageData.paragraphes.map((paragraph) => (
                <p key={paragraph} className="journal-article__p">
                  {paragraph}
                </p>
              ))}
            </div>

            <Reveal>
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
            </Reveal>

            <div className="journal-foot">
              <TransitionLink
                to="/pieces/a-lepaule"
                className="btn btn--primary-on-chalk"
              >
                <span>{journalPageData.lienFin}</span>
                <SuivantIcon className="icon" />
              </TransitionLink>
              <TransitionLink to="/collection" className="text-action">
                <span>Voir la collection</span>
                <SuivantIcon className="icon" />
              </TransitionLink>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
