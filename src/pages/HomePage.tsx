import { Link } from 'react-router-dom';
import { AlertSection } from '../components/AlertSection';
import { DetailFrame } from '../components/DetailFrame';
import { CollectionIcon, JournalIcon, SuivantIcon } from '../components/Icons';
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
    ? homeCopy.hero.actionSecondaireActive
    : homeCopy.hero.actionSecondaireAttente;

  const silhouette = personnageMedia.silhouette;
  const barrette = personnageMedia.barrette;
  const journalProfil = galeries['a-lepaule'][1];

  return (
    <>
      <section className="hero" aria-labelledby="hero-titre">
        <div className="hero__copy">
          <div className="hero__top">
            <p className="hero__brand">{brand.nom}</p>
            <p className="mono hero__repere">{collectionPrises01.repere}</p>
          </div>

          <div className="hero__headline-group">
            <h1 id="hero-titre" className="hero__title">
              {collectionPrises01.accrocheCampagne}
            </h1>
            <p className="hero__text">{homeCopy.hero.texte}</p>
            <div className="hero__actions">
              <Link to="/collection" className="btn btn--primary-on-ink">
                <span>{homeCopy.hero.actionPrincipale}</span>
                <SuivantIcon className="icon" />
              </Link>
              <Link to="/#alerte-sortie" className="btn btn--ghost-on-ink">
                {alertActionLabel}
              </Link>
            </div>
          </div>

          <div className="hero__signature-line mono">
            <span>{brand.signature}</span>
            <span>{brand.descripteur}</span>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__portrait-stage">
            <img
              src={silhouette.src}
              alt={silhouette.alt}
              width={silhouette.width}
              height={silhouette.height}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="hero__portrait-img"
            />
          </div>
          <div className="hero__visual-caption mono">
            <span>{silhouette.legende}</span>
            <span>01 / 01</span>
          </div>
        </div>
      </section>

      <section
        className="section section--chalk"
        aria-labelledby="accueil-collection-titre"
      >
        <div className="container">
          <div className="section__header">
            <div>
              <p className="mono section__eyebrow">
                {collectionPrises01.repere}
              </p>
              <h2 id="accueil-collection-titre" className="section__title">
                {collectionPrises01.titre}
              </h2>
            </div>
            <p className="section__lead">{collectionPrises01.intro}</p>
          </div>

          <div className="pieces-grid">
            {pieces.map((piece) => (
              <PieceCard key={piece.slug} piece={piece} />
            ))}
          </div>
        </div>
      </section>

      <section
        className="section section--ink"
        aria-labelledby="accueil-personnage-titre"
      >
        <div className="container">
          <div className="editorial-split">
            <DetailFrame media={barrette} caption={barrette.legende} />

            <div className="editorial-split__copy">
              <p className="mono section__eyebrow">
                <CollectionIcon className="icon" style={{ display: 'inline', verticalAlign: 'middle', marginRight: '0.5rem' }} />
                Le personnage
              </p>
              <h2 id="accueil-personnage-titre" className="section__title">
                {homeCopy.personnage.titre}
              </h2>
              <p className="section__lead">{homeCopy.personnage.texte}</p>
              <Link to="/personnage" className="btn btn--ghost-on-ink">
                <span>{homeCopy.personnage.action}</span>
                <SuivantIcon className="icon" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        className="section section--chalk"
        aria-labelledby="accueil-journal-titre"
      >
        <div className="container">
          <div className="journal-preview">
            <div className="journal-preview__copy">
              <p className="mono section__eyebrow">
                <JournalIcon className="icon" style={{ display: 'inline', verticalAlign: 'middle', marginRight: '0.5rem' }} />
                {homeCopy.journal.repere}
              </p>
              <h2 id="accueil-journal-titre" className="section__title">
                {homeCopy.journal.titre}
              </h2>
              <p className="section__lead">{homeCopy.journal.texte}</p>
              <Link to="/journal" className="text-action">
                <span>{homeCopy.journal.action}</span>
                <SuivantIcon className="icon" />
              </Link>
            </div>

            <figure className="journal-preview__figure">
              <div className="journal-preview__img-wrap">
                <img
                  src={journalProfil.src}
                  alt={journalProfil.alt}
                  width={journalProfil.width}
                  height={journalProfil.height}
                  loading="lazy"
                  decoding="async"
                  className="journal-preview__img"
                />
              </div>
              <figcaption className="journal-preview__caption mono">
                <span>À l’épaule — {journalProfil.legende}</span>
                <span>PIÈCE 02</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <AlertSection />
    </>
  );
}
