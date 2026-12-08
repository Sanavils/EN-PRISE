import { SuivantIcon } from '../components/Icons';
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
          <p className="mono eyebrow">Erreur 404</p>
          <p className="not-found__code" aria-hidden="true">
            404
          </p>
          <h1 id="introuvable-titre" className="editorial-title">
            {uiLabels.introuvableTitre}
          </h1>
          <div className="not-found__actions">
            <TransitionLink
              to="/collection"
              className="btn btn--primary-on-chalk"
            >
              <span>{uiLabels.introuvableAction}</span>
              <SuivantIcon className="icon" />
            </TransitionLink>
            <TransitionLink to="/" className="btn btn--ghost-on-chalk">
              {uiLabels.introuvableAccueil}
            </TransitionLink>
          </div>
        </div>
      </div>
    </section>
  );
}
