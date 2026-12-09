import { TransitionLink } from '../context/TransitionContext';
import { uiLabels } from '../data/brand';
import { editionChapitreI, pieces } from '../data/collection';
import { InscriptionSection } from './InscriptionSection';
import { Reveal } from './Reveal';

interface EditionSectionProps {
  id?: string;
  headingAs?: 'h1' | 'h2';
}

export function EditionSection({
  id,
  headingAs = 'h2',
}: EditionSectionProps) {
  const Heading = headingAs;

  return (
    <section
      id={id}
      className="edition-section"
      aria-labelledby="edition-titre"
    >
      <div className="container">
        <header className="edition-header">
          <Heading id="edition-titre" className="edition-header__title">
            {editionChapitreI.titre}
          </Heading>
          <div className="edition-header__side">
            <p className="edition-header__text">
              {editionChapitreI.texteOuverture}
            </p>
            <TransitionLink to="/personnage" className="text-link">
              {uiLabels.portraitLien}
            </TransitionLink>
          </div>
        </header>

        <div className="edition-grid">
          {pieces.map((piece, idx) => {
            const cover = piece.galerie[0];
            const colClass =
              idx === 0 ? 'edition-study--first' : 'edition-study--second';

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
                          {piece.numero} / {piece.legendeSerie}
                        </span>
                      </figcaption>
                    </figure>
                  </TransitionLink>
                </Reveal>
              </div>
            );
          })}
        </div>

        <InscriptionSection />
      </div>
    </section>
  );
}
