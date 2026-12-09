import { useState, type FormEvent } from 'react';
import { isAlertServiceConfigured, siteConfig } from '../config/site';
import { inscriptionCopy } from '../data/brand';
import type { EditionData } from '../data/collection';
import { ValiderIcon } from './Icons';

type SubmitState = 'idle' | 'submitting' | 'success' | 'error' | 'unsubscribed';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface InscriptionSectionProps {
  edition: EditionData;
}

/**
 * Bloc d'inscription à la parution par édition.
 * Masqué intégralement si aucun service n'est configuré (VITE_ALERT_ENDPOINT).
 */
export function InscriptionSection({ edition }: InscriptionSectionProps) {
  const [email, setEmail] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);
  const [state, setState] = useState<SubmitState>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [unsubscribing, setUnsubscribing] = useState(false);

  if (!isAlertServiceConfigured()) {
    return null;
  }

  const inputId = `parution-email-${edition.id}`;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!siteConfig.alertEndpoint) return;

    const cleanEmail = email.trim();
    if (!EMAIL_PATTERN.test(cleanEmail)) {
      setState('error');
      setErrorMessage(inscriptionCopy.erreurSaisie);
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
          edition: edition.id,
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
      setErrorMessage(inscriptionCopy.erreurEnvoi);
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
          edition: edition.id,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setState('unsubscribed');
      setSubmittedEmail(null);
    } catch {
      setErrorMessage(inscriptionCopy.erreurEnvoi);
    } finally {
      setUnsubscribing(false);
    }
  };

  return (
    <div className="edition-inscription">
      <h3 className="edition-inscription__title">{edition.inscriptionTitre}</h3>

      {state === 'success' ? (
        <div className="form-stack">
          <div className="form-feedback" role="status" aria-live="polite">
            <ValiderIcon className="icon" />
            <span>{edition.inscriptionConfirmation}</span>
          </div>
          {siteConfig.unsubscribeEndpoint && (
            <div>
              <button
                type="button"
                className="link-button"
                onClick={handleUnsubscribe}
                disabled={unsubscribing}
              >
                {inscriptionCopy.desinscription}
              </button>
              {errorMessage && (
                <p className="mono" role="alert" style={{ marginTop: '0.5rem' }}>
                  {errorMessage}
                </p>
              )}
            </div>
          )}
        </div>
      ) : state === 'unsubscribed' ? (
        <div className="form-feedback" role="status" aria-live="polite">
          <ValiderIcon className="icon" />
          <span>{inscriptionCopy.desinscriptionConfirmee}</span>
        </div>
      ) : (
        <form className="form-stack" onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor={inputId} className="field__label">
              {inscriptionCopy.champLabel}
            </label>
            <input
              id={inputId}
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
              className="field__input"
              disabled={state === 'submitting'}
            />
          </div>

          {errorMessage && (
            <p className="form-feedback" role="alert">
              {errorMessage}
            </p>
          )}

          <div>
            <button
              type="submit"
              className="btn"
              disabled={state === 'submitting'}
            >
              {state === 'submitting'
                ? inscriptionCopy.boutonEnvoi
                : inscriptionCopy.bouton}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
