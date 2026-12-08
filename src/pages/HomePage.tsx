import { Link } from 'react-router-dom';
import { AlertSection } from '../components/AlertSection';
import { DetailFrame } from '../components/DetailFrame';
import { EmblemeTeteSign, SuivantIcon } from '../components/Icons';
import { PieceCard } from '../components/PieceCard';
import { isAlertServiceConfigured } from '../config/site';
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
      <section className="home-split" aria-labelledby="hero-titre">
        <div className="home-split__left">
          <div className="hero-monument">
            <span className="hero-monument__wordmark">{brand.nom}</span>
            <EmblemeTeteSign className="hero-monument__emblem" />
          </div>

          <div className="hero-body">
            <p className="mono hero-body__repere">{homeCopy.hero.repere}</p>
            <h1 id="hero-titre" className="hero-body__title">
              {homeCopy.hero.titre}
            </h1>
            <p className="hero-body__chapo">{homeCopy.hero.chapo}</p>
            <div className="hero-body__actions">
              <Link to="/collection" className="btn btn--primary-on-ink">
                <span>{homeCopy.hero.lienPrincipal}</span>
                <SuivantIcon className="icon" />
              </Link>
              <Link to="/#alerte-sortie" className="btn btn--ghost-on-ink">
                {alertActionLabel}
              </Link>
            </div>
          </div>

          <div className="hero-foot mono">
            <span>{collectionPrises01.titre}</span>
            <span>01 — 02</span>
          </div>
        </div>

        <div className="home-split__right">
          <div className="feed-block">
            <div className="feed-block__head mono">
              <span>00 · SILHOUETTE</span>
              <span>{brand.nom}</span>
            </div>
            <figure className="feed-silhouette">
              <div className="feed-silhouette__stage">
                <img
                  src={silhouette.src}
                  alt={silhouette.alt}
                  width={silhouette.width}
                  height={silhouette.height}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="feed-silhouette__img"
                />
              </div>
              <figcaption className="mono" style={{ color: 'var(--graphite)' }}>
                {homeCopy.personnageApercu.titre}
              </figcaption>
            </figure>
          </div>

          <div className="feed-block" aria-label={collectionPrises01.titre}>
            <div className="feed-block__head mono">
              <span>{collectionPrises01.titre}</span>
              <span>{collectionPrises01.statutLibelle}</span>
            </div>
            <div className="home-pieces">
              {pieces.map((piece) => (
                <PieceCard key={piece.slug} piece={piece} />
              ))}
            </div>
          </div>

          <div className="feed-block" aria-labelledby="accueil-personnage-titre">
            <div className="feed-block__head mono">
              <span>{homeCopy.personnageApercu.repere}</span>
              <span>03 · DÉTAIL</span>
            </div>
            <div className="feed-detail">
              <DetailFrame
                media={barrette}
                caption={homeCopy.personnageApercu.legendePortrait}
              />
              <div className="feed-detail__copy">
                <h2 id="accueil-personnage-titre" className="section__title">
                  {homeCopy.personnageApercu.titre}
                </h2>
                <Link to="/personnage" className="text-action">
                  <span>{homeCopy.personnageApercu.lien}</span>
                  <SuivantIcon className="icon" />
                </Link>
              </div>
            </div>
          </div>

          <div className="feed-block" aria-labelledby="accueil-journal-titre">
            <div className="feed-block__head mono">
              <span>{homeCopy.journalApercu.repere}</span>
              <span>04 · NOTE</span>
            </div>
            <div className="feed-journal">
              <h2 id="accueil-journal-titre" className="section__title">
                {homeCopy.journalApercu.titre}
              </h2>
              <p className="feed-journal__text">{homeCopy.journalApercu.texte}</p>
              <div className="feed-journal__stage">
                <img
                  src={journalProfil.src}
                  alt={journalProfil.alt}
                  width={journalProfil.width}
                  height={journalProfil.height}
                  loading="lazy"
                  decoding="async"
                  className="feed-journal__img"
                />
              </div>
              <div>
                <Link to="/journal" className="text-action">
                  <span>{homeCopy.journalApercu.lien}</span>
                  <SuivantIcon className="icon" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AlertSection />
    </>
  );
}
