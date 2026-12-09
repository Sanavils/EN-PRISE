import { useState, type FormEvent } from 'react';
import { ValiderIcon } from '../components/Icons';
import { isContactServiceConfigured, siteConfig } from '../config/site';
import { TransitionLink } from '../context/TransitionContext';
import { contactCopy, seoDefaults, uiLabels } from '../data/brand';
import { usePageMeta } from '../hooks/usePageMeta';

type ContactState = 'idle' | 'submitting' | 'success' | 'error';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactPage() {
  usePageMeta({
    title: seoDefaults.contactTitre,
    description: seoDefaults.contactDescription,
    path: '/contact',
  });

  const configured = isContactServiceConfigured();
  const hasEndpoint = Boolean(siteConfig.contactEndpoint);
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [state, setState] = useState<ContactState>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!siteConfig.contactEndpoint) return;

    const cleanEmail = email.trim();
    const cleanMessage = message.trim();

    if (!EMAIL_PATTERN.test(cleanEmail)) {
      setState('error');
      setErrorMessage(contactCopy.erreurEmail);
      return;
    }

    if (cleanMessage.length === 0) {
      setState('error');
      setErrorMessage(contactCopy.erreurMessage);
      return;
    }

    setState('submitting');
    setErrorMessage(null);

    try {
      const response = await fetch(siteConfig.contactEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          email: cleanEmail,
          message: cleanMessage,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setEmail('');
      setMessage('');
      setState('success');
    } catch {
      setState('error');
      setErrorMessage(contactCopy.erreurEnvoi);
    }
  };

  return (
    <>
      <section className="page-intro" aria-labelledby="contact-titre">
        <div className="container">
          <div className="page-intro__inner">
            <h1 id="contact-titre" className="page-intro__title">
              {contactCopy.titre}
            </h1>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="narrow-section">
            {siteConfig.contactEmail && (
              <p style={{ marginBottom: '1.75rem' }}>
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="text-link"
                >
                  {siteConfig.contactEmail}
                </a>
              </p>
            )}

            {!configured ? (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  gap: '1.5rem',
                }}
              >
                <p style={{ color: 'var(--graphite)', lineHeight: 1.68 }}>
                  {contactCopy.indisponible}
                </p>
                <TransitionLink to="/collection" className="text-link">
                  {uiLabels.decouvrirEditions}
                </TransitionLink>
              </div>
            ) : !hasEndpoint ? null : state === 'success' ? (
              <div className="form-feedback" role="status" aria-live="polite">
                <ValiderIcon className="icon" />
                <span>{contactCopy.confirmation}</span>
              </div>
            ) : (
              <form className="form-stack" onSubmit={handleSubmit} noValidate>
                <div className="field">
                  <label htmlFor="contact-email" className="field__label">
                    {contactCopy.champEmail}
                  </label>
                  <input
                    id="contact-email"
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
                    className="field__input"
                    disabled={state === 'submitting'}
                  />
                </div>

                <div className="field">
                  <label htmlFor="contact-message" className="field__label">
                    {contactCopy.champMessage}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    value={message}
                    onChange={(event) => {
                      setMessage(event.target.value);
                      if (state === 'error') {
                        setState('idle');
                        setErrorMessage(null);
                      }
                    }}
                    className="field__textarea"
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
                      ? contactCopy.boutonEnvoi
                      : contactCopy.bouton}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
