import { seoDefaults } from '../data/brand';
import { mentionsLegalesSlots } from '../data/legal';
import { usePageMeta } from '../hooks/usePageMeta';

export function MentionsLegalesPage() {
  usePageMeta({
    title: seoDefaults.mentionsTitre,
    description: 'Informations légales du studio EN PRISE.',
    path: '/mentions-legales',
  });

  return (
    <>
      <section className="page-intro" aria-labelledby="mentions-titre">
        <div className="container">
          <div className="page-intro__inner">
            <h1 id="mentions-titre" className="page-intro__title">
              Mentions légales
            </h1>
            <p className="page-intro__lead">
              Les informations légales complètes seront publiées avant l’ouverture commerciale des éditions.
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
