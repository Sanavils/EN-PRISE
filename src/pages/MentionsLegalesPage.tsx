import { seoDefaults } from '../data/brand';
import { mentionsLegalesSlots } from '../data/legal';
import { usePageMeta } from '../hooks/usePageMeta';

export function MentionsLegalesPage() {
  usePageMeta({
    title: seoDefaults.mentionsTitre,
    description: 'Emplacements légaux configurables du site de pré-lancement EN PRISE.',
    path: '/mentions-legales',
  });

  return (
    <>
      <section className="page-hero" aria-labelledby="mentions-titre">
        <div className="container">
          <div className="page-hero__inner">
            <p className="mono section__eyebrow">Informations légales · Pré-lancement</p>
            <h1 id="mentions-titre" className="page-hero__title">
              Mentions légales
            </h1>
            <p className="page-hero__lead">
              Emplacements préparés pour la publication des informations légales avant mise en production. Aucune coordonnée fictive n’est publiée.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--chalk">
        <div className="container" style={{ paddingTop: '2.5rem', paddingBottom: '4rem' }}>
          <dl className="legal-list">
            {mentionsLegalesSlots.map((slot) => (
              <div key={slot.label} className="legal-row">
                <dt className="mono legal-row__label">{slot.label}</dt>
                <dd className={slot.value ? 'legal-row__value' : 'legal-row__pending'}>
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
