import { Reveal } from '../components/Reveal';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import { TransitionLink } from '../context/TransitionContext';
import { seoDefaults } from '../data/brand';
import { carnetEntries, carnetHeader } from '../data/editorial';
import { shareImage } from '../data/media';
import { usePageMeta } from '../hooks/usePageMeta';

export function JournalPage() {
  usePageMeta({
    title: seoDefaults.carnetTitre,
    description: seoDefaults.carnetDescription,
    path: '/journal',
    image: shareImage.src,
    imageAlt: shareImage.alt,
  });

  const { scrollToTarget } = useSmoothScroll();
  const { palier, rainure, presences } = carnetEntries;
  const narrativeEntries = [palier, rainure];

  return (
    <>
      <section className="page-intro" aria-labelledby="carnet-page-titre">
        <div className="container">
          <div className="page-intro__inner">
            <h1 id="carnet-page-titre" className="page-intro__title">
              {carnetHeader.titre}
            </h1>
            <p className="page-intro__lead">{carnetHeader.introduction}</p>
          </div>

          <nav className="carnet-toc" aria-label="Sommaire du carnet">
            {[palier, rainure, presences].map((entry) => (
              <a
                key={entry.id}
                href={`#${entry.id}`}
                className="carnet-toc__item"
                onClick={(event) => {
                  event.preventDefault();
                  scrollToTarget(`#${entry.id}`);
                }}
              >
                <span className="mono carnet-toc__num">{entry.numero}</span>
                <span className="carnet-toc__title">{entry.titre}</span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      {narrativeEntries.map((entry, idx) => (
        <article
          key={entry.id}
          id={entry.id}
          className={`carnet-entry${idx > 0 ? ' carnet-entry--bordered' : ''}`}
        >
          <div className="container">
            <Reveal>
              <div className="carnet-article">
                <div className="carnet-article__top">
                  <header className="carnet-entry__head">
                    <p className="mono carnet-entry__meta">{entry.meta}</p>
                    <h2 className="carnet-entry__title">{entry.titre}</h2>
                  </header>

                  <div className="carnet-article__paragraphs">
                    {entry.paragraphes.map((paragraph) => (
                      <p key={paragraph} className="carnet-article__note">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>

                <figure className="carnet-figure">
                  <img
                    src={entry.photo.src}
                    alt={entry.photo.alt}
                    width={entry.photo.width}
                    height={entry.photo.height}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    className="carnet-figure__img"
                  />
                  <figcaption className="mono carnet-figure__caption">
                    {entry.legendePhoto}
                  </figcaption>
                </figure>

                <div className="carnet-foot">
                  {entry.liens.map((lien) => (
                    <TransitionLink
                      key={lien.to}
                      to={lien.to}
                      className="text-link"
                    >
                      {lien.label}
                    </TransitionLink>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </article>
      ))}

      <article
        id={presences.id}
        className="carnet-entry carnet-entry--bordered"
      >
        <div className="container">
          <Reveal>
            <div className="carnet-article">
              <div className="carnet-article__top">
                <header className="carnet-entry__head">
                  <p className="mono carnet-entry__meta">{presences.meta}</p>
                  <h2 className="carnet-entry__title">{presences.titre}</h2>
                </header>

                <div className="carnet-article__paragraphs">
                  {presences.paragraphes.map((paragraph, pIdx) => (
                    <p
                      key={paragraph}
                      className={
                        pIdx === 1
                          ? 'carnet-article__note carnet-article__note--strong'
                          : 'carnet-article__note'
                      }
                    >
                      {paragraph}
                    </p>
                  ))}
                  <p className="mono carnet-entry__context">
                    {presences.noteContexte}
                  </p>
                </div>
              </div>

              <div className="presences-gallery">
                {presences.galerie.map((plate) => (
                  <figure
                    key={plate.id}
                    className={`presences-plate presences-plate--${plate.layout}`}
                  >
                    <div className="presences-plate__frame">
                      <img
                        src={plate.media.src}
                        alt={plate.media.alt}
                        width={plate.media.width}
                        height={plate.media.height}
                        loading="lazy"
                        decoding="async"
                        className="presences-plate__img"
                      />
                    </div>
                    <figcaption className="mono presences-plate__caption">
                      {plate.legende}
                    </figcaption>
                  </figure>
                ))}
              </div>

              <div className="carnet-foot">
                {presences.liens.map((lien) => (
                  <TransitionLink
                    key={lien.to}
                    to={lien.to}
                    className="text-link"
                  >
                    {lien.label}
                  </TransitionLink>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </article>
    </>
  );
}
