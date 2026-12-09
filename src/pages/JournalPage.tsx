import { Reveal } from '../components/Reveal';
import { TransitionLink } from '../context/TransitionContext';
import { coverCopy, seoDefaults, uiLabels } from '../data/brand';
import { carnetData } from '../data/editorial';
import { usePageMeta } from '../hooks/usePageMeta';

export function JournalPage() {
  usePageMeta({
    title: seoDefaults.carnetTitre,
    description: seoDefaults.carnetDescription,
    path: '/journal',
  });

  const { photoPrincipale } = carnetData;

  return (
    <>
      <section className="page-intro" aria-labelledby="carnet-titre">
        <div className="container">
          <div className="page-intro__inner">
            <p className="mono" style={{ color: 'var(--graphite)' }}>
              Carnet
            </p>
            <h1 id="carnet-titre" className="page-intro__title">
              {carnetData.titre}
            </h1>
          </div>
        </div>
      </section>

      <article>
        <div className="container">
          <div className="carnet-article">
            <p className="carnet-article__note">{carnetData.note}</p>

            <Reveal>
              <figure className="carnet-figure">
                <img
                  src={photoPrincipale.src}
                  alt={photoPrincipale.alt}
                  width={photoPrincipale.width}
                  height={photoPrincipale.height}
                  loading="eager"
                  decoding="async"
                  className="carnet-figure__img"
                />
                <figcaption className="mono carnet-figure__caption">
                  {carnetData.legendePhoto}
                </figcaption>
              </figure>
            </Reveal>

            <div className="carnet-foot">
              <TransitionLink to="/collection" className="text-link">
                {coverCopy.lien}
              </TransitionLink>
              <TransitionLink to="/personnage" className="text-link">
                {uiLabels.portraitLien}
              </TransitionLink>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
