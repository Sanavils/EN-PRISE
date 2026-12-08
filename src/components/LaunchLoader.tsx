import { useEffect, useState } from 'react';
import { brand } from '../data/brand';
import { collectionPrises01 } from '../data/collection';
import { BarretteSign, EmblemeTeteSign } from './Icons';

interface LaunchLoaderProps {
  onComplete?: () => void;
}

/**
 * Rideau de chargement d'ouverture inspiré de hassenarkab.com :
 * fond encre plein écran, emblème + filet + logotype EN PRISE centrés,
 * barre de progression monospace et relevé vertical du rideau.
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

  useEffect(() => {
    if (phase === 'done') {
      onComplete?.();
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    let rafId = 0;
    let exitTimer = 0;
    let doneTimer = 0;
    const duration = 1050;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const ratio = Math.min(1, elapsed / duration);
      // Courbe fluide rapide puis précision finale à 100%
      const eased = 1 - Math.pow(1 - ratio, 3);
      const nextValue = Math.round(eased * 100);
      setProgress(nextValue);

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        exitTimer = window.setTimeout(() => {
          setPhase('exiting');
          doneTimer = window.setTimeout(() => {
            setPhase('done');
            onComplete?.();
          }, 560);
        }, 140);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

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
            <span className="launch-loader__signature mono">
              {brand.signature}
            </span>
          </div>
        </div>

        <div className="launch-loader__progress">
          <div className="launch-loader__meta mono">
            <span className="launch-loader__tag">
              <BarretteSign className="launch-loader__barrette" />
              <span>{collectionPrises01.repere}</span>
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
