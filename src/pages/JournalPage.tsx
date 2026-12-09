import { Reveal } from '../components/Reveal';
import { TransitionLink } from '../context/TransitionContext';
import { coverCopy, coverInesCopy, seoDefaults, uiLabels } from '../data/brand';
import { carnetNotes } from '../data/editorial';
import { usePageMeta } from '../hooks/usePageMeta';

export function JournalPage() {
  usePageMeta({
    title: seoDefaults.carnetTitre,
    description: seoDefaults.carnetDescription,
    path: '/journal',
  });

  const { palier, rainure } = carnetNotes;

  return (
    <>
      <section className="page-intro" aria-labelledby="carnet-page-titre">
        <div className="container">
          <div className="page-intro__inner">
            <h1 id="carnet-page-titre" className="page-intro__title">
              Carnet
            </h1>
          </div>
        </div>
      </section>

      <article id={palier.id} className="carnet-entry">
        <div className="container">
          <div className="carnet-article">
            <header className="carnet-entry__head">
              <p className="mono" style={{ color: 'var(--graphite)' }}>
                {palier.chapitre}
              </p>
              <h2 className="carnet-entry__title">{palier.titre}</h2>
            </header>

            <p className="carnet-article__note">{palier.note}</p>

            <Reveal>
              <figure className="carnet-figure">
                <img
                  src={palier.photoPrincipale.src}
                  alt={palier.photoPrincipale.alt}
                  width={palier.photoPrincipale.width}
                  height={palier.photoPrincipale.height}
                  loading="eager"
                  decoding="async"
                  className="carnet-figure__img"
                />
                <figcaption className="mono carnet-figure__caption">
                  {palier.legendePhoto}
                </figcaption>
              </figure>
            </Reveal>

            <div className="carnet-foot">
              <TransitionLink to="/collection" className="text-link">
                {coverCopy.lien}
              </TransitionLink>
              <TransitionLink to="/personnage" className="text-link">
                {uiLabels.portraitNaelLien}
              </TransitionLink>
            </div>
          </div>
        </div>
      </article>

      <article
        id={rainure.id}
        className="carnet-entry carnet-entry--second"
      >
        <div className="container">
          <Reveal>
            <div className="carnet-article">
              <header className="carnet-entry__head">
                <p className="mono" style={{ color: 'var(--graphite)' }}>
                  {rainure.chapitre}
                </p>
                <h2 className="carnet-entry__title">{rainure.titre}</h2>
              </header>

              <p className="carnet-article__note">{rainure.note}</p>

              <figure className="carnet-figure">
                <img
                  src={rainure.photoPrincipale.src}
                  alt={rainure.photoPrincipale.alt}
                  width={rainure.photoPrincipale.width}
                  height={rainure.photoPrincipale.height}
                  loading="lazy"
                  decoding="async"
                  className="carnet-figure__img"
                />
                <figcaption className="mono carnet-figure__caption">
                  {rainure.legendePhoto}
                </figcaption>
              </figure>

              <div className="carnet-foot">
                <TransitionLink
                  to="/editions/la-quatrieme-vue"
                  className="text-link"
                >
                  {coverInesCopy.titre}
                </TransitionLink>
                <TransitionLink to="/personnages/ines" className="text-link">
                  {uiLabels.portraitInesLien}
                </TransitionLink>
                <TransitionLink to="/" className="text-link">
                  {rainure.lienRetour}
                </TransitionLink>
              </div>
            </div>
          </Reveal>
        </div>
      </article>
    </>
  );
}
