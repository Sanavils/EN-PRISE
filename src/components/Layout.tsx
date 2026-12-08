import { useEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import { TransitionLink } from '../context/TransitionContext';
import { brand, footerLinks, navigation, uiLabels } from '../data/brand';
import { EmblemeTeteSign, FermerIcon, MenuIcon } from './Icons';

export function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const { stopScroll, startScroll, scrollToTop, scrollToTarget } =
    useSmoothScroll();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (location.hash) {
      const hash = location.hash;
      const timer = window.setTimeout(() => {
        scrollToTarget(hash);
      }, 60);
      return () => window.clearTimeout(timer);
    }
    scrollToTop(true);
    return undefined;
  }, [location.pathname, location.hash, scrollToTop, scrollToTarget]);

  useEffect(() => {
    if (!menuOpen) return;

    stopScroll();
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      startScroll();
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen, stopScroll, startScroll]);

  const handleCloseMenu = () => {
    setMenuOpen(false);
    menuButtonRef.current?.focus();
  };

  const isNavItemActive = (to: string) => {
    if (to.includes('#')) {
      return location.pathname === '/' && location.hash === '#alerte-sortie';
    }
    if (to === '/collection') {
      return (
        location.pathname === '/collection' ||
        location.pathname.startsWith('/pieces/')
      );
    }
    return location.pathname === to;
  };

  return (
    <div className="site-shell">
      <a href="#contenu-principal" className="skip-link">
        {uiLabels.allerAuContenu}
      </a>

      <header className="site-header">
        <div className="site-header__inner">
          <TransitionLink
            to="/"
            className="brand-lockup"
            aria-label="EN PRISE — Accueil"
          >
            <EmblemeTeteSign className="brand-lockup__emblem" />
            <span className="brand-lockup__wordmark">{brand.nom}</span>
          </TransitionLink>

          <nav className="site-nav" aria-label="Navigation principale">
            {navigation.map((item) => (
              <TransitionLink
                key={item.to}
                to={item.to}
                className={`site-nav__link${
                  isNavItemActive(item.to) ? ' is-active' : ''
                }`}
              >
                {item.label}
              </TransitionLink>
            ))}
          </nav>

          <button
            ref={menuButtonRef}
            type="button"
            className="menu-toggle"
            aria-label={uiLabels.menuOuvrir}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            onClick={() => setMenuOpen(true)}
          >
            <span className="menu-toggle__label mono">Menu</span>
            <MenuIcon className="icon" />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div
          id="menu-mobile"
          className="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navigation"
        >
          <div className="mobile-drawer__top">
            <TransitionLink
              to="/"
              className="brand-lockup"
              aria-label="EN PRISE — Accueil"
              onClick={() => setMenuOpen(false)}
            >
              <EmblemeTeteSign className="brand-lockup__emblem" />
              <span className="brand-lockup__wordmark">{brand.nom}</span>
            </TransitionLink>
            <button
              ref={closeButtonRef}
              type="button"
              className="icon-button icon-button--ink"
              aria-label={uiLabels.menuFermer}
              onClick={handleCloseMenu}
            >
              <FermerIcon className="icon" />
            </button>
          </div>

          <nav className="mobile-drawer__nav" aria-label="Navigation mobile">
            {navigation.map((item, idx) => (
              <TransitionLink
                key={item.to}
                to={item.to}
                className="mobile-drawer__link"
                onClick={() => setMenuOpen(false)}
              >
                <span className="mono mobile-drawer__index">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span>{item.label}</span>
              </TransitionLink>
            ))}
            <TransitionLink
              to="/contact"
              className="mobile-drawer__link"
              onClick={() => setMenuOpen(false)}
            >
              <span className="mono mobile-drawer__index">05</span>
              <span>Contact</span>
            </TransitionLink>
          </nav>

          <div className="mobile-drawer__foot">
            <p className="mono">
              {brand.nom} — {brand.signature}
            </p>
          </div>
        </div>
      )}

      <main id="contenu-principal" className="site-main" tabIndex={-1}>
        <div key={location.pathname} className="page-stage">
          <Outlet />
        </div>
      </main>

      <footer className="site-footer">
        <div className="site-footer__inner">
          <div className="site-footer__monument">
            <div className="site-footer__brand-group">
              <EmblemeTeteSign className="site-footer__emblem" />
              <span className="site-footer__wordmark">{brand.nom}</span>
            </div>
            <p className="site-footer__sig mono">{brand.signature}</p>
          </div>

          <div className="site-footer__bar mono">
            <span>{brand.nom}</span>
            <nav className="site-footer__links" aria-label="Pied de page">
              {footerLinks.map((item) => (
                <TransitionLink
                  key={item.to}
                  to={item.to}
                  className="site-footer__link"
                >
                  {item.label}
                </TransitionLink>
              ))}
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}
