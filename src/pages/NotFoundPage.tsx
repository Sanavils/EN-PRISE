import { TransitionLink } from '../context/TransitionContext';
import { seoDefaults, uiLabels } from '../data/brand';
import { usePageMeta } from '../hooks/usePageMeta';

export function NotFoundPage() {
  usePageMeta({
    title: seoDefaults.introuvableTitre,
    description: uiLabels.introuvableTitre,
    path: '/404',
  });

  return (
    <section
      className="not-found-section"
      aria-labelledby="introuvable-titre"
    >
      <div className="container">
        <div className="not-found">
          <p className="mono" style={{ color: 'var(--graphite)' }}>
            404
          </p>
          <h1 id="introuvable-titre" className="page-intro__title">
            {uiLabels.introuvableTitre}
          </h1>
          <TransitionLink to="/collection" className="text-link">
            {uiLabels.introuvableAction}
          </TransitionLink>
        </div>
      </div>
    </section>
  );
}
