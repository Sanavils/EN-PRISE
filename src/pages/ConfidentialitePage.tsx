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
      <section className="page-hero" aria-labelledby="confidentialite-titre">
        <div className="container">
          <div className="page-hero__inner">
            <p className="mono section__eyebrow">{confidentialiteData.repere}</p>
            <h1 id="confidentialite-titre" className="page-hero__title">
              {confidentialiteData.titre}
            </h1>
            <p className="page-hero__lead">{confidentialiteData.intro}</p>
          </div>
        </div>
      </section>

      <section className="section section--chalk">
        <div className="container" style={{ paddingTop: '2.5rem', paddingBottom: '4rem' }}>
          <dl className="legal-list">
            {confidentialiteData.sections.map((section) => (
              <div key={section.titre} className="legal-row">
                <dt className="mono legal-row__label">{section.titre}</dt>
                <dd className="legal-row__value">{section.texte}</dd>
              </div>
            ))}

            <div className="legal-row">
              <dt className="mono legal-row__label">{responsableSlot.label}</dt>
              <dd className={responsableSlot.value ? 'legal-row__value' : 'legal-row__pending'}>
                {responsableSlot.value ?? responsableSlot.pendingNote}
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}
