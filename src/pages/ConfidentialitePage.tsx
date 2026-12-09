import { seoDefaults } from '../data/brand';
import { getConfidentialiteData } from '../data/legal';
import { usePageMeta } from '../hooks/usePageMeta';

export function ConfidentialitePage() {
  const data = getConfidentialiteData();

  usePageMeta({
    title: seoDefaults.confidentialiteTitre,
    description: data.intro,
    path: '/confidentialite',
  });

  const { responsableSlot } = data;

  return (
    <>
      <section className="page-intro" aria-labelledby="confidentialite-titre">
        <div className="container">
          <div className="page-intro__inner">
            <h1 id="confidentialite-titre" className="page-intro__title">
              {data.titre}
            </h1>
            <p className="page-intro__lead">{data.intro}</p>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <dl className="legal-list">
            {data.sections.map((section) => (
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
