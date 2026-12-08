import { Link } from 'react-router-dom';
import { SuivantIcon } from '../components/Icons';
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
      className="section section--chalk not-found-section"
      aria-labelledby="introuvable-titre"
    >
      <div className="container">
        <div className="not-found">
          <p className="mono" style={{ color: 'var(--graphite)' }}>
            ERREUR 404
          </p>
          <p className="not-found__code" aria-hidden="true">
            404
          </p>
          <h1 id="introuvable-titre" className="section__title">
            {uiLabels.introuvableTitre}
          </h1>
          <div className="not-found__actions">
            <Link to="/collection" className="btn btn--primary-on-chalk">
              <span>{uiLabels.introuvableAction}</span>
              <SuivantIcon className="icon" />
            </Link>
            <Link to="/" className="btn btn--ghost-on-chalk">
              {uiLabels.introuvableAccueil}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
