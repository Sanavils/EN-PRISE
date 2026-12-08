import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { BarretteSign, ContactIcon, ValiderIcon } from '../components/Icons';
import { isContactServiceConfigured, siteConfig } from '../config/site';
import { contactCopy, seoDefaults } from '../data/brand';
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
      <section className="page-hero" aria-labelledby="contact-titre">
        <div className="container">
          <div className="page-hero__inner">
            <p className="mono section__eyebrow">{contactCopy.repere}</p>
            <h1 id="contact-titre" className="page-hero__title">
              {contactCopy.titre}
            </h1>
            <p className="page-hero__lead">{contactCopy.accroche}</p>
          </div>
        </div>
      </section>

      <section className="section section--chalk">
        <div className="container">
          <div className="narrow-section">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <p className="mono" style={{ color: 'var(--graphite)' }}>
                CANAL STUDIO
              </p>
              <p className="section__lead">
                Pour toute question relative au personnage, aux deux pièces de Prises / 01 ou à la sortie à venir.
              </p>
              {siteConfig.contactEmail && (
                <div className="info-box">
                  <p className="mono" style={{ color: 'var(--graphite)' }}>
                    ADRESSE DIRECTE
                  </p>
                  <a
                    href={`mailto:${siteConfig.contactEmail}`}
                    className="text-action"
                  >
                    <ContactIcon className="icon" />
                    <span>{siteConfig.contactEmail}</span>
                  </a>
                </div>
              )}
            </div>

            <div>
              {!configured ? (
                <div className="info-box" role="status">
                  <p className="mono" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                    <BarretteSign className="detail-frame__barrette" />
                    <span>PRÉ-LANCEMENT</span>
                  </p>
                  <p style={{ fontSize: '1.125rem', fontWeight: 500 }}>
                    {contactCopy.indisponible}
                  </p>
                  <p style={{ color: 'var(--graphite)', lineHeight: 1.55 }}>
                    {contactCopy.indisponibleDetail}
                  </p>
                  <div style={{ paddingTop: '0.5rem' }}>
                    <Link to="/collection" className="text-action">
                      Découvrir Prises / 01
                    </Link>
                  </div>
                </div>
              ) : !hasEndpoint ? (
                <div className="info-box">
                  <p className="mono" style={{ color: 'var(--graphite)' }}>
                    ÉCRIRE AU STUDIO
                  </p>
                  <p style={{ color: 'var(--graphite)', lineHeight: 1.55 }}>
                    Utilisez l’adresse studio indiquée ci-contre pour écrire directement à l’équipe EN PRISE.
                  </p>
                </div>
              ) : state === 'success' ? (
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
                    <p className="form-feedback form-feedback--error" role="alert">
                      {errorMessage}
                    </p>
                  )}

                  <div>
                    <button
                      type="submit"
                      className="btn btn--primary-on-chalk"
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
        </div>
      </section>
    </>
  );
}
