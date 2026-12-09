import { TransitionLink } from '../context/TransitionContext';
import type { EditionData } from '../data/collection';
import { InscriptionSection } from './InscriptionSection';
import { Reveal } from './Reveal';

interface EditionSectionProps {
  edition: EditionData;
  id?: string;
  headingAs?: 'h1' | 'h2';
}

export function EditionSection({
  edition,
  id,
  headingAs = 'h2',
}: EditionSectionProps) {
  const Heading = headingAs;
  const headingId = `edition-titre-${edition.id}`;

  return (
    <section
      id={id}
      className="edition-section"
      aria-labelledby={headingId}
    >
      <div className="container">
        <header className="edition-header">
          <div className="edition-header__main">
            <p className="mono edition-header__chapter">
              {edition.labelCouverture}
            </p>
            <Heading id={headingId} className="edition-header__title">
              {edition.titre}
            </Heading>
            <p className="mono edition-header__status">
              {edition.statutLibelle}
            </p>
          </div>

          <div className="edition-header__side">
            {edition.paragraphesIntroduction.map((paragraph) => (
              <p key={paragraph} className="edition-header__text">
                {paragraph}
              </p>
            ))}

            <div className="edition-header__links">
              <TransitionLink to={edition.portraitRoute} className="text-link">
                {edition.portraitCta}
              </TransitionLink>
            </div>
          </div>
        </header>

        <div className="edition-grid">
          {edition.pieces.map((piece, idx) => {
            const cover = piece.galerie[0];
            const colClass =
              idx === 0 ? 'edition-study--first' : 'edition-study--second';

            return (
              <div key={piece.slug} className={colClass}>
                <Reveal delay={idx * 90}>
                  <TransitionLink
                    to={`/pieces/${piece.slug}`}
                    className="study-link"
                    aria-label={`${piece.code} ${piece.nom} — ${piece.fonctionAccessible}`}
                  >
                    <figure className="study-figure">
                      <div className="study-figure__frame">
                        <img
                          src={cover.src}
                          alt={cover.alt}
                          width={cover.width}
                          height={cover.height}
                          loading="lazy"
                          decoding="async"
                          className="study-figure__img"
                        />
                      </div>
                      <figcaption className="study-figure__caption">
                        <span className="study-figure__name">{piece.nom}</span>
                        <span className="mono study-figure__ref">
                          {piece.code} · {piece.statutLibelle}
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
