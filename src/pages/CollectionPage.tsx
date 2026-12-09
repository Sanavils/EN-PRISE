import { Reveal } from '../components/Reveal';
import { TransitionLink } from '../context/TransitionContext';
import { collectionIndexCopy, seoDefaults, uiLabels } from '../data/brand';
import { editions } from '../data/collection';
import { shareImage } from '../data/media';
import { usePageMeta } from '../hooks/usePageMeta';

export function CollectionPage() {
  usePageMeta({
    title: seoDefaults.editionsIndexTitre,
    description: seoDefaults.editionsIndexDescription,
    path: '/collection',
    image: shareImage.src,
    imageAlt: shareImage.alt,
  });

  return (
    <>
      <section className="page-intro" aria-labelledby="editions-titre">
        <div className="container">
          <div className="page-intro__inner">
            <h1 id="editions-titre" className="page-intro__title">
              {collectionIndexCopy.titre}
            </h1>
            <p className="page-intro__lead">
              {collectionIndexCopy.introduction}
            </p>
          </div>
        </div>
      </section>

      <section
        className="editions-catalog"
        aria-label="Index des éditions EN PRISE"
      >
        <div className="container">
          <div className="editions-catalog__list">
            {editions.map((edition, idx) => (
              <Reveal
                key={edition.id}
                delay={idx * 90}
                className={
                  idx === 1
                    ? 'catalog-entry-col catalog-entry-col--offset'
                    : 'catalog-entry-col'
                }
              >
                <article className="catalog-entry">
                  <TransitionLink
                    to={edition.route}
                    className="catalog-entry__media"
                    tabIndex={-1}
                  >
                    <img
                      src={edition.couvertureDesktop.src}
                      alt={edition.couvertureDesktop.alt}
                      width={edition.couvertureDesktop.width}
                      height={edition.couvertureDesktop.height}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      className="catalog-entry__img"
                    />
                  </TransitionLink>

                  <div className="catalog-entry__info">
                    <div className="catalog-entry__meta mono">
                      <span>
                        {edition.chapitreNumero} · {edition.personnage}
                      </span>
                      <span>{edition.statutLibelle}</span>
                    </div>

                    <h2 className="catalog-entry__title">
                      <TransitionLink
                        to={edition.route}
                        className="edition-feature__title-link"
                      >
                        {edition.titre}
                      </TransitionLink>
                    </h2>

                    <p className="catalog-entry__excerpt">
                      {edition.extraitAccueil}
                    </p>

                    <div className="catalog-entry__actions">
                      <TransitionLink to={edition.route} className="text-link">
                        {uiLabels.decouvrirEdition}
                      </TransitionLink>
                      <TransitionLink
                        to={edition.portraitRoute}
                        className="mono catalog-entry__portrait-link"
                      >
                        {edition.portraitCta}
                      </TransitionLink>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
