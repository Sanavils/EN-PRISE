import { AlertSection } from '../components/AlertSection';
import { DetailFrame } from '../components/DetailFrame';
import { EmblemeTeteSign, SuivantIcon } from '../components/Icons';
import { PieceCard } from '../components/PieceCard';
import { Reveal } from '../components/Reveal';
import { isAlertServiceConfigured } from '../config/site';
import { TransitionLink } from '../context/TransitionContext';
import { brand, homeCopy, seoDefaults } from '../data/brand';
import { collectionPrises01, pieces } from '../data/collection';
import { galeries, personnageMedia } from '../data/media';
import { usePageMeta } from '../hooks/usePageMeta';

export function HomePage() {
  usePageMeta({
    title: seoDefaults.accueilTitre,
    description: seoDefaults.accueilDescription,
    ogDescription: seoDefaults.partageDescription,
    path: '/',
  });

  const alertConfigured = isAlertServiceConfigured();
  const alertActionLabel = alertConfigured
    ? homeCopy.hero.lienSecondaireActif
    : homeCopy.hero.lienSecondaireAttente;

  const silhouette = personnageMedia.silhouette;
  const barrette = personnageMedia.barrette;
  const journalProfil = galeries['a-lepaule'][1];

  return (
    <>
      <section className="home-hero" aria-labelledby="hero-titre">
        <div className="home-hero__ink">
          <div className="home-hero__brand-row">
            <span className="home-hero__wordmark">{brand.nom}</span>
            <EmblemeTeteSign className="home-hero__emblem" />
          </div>

          <div className="home-hero__content">
            <p className="mono eyebrow--on-ink">{homeCopy.hero.repere}</p>
            <h1 id="hero-titre" className="home-hero__title">
              {homeCopy.hero.titre}
            </h1>
            <p className="home-hero__chapo">{homeCopy.hero.chapo}</p>
            <div className="home-hero__actions">
              <TransitionLink to="/collection" className="btn btn--primary-on-ink">
                <span>{homeCopy.hero.lienPrincipal}</span>
                <SuivantIcon className="icon" />
              </TransitionLink>
              <TransitionLink to="/#alerte-sortie" className="btn btn--ghost-on-ink">
                {alertActionLabel}
              </TransitionLink>
            </div>
          </div>
        </div>

        <div className="home-hero__visual">
          <div className="home-hero__silhouette">
            <img
              src={silhouette.src}
              alt={silhouette.alt}
              width={silhouette.width}
              height={silhouette.height}
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </div>
        </div>
      </section>

      <section
        className="home-pieces-band"
        aria-label={collectionPrises01.titre}
      >
        <div className="container">
          <div className="pieces-showcase">
            {pieces.map((piece, idx) => (
              <Reveal key={piece.slug} delay={idx * 100}>
                <PieceCard piece={piece} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        className="editorial-band"
        aria-labelledby="accueil-personnage-titre"
      >
        <div className="container">
          <Reveal>
            <div className="editorial-row">
              <DetailFrame
                media={barrette}
                caption={homeCopy.personnageApercu.legendePortrait}
              />

              <div className="editorial-copy">
                <p className="mono eyebrow">{homeCopy.personnageApercu.repere}</p>
                <h2 id="accueil-personnage-titre" className="editorial-title">
                  {homeCopy.personnageApercu.titre}
                </h2>
                <TransitionLink to="/personnage" className="text-action">
                  <span>{homeCopy.personnageApercu.lien}</span>
                  <SuivantIcon className="icon" />
                </TransitionLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        className="editorial-band"
        aria-labelledby="accueil-journal-titre"
      >
        <div className="container">
          <Reveal>
            <div className="editorial-row">
              <div className="editorial-copy">
                <p className="mono eyebrow">{homeCopy.journalApercu.repere}</p>
                <h2 id="accueil-journal-titre" className="editorial-title">
                  {homeCopy.journalApercu.titre}
                </h2>
                <p className="editorial-text">{homeCopy.journalApercu.texte}</p>
                <TransitionLink to="/journal" className="text-action">
                  <span>{homeCopy.journalApercu.lien}</span>
                  <SuivantIcon className="icon" />
                </TransitionLink>
              </div>

              <div className="editorial-photo">
                <img
                  src={journalProfil.src}
                  alt={journalProfil.alt}
                  width={journalProfil.width}
                  height={journalProfil.height}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <AlertSection />
    </>
  );
}
