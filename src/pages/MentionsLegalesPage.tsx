import { seoDefaults } from '../data/brand';
import { mentionsLegalesSlots } from '../data/legal';
import { usePageMeta } from '../hooks/usePageMeta';

export function MentionsLegalesPage() {
  usePageMeta({
    title: seoDefaults.mentionsTitre,
    description:
      'Emplacements légaux configurables du site de pré-lancement EN PRISE.',
    path: '/mentions-legales',
  });

  return (
    <>
      <section className="page-intro" aria-labelledby="mentions-titre">
        <div className="container">
          <div className="page-intro__inner">
            <p className="mono eyebrow">Informations légales · Pré-lancement</p>
            <h1 id="mentions-titre" className="page-intro__title">
              Mentions légales
            </h1>
            <p className="page-intro__lead">
              Emplacements préparés pour la publication des informations légales avant mise en production. Aucune coordonnée fictive n’est publiée.
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <dl className="legal-list">
            {mentionsLegalesSlots.map((slot) => (
              <div key={slot.label} className="legal-row">
                <dt className="mono legal-row__label">{slot.label}</dt>
                <dd
                  className={
                    slot.value ? 'legal-row__value' : 'legal-row__pending'
                  }
                >
                  {slot.value ?? slot.pendingNote}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
