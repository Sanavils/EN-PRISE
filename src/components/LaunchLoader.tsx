import { useEffect, useState } from 'react';
import { brand } from '../data/brand';
import { BarretteSign, EmblemeTeteSign } from './Icons';

interface LaunchLoaderProps {
  onComplete?: () => void;
}

/**
 * Rideau d'ouverture minimaliste EN PRISE.
 * Les effets des phases `loading` et `exiting` sont strictement séparés
 * afin que le timer de fin ne soit jamais annulé lors de la transition.
 */
export function LaunchLoader({ onComplete }: LaunchLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'loading' | 'exiting' | 'done'>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'done';
    }
    return 'loading';
  });

  // Verrouillage du scroll strictement limité à la phase `loading`
  useEffect(() => {
    if (phase === 'loading') {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      return () => {
        document.documentElement.style.overflow = '';
        document.body.style.overflow = '';
      };
    }
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
    return undefined;
  }, [phase]);

  // Phase 1 : progression 0 -> 100 % puis passage à `exiting`
  useEffect(() => {
    if (phase !== 'loading') return undefined;

    let rafId = 0;
    let exitTimer = 0;
    const duration = 900;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const ratio = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        exitTimer = window.setTimeout(() => {
          setPhase('exiting');
        }, 100);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(exitTimer);
    };
  }, [phase]);

  // Phase 2 : sortie du rideau puis démontage complet (`done`)
  useEffect(() => {
    if (phase !== 'exiting') return undefined;

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
    }, 580);

    return () => {
      window.clearTimeout(doneTimer);
    };
  }, [phase]);

  // Notification une fois totalement démonté
  useEffect(() => {
    if (phase === 'done') {
      onComplete?.();
    }
  }, [phase, onComplete]);

  if (phase === 'done') {
    return null;
  }

  return (
    <div
      className={`launch-loader${phase === 'exiting' ? ' is-exiting' : ''}`}
      role="status"
      aria-live="polite"
      aria-label={`Chargement de ${brand.nom} : ${progress}%`}
    >
      <div className="launch-loader__center">
        <div className="launch-loader__lockup">
          <EmblemeTeteSign className="launch-loader__emblem" />
          <span className="launch-loader__divider" aria-hidden="true" />
          <div className="launch-loader__brand-col">
            <span className="launch-loader__wordmark">{brand.nom}</span>
            <span className="launch-loader__subtitle">{brand.signature}</span>
          </div>
        </div>

        <div className="launch-loader__progress">
          <div className="launch-loader__meta mono">
            <span className="launch-loader__tag">
              <BarretteSign className="launch-loader__barrette" />
              <span>{brand.nom}</span>
            </span>
            <span className="launch-loader__percent">
              {String(progress).padStart(2, '0')}%
            </span>
          </div>
          <div className="launch-loader__track" aria-hidden="true">
            <div
              className="launch-loader__fill"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>
        </div>
      </div>

      <div className="launch-loader__band" aria-hidden="true" />
    </div>
  );
}
