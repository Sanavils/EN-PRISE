import { TransitionLink } from '../context/TransitionContext';
import type { EditionData } from '../data/collection';
import { InscriptionSection } from './InscriptionSection';
import { Reveal } from './Reveal';

interface EditionSectionProps {
  edition: EditionData;
  id?: string;
  headingAs?: 'h1' | 'h2';
  showChapterLink?: boolean;
  borderTop?: boolean;
}

export function EditionSection({
  edition,
  id,
  headingAs = 'h2',
  showChapterLink = false,
  borderTop = false,
}: EditionSectionProps) {
  const Heading = headingAs;
  const headingId = `edition-titre-${edition.id}`;

  return (
    <section
      id={id}
      className={`edition-section${borderTop ? ' edition-section--bordered' : ''}`}
      aria-labelledby={headingId}
    >
      <div className="container">
        <header className="edition-header">
          <div className="edition-header__main">
            <p className="mono edition-header__chapter">
              {edition.legendeCouverture}
            </p>
            <Heading id={headingId} className="edition-header__title">
              {edition.titre}
            </Heading>
          </div>

          <div className="edition-header__side">
            {edition.paragraphesOuverture.map((paragraph) => (
              <p key={paragraph} className="edition-header__text">
                {paragraph}
              </p>
            ))}

            <div className="edition-header__links">
              <TransitionLink to={edition.portraitRoute} className="text-link">
                {edition.portraitLabel}
              </TransitionLink>
              {showChapterLink && edition.route !== '/collection' && (
                <TransitionLink to={edition.route} className="text-link">
                  Voir l’édition
                </TransitionLink>
              )}
            </div>
          </div>
        </header>

        <div className="edition-grid">
          {edition.pieces.map((piece, idx) => {
            const cover = piece.galerie[0];
            const colClass =
              idx === 0 ? 'edition-study--first' : 'edition-study--second';
            const captionRef = piece.legendeSerie.startsWith(piece.numero)
              ? piece.legendeSerie
              : `${piece.numero} / ${piece.legendeSerie}`;

            return (
              <div key={piece.slug} className={colClass}>
                <Reveal delay={idx * 90}>
                  <TransitionLink
                    to={`/pieces/${piece.slug}`}
                    className="study-link"
                    aria-label={`${piece.nom} — ${piece.fonctionAccessible}`}
                  >
                    <figure className="study-figure">
                      <div className="study-figure__frame">
                        <img
                          src={cover.src}
                          alt={cover.alt}
                          width={cover.width}
                          height={cover.height}
                          loading={headingAs === 'h1' && idx === 0 ? 'eager' : 'lazy'}
                          decoding="async"
                          className="study-figure__img"
                        />
                      </div>
                      <figcaption className="study-figure__caption">
                        <span className="study-figure__name">{piece.nom}</span>
                        <span className="mono study-figure__ref">
                          {captionRef}
                        </span>
                      </figcaption>
                    </figure>
                  </TransitionLink>
                </Reveal>
              </div>
            );
          })}
        </div>

        <InscriptionSection edition={edition} />
      </div>
    </section>
  );
}
