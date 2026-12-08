import { useState, type FormEvent } from 'react';
import { isAlertServiceConfigured, siteConfig } from '../config/site';
import { alerteCopy } from '../data/brand';
import { collectionPrises01 } from '../data/collection';
import { BarretteSign, ValiderIcon } from './Icons';

type SubmitState = 'idle' | 'submitting' | 'success' | 'error' | 'unsubscribed';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function AlertSection() {
  const configured = isAlertServiceConfigured();
  const [email, setEmail] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);
  const [state, setState] = useState<SubmitState>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [unsubscribing, setUnsubscribing] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!siteConfig.alertEndpoint) return;

    const cleanEmail = email.trim();
    if (!EMAIL_PATTERN.test(cleanEmail)) {
      setState('error');
      setErrorMessage(alerteCopy.erreurSaisie);
      return;
    }

    setState('submitting');
    setErrorMessage(null);

    try {
      const response = await fetch(siteConfig.alertEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          email: cleanEmail,
          collection: collectionPrises01.id,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setSubmittedEmail(cleanEmail);
      setEmail('');
      setState('success');
    } catch {
      setState('error');
      setErrorMessage(alerteCopy.erreurEnvoi);
    }
  };

  const handleUnsubscribe = async () => {
    if (!siteConfig.unsubscribeEndpoint || !submittedEmail) return;
    setUnsubscribing(true);
    setErrorMessage(null);

    try {
      const response = await fetch(siteConfig.unsubscribeEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          email: submittedEmail,
          collection: collectionPrises01.id,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setState('unsubscribed');
      setSubmittedEmail(null);
    } catch {
      setErrorMessage(alerteCopy.erreurRetrait);
    } finally {
      setUnsubscribing(false);
    }
  };

  return (
    <section
      id="alerte-sortie"
      className="section section--ink alert-section"
      aria-labelledby="alerte-sortie-titre"
    >
      <div className="container">
        <div className="alert-grid">
          <div className="alert-copy">
            <p className="mono section__eyebrow">{collectionPrises01.repere}</p>
            <h2 id="alerte-sortie-titre" className="section__title">
              {alerteCopy.titre}
            </h2>
            <p className="section__lead">{alerteCopy.texte}</p>
            <p className="mono alert-notice__meta">{alerteCopy.precision}</p>
          </div>

          <div className="alert-panel">
            {!configured ? (
              <div className="alert-notice" role="status">
                <p className="mono alert-notice__status">
                  <BarretteSign className="detail-frame__barrette" />
                  <span>{collectionPrises01.statutLibelle}</span>
                </p>
                <p className="alert-notice__text">{alerteCopy.indisponible}</p>
                <p className="mono alert-notice__meta">{alerteCopy.precision}</p>
              </div>
            ) : state === 'success' ? (
              <div className="form-stack">
                <div className="form-feedback" role="status" aria-live="polite">
                  <ValiderIcon className="icon" />
                  <span>{alerteCopy.confirmation}</span>
                </div>
                {siteConfig.unsubscribeEndpoint && (
                  <div className="form-unsubscribe">
                    <button
                      type="button"
                      className="link-button"
                      onClick={handleUnsubscribe}
                      disabled={unsubscribing}
                    >
                      {alerteCopy.lienRetrait}
                    </button>
                    {errorMessage && (
                      <p className="mono" role="alert">
                        {errorMessage}
                      </p>
                    )}
                  </div>
                )}
              </div>
            ) : state === 'unsubscribed' ? (
              <div className="form-feedback" role="status" aria-live="polite">
                <ValiderIcon className="icon" />
                <span>{alerteCopy.apresRetrait}</span>
              </div>
            ) : (
              <form className="form-stack" onSubmit={handleSubmit} noValidate>
                <div className="field">
                  <label htmlFor="alerte-email" className="field__label">
                    {alerteCopy.champLabel}
                  </label>
                  <input
                    id="alerte-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    required
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      if (state === 'error') {
                        setState('idle');
                        setErrorMessage(null);
                      }
                    }}
                    aria-invalid={state === 'error'}
                    aria-describedby={errorMessage ? 'alerte-erreur' : 'alerte-precision'}
                    className="field__input"
                    disabled={state === 'submitting'}
                  />
                </div>

                {errorMessage && (
                  <p id="alerte-erreur" className="form-feedback form-feedback--error" role="alert">
                    {errorMessage}
                  </p>
                )}

                <button
                  type="submit"
                  className="btn btn--primary-on-ink"
                  disabled={state === 'submitting'}
                >
                  {state === 'submitting' ? alerteCopy.boutonEnvoi : alerteCopy.boutonActif}
                </button>

                <p id="alerte-precision" className="mono alert-notice__meta">
                  {alerteCopy.precision}
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
