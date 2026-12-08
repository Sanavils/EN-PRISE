import { seoDefaults } from '../data/brand';
import { confidentialiteData } from '../data/legal';
import { usePageMeta } from '../hooks/usePageMeta';

export function ConfidentialitePage() {
  usePageMeta({
    title: seoDefaults.confidentialiteTitre,
    description: confidentialiteData.intro,
    path: '/confidentialite',
  });

  const { responsableSlot } = confidentialiteData;

  return (
    <>
      <section className="page-intro" aria-labelledby="confidentialite-titre">
        <div className="container">
          <div className="page-intro__inner">
            <p className="mono eyebrow">{confidentialiteData.repere}</p>
            <h1 id="confidentialite-titre" className="page-intro__title">
              {confidentialiteData.titre}
            </h1>
            <p className="page-intro__lead">{confidentialiteData.intro}</p>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <dl className="legal-list">
            {confidentialiteData.sections.map((section) => (
              <div key={section.titre} className="legal-row">
                <dt className="mono legal-row__label">{section.titre}</dt>
                <dd className="legal-row__value">{section.texte}</dd>
              </div>
            ))}

            <div className="legal-row">
              <dt className="mono legal-row__label">{responsableSlot.label}</dt>
              <dd
                className={
                  responsableSlot.value
                    ? 'legal-row__value'
                    : 'legal-row__pending'
                }
              >
                {responsableSlot.value ?? responsableSlot.pendingNote}
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}
