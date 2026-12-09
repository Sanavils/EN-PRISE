import { EditionSection } from '../components/EditionSection';
import { Reveal } from '../components/Reveal';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import { TransitionLink } from '../context/TransitionContext';
import { uiLabels } from '../data/brand';
import { getEditionById, type EditionId } from '../data/collection';
import { usePageMeta } from '../hooks/usePageMeta';

interface EditionPageProps {
  editionId: EditionId;
}

export function EditionPage({ editionId }: EditionPageProps) {
  const edition = getEditionById(editionId);
  const { scrollToTarget } = useSmoothScroll();

  usePageMeta({
    title: edition.seoTitle,
    description: edition.seoDescription,
    path: edition.route,
    image: edition.couvertureDesktop.src,
    imageAlt: edition.couvertureDesktop.alt,
  });

  const piecesAnchorId = `pieces-${edition.id}`;

  return (
    <>
      <section className="cover" aria-labelledby={`couverture-${edition.id}`}>
        <div className="cover__media">
          {edition.couvertureMobile ? (
            <picture>
              <source
                media="(max-width: 767px)"
                srcSet={edition.couvertureMobile.src}
              />
              <img
                src={edition.couvertureDesktop.src}
                alt={edition.couvertureDesktop.alt}
                width={edition.couvertureDesktop.width}
                height={edition.couvertureDesktop.height}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="cover__img cover__img--ines"
              />
            </picture>
          ) : (
            <img
              src={edition.couvertureDesktop.src}
              alt={edition.couvertureDesktop.alt}
              width={edition.couvertureDesktop.width}
              height={edition.couvertureDesktop.height}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="cover__img"
            />
          )}
          <div className="cover__top-scrim" aria-hidden="true" />
          <div className="cover__bottom-scrim" aria-hidden="true" />
        </div>

        <div className="cover__content">
          <div className="cover__content-inner">
            <p className="mono cover__legend">{edition.labelCouverture}</p>
            <h1 id={`couverture-${edition.id}`} className="cover__title">
              {edition.titre}
            </h1>
            <a
              href={`#${piecesAnchorId}`}
              className="text-link cover__link"
              onClick={(event) => {
                event.preventDefault();
                scrollToTarget(`#${piecesAnchorId}`);
              }}
            >
              {uiLabels.decouvrirPieces}
            </a>
          </div>
        </div>
      </section>

      <EditionSection id={piecesAnchorId} edition={edition} headingAs="h2" />

      <section
        className="chapter-bridge-section"
        aria-label="Prolonger la lecture"
      >
        <div className="container">
          <Reveal>
            <div className="chapter-bridge chapter-bridge--three">
              <div className="chapter-bridge__item">
                <p className="mono chapter-bridge__meta">Personnage</p>
                <h2 className="chapter-bridge__title">{edition.personnage}</h2>
                <TransitionLink
                  to={edition.portraitRoute}
                  className="text-link"
                >
                  {edition.portraitCta}
                </TransitionLink>
              </div>

              <div className="chapter-bridge__item">
                <p className="mono chapter-bridge__meta">Carnet</p>
                <h2 className="chapter-bridge__title">{edition.carnetTitre}</h2>
                <TransitionLink to={edition.carnetAnchor} className="text-link">
                  {uiLabels.lireNote}
                </TransitionLink>
              </div>

              <div className="chapter-bridge__item">
                <p className="mono chapter-bridge__meta">
                  {edition.voisinLabel}
                </p>
                <h2 className="chapter-bridge__title">{edition.voisinTitre}</h2>
                <TransitionLink to={edition.voisinRoute} className="text-link">
                  {uiLabels.decouvrirEdition}
                </TransitionLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
