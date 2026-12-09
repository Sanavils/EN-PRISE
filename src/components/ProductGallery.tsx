import { useCallback, useEffect, useRef, useState } from 'react';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import { uiLabels } from '../data/brand';
import type { MediaItem } from '../data/media';
import {
  BarretteSign,
  CadreDetailSign,
  FermerIcon,
  PrecedentIcon,
  SuivantIcon,
  ZoomIcon,
} from './Icons';

interface ProductGalleryProps {
  pieceName: string;
  items: MediaItem[];
}

export function ProductGallery({ pieceName, items }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const { stopScroll, startScroll } = useSmoothScroll();

  const zoomTriggerRef = useRef<HTMLButtonElement>(null);
  const lightboxRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setActiveIndex(0);
    setLightboxOpen(false);
  }, [pieceName]);

  const current = items[activeIndex] ?? items[0];

  const showPrevious = useCallback(() => {
    setActiveIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  }, [items.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  }, [items.length]);

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
    requestAnimationFrame(() => {
      zoomTriggerRef.current?.focus();
    });
  }, []);

  useEffect(() => {
    if (!lightboxOpen) return;

    stopScroll();
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showPrevious();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        showNext();
      } else if (event.key === 'Tab' && lightboxRef.current) {
        const focusables = lightboxRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      startScroll();
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxOpen, closeLightbox, showPrevious, showNext, stopScroll, startScroll]);

  const indexLabel = `${String(activeIndex + 1).padStart(2, '0')} / ${String(
    items.length
  ).padStart(2, '0')}`;

  return (
    <div className="gallery" aria-label={`Galerie de ${pieceName}`}>
      <div className="gallery__main-col">
        <div
          className={`gallery__stage${current.isMacro ? ' gallery__stage--macro' : ''}`}
          onClick={() => setLightboxOpen(true)}
        >
          {current.isMacro && (
            <CadreDetailSign className="gallery__macro-corners" />
          )}
          <img
            key={current.id}
            src={current.src}
            alt={current.alt}
            width={current.width}
            height={current.height}
            loading={activeIndex === 0 ? 'eager' : 'lazy'}
            fetchPriority={activeIndex === 0 ? 'high' : 'auto'}
            decoding="async"
            className={`gallery__img${current.isMacro ? ' gallery__img--macro' : ''}`}
          />
          <button
            ref={zoomTriggerRef}
            type="button"
            className="icon-button gallery__zoom-btn"
            aria-label={`${uiLabels.galerieAgrandir} — ${current.legende}`}
            onClick={(event) => {
              event.stopPropagation();
              setLightboxOpen(true);
            }}
          >
            <ZoomIcon className="icon" />
          </button>
        </div>

        <div className="gallery__bar">
          <div className="gallery__caption-group">
            <span className="mono gallery__counter">{indexLabel}</span>
            {current.isMacro && (
              <BarretteSign className="detail-frame__barrette" />
            )}
            <span className="gallery__caption">{current.legende}</span>
          </div>

          <div className="gallery__controls">
            <button
              type="button"
              className="icon-button"
              aria-label={uiLabels.galeriePrecedente}
              onClick={showPrevious}
            >
              <PrecedentIcon className="icon" />
            </button>
            <button
              type="button"
              className="icon-button"
              aria-label={uiLabels.galerieSuivante}
              onClick={showNext}
            >
              <SuivantIcon className="icon" />
            </button>
          </div>
        </div>
      </div>

      <div
        className={`gallery__thumbs${items.length === 2 ? ' gallery__thumbs--two' : ''}`}
        role="group"
        aria-label="Miniatures"
      >
        {items.map((item, idx) => {
          const selected = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              className={`gallery__thumb${selected ? ' is-selected' : ''}`}
              aria-pressed={selected}
              aria-current={selected ? 'true' : undefined}
              aria-label={`Afficher ${item.legende}`}
              onClick={() => setActiveIndex(idx)}
            >
              <span className="gallery__thumb-img-wrap">
                <img
                  src={item.src}
                  alt=""
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  decoding="async"
                  className="gallery__thumb-img"
                />
              </span>
              <span className="gallery__thumb-label mono">
                {selected && <BarretteSign className="gallery__thumb-marker" />}
                <span>{String(idx + 1).padStart(2, '0')}</span>
              </span>
            </button>
          );
        })}
      </div>

      {lightboxOpen && (
        <div
          ref={lightboxRef}
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${pieceName} — ${current.legende}`}
        >
          <div className="lightbox__top">
            <span className="mono">
              {pieceName} · {indexLabel}
            </span>
            <button
              ref={closeButtonRef}
              type="button"
              className="icon-button icon-button--ink"
              aria-label={uiLabels.galerieFermer}
              onClick={closeLightbox}
            >
              <FermerIcon className="icon" />
            </button>
          </div>

          <div className="lightbox__body">
            <div className="lightbox__figure">
              <img
                key={current.id}
                src={current.src}
                alt={current.alt}
                width={current.width}
                height={current.height}
                className="lightbox__img"
              />
            </div>
          </div>

          <div className="lightbox__bottom">
            <p className="gallery__caption" style={{ color: 'var(--craie)' }}>
              {current.legende}
            </p>
            <div className="lightbox__controls">
              <button
                type="button"
                className="icon-button icon-button--ink"
                aria-label={uiLabels.galeriePrecedente}
                onClick={showPrevious}
              >
                <PrecedentIcon className="icon" />
              </button>
              <button
                type="button"
                className="icon-button icon-button--ink"
                aria-label={uiLabels.galerieSuivante}
                onClick={showNext}
              >
                <SuivantIcon className="icon" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
