import { useEffect, useRef } from 'react';
import { EmblemeTeteSign } from '../components/Icons';
import { Reveal } from '../components/Reveal';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import { TransitionLink } from '../context/TransitionContext';
import { brand, homeCopy, seoDefaults, uiLabels } from '../data/brand';
import { editions } from '../data/collection';
import { carnetDuoMedia, homeCoverVideo, shareImage } from '../data/media';
import { usePageMeta } from '../hooks/usePageMeta';

export function HomePage() {
  usePageMeta({
    title: seoDefaults.accueilTitre,
    description: seoDefaults.accueilDescription,
    path: '/',
    image: shareImage.src,
    imageAlt: shareImage.alt,
  });

  const { scrollToTarget } = useSmoothScroll();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReduced) {
      video.pause();
      return;
    }

    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Fallback silencieux sur le poster si la lecture auto est bloquée
      });
    }
  }, []);

  return (
    <>
      <section className="cover" aria-labelledby="couverture-titre">
        <div className="cover__media cover__media--video">
          <video
            ref={videoRef}
            className="cover__video"
            src={homeCoverVideo.src}
            poster={homeCoverVideo.poster}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            aria-label={homeCoverVideo.ariaLabel}
          />
          <div className="cover__top-scrim" aria-hidden="true" />
          <div className="cover__bottom-scrim" aria-hidden="true" />
        </div>

        <div className="cover__content">
          <div className="cover__content-inner">
            <p className="mono cover__legend">{homeCopy.hero.label}</p>
            <h1 id="couverture-titre" className="cover__title">
              {homeCopy.hero.titre}
            </h1>
            <a
              href="#editions"
              className="text-link cover__link"
              onClick={(event) => {
                event.preventDefault();
                scrollToTarget('#editions');
              }}
            >
              {homeCopy.hero.cta}
            </a>
          </div>
        </div>
      </section>

      <section
        id="editions"
        className="home-editions"
        aria-labelledby="home-editions-titre"
      >
        <div className="container">
          <div className="section-bar">
            <h2 id="home-editions-titre" className="mono section-bar__label">
              {homeCopy.editionsSection.label}
            </h2>
            <TransitionLink to="/collection" className="text-link">
              {homeCopy.editionsSection.lienIndex}
            </TransitionLink>
          </div>

          <div className="home-editions__list">
            {editions.map((edition, idx) => (
              <Reveal key={edition.id} delay={idx * 90}>
                <article
                  className={`edition-feature${
                    idx === 1 ? ' edition-feature--reversed' : ''
                  }`}
                >
                  <TransitionLink
                    to={edition.route}
                    className="edition-feature__media"
                    tabIndex={-1}
                  >
                    <img
                      src={edition.couvertureDesktop.src}
                      alt={edition.couvertureDesktop.alt}
                      width={edition.couvertureDesktop.width}
                      height={edition.couvertureDesktop.height}
                      loading="lazy"
                      decoding="async"
                      className="edition-feature__img"
                    />
                  </TransitionLink>

                  <div className="edition-feature__body">
                    <p className="mono edition-feature__meta">
                      {edition.labelCouverture}
                    </p>
                    <h3 className="edition-feature__title">
                      <TransitionLink
                        to={edition.route}
                        className="edition-feature__title-link"
                      >
                        {edition.titre}
                      </TransitionLink>
                    </h3>
                    <p className="edition-feature__quote">
                      {edition.extraitAccueil}
                    </p>
                    <div className="edition-feature__foot">
                      <TransitionLink to={edition.route} className="text-link">
                        {uiLabels.decouvrirEdition}
                      </TransitionLink>
                      <span className="mono edition-feature__status">
                        {edition.statutLibelle}
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        className="manifesto-section"
        aria-label="Manifeste EN PRISE"
      >
        <div className="container">
          <Reveal>
            <div className="manifesto-grid">
              <div className="manifesto-mark">
                <EmblemeTeteSign className="manifesto-emblem" />
                <span className="mono manifesto-signature">
                  {brand.signature}
                </span>
              </div>

              <div className="manifesto-body">
                {brand.manifesteParagraphes.map((paragraph, idx) => (
                  <p
                    key={paragraph}
                    className={
                      idx === 1
                        ? 'manifesto-line manifesto-line--emphasis'
                        : 'manifesto-line'
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        className="home-carnet"
        aria-labelledby="home-carnet-titre"
      >
        <div className="container">
          <Reveal>
            <div className="home-carnet__grid">
              <TransitionLink
                to="/journal"
                className="home-carnet__media"
                tabIndex={-1}
              >
                <img
                  src={carnetDuoMedia.src}
                  alt={carnetDuoMedia.alt}
                  width={carnetDuoMedia.width}
                  height={carnetDuoMedia.height}
                  loading="lazy"
                  decoding="async"
                  className="home-carnet__img"
                />
              </TransitionLink>

              <div className="home-carnet__body">
                <p className="mono home-carnet__label">
                  {homeCopy.carnetSection.label}
                </p>
                <h2 id="home-carnet-titre" className="home-carnet__title">
                  {homeCopy.carnetSection.titre}
                </h2>
                <p className="home-carnet__text">
                  {homeCopy.carnetSection.texte}
                </p>
                <TransitionLink to="/journal" className="text-link">
                  {homeCopy.carnetSection.cta}
                </TransitionLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
