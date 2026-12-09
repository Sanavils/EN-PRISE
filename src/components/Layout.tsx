import { useEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import { TransitionLink } from '../context/TransitionContext';
import {
  brand,
  footerLinks,
  mobileNavigationGroups,
  navigation,
  uiLabels,
} from '../data/brand';
import { EmblemeTeteSign, FermerIcon, MenuIcon } from './Icons';

export function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const { stopScroll, startScroll, scrollToTop, scrollToTarget } =
    useSmoothScroll();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const hasOverlayCover =
    location.pathname === '/' ||
    location.pathname === '/editions/les-heures-creuses' ||
    location.pathname === '/editions/la-quatrieme-vue';

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (location.hash) {
      const hash = location.hash;
      const timer = window.setTimeout(() => {
        scrollToTarget(hash);
      }, 90);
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
    if (to === '/collection') {
      return (
        location.pathname === '/collection' ||
        location.pathname.startsWith('/editions/') ||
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

      <header
        className={`site-header${hasOverlayCover ? ' site-header--overlay' : ''}`}
      >
        <div className="site-header__inner">
          <TransitionLink
            to="/"
            className="brand-wordmark"
            aria-label="EN PRISE — Accueil"
          >
            <EmblemeTeteSign className="brand-wordmark__emblem" />
            <span>{brand.nom}</span>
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
          aria-label="Menu"
        >
          <div className="mobile-drawer__top">
            <TransitionLink
              to="/"
              className="brand-wordmark"
              aria-label="EN PRISE — Accueil"
              onClick={() => setMenuOpen(false)}
            >
              <EmblemeTeteSign className="brand-wordmark__emblem" />
              <span>{brand.nom}</span>
            </TransitionLink>
            <button
              ref={closeButtonRef}
              type="button"
              className="menu-toggle"
              aria-label={uiLabels.menuFermer}
              onClick={handleCloseMenu}
            >
              <FermerIcon className="icon" />
            </button>
          </div>

          <nav className="mobile-drawer__nav" aria-label="Navigation mobile">
            {mobileNavigationGroups.map((group) => (
              <div key={group.label} className="mobile-drawer__group">
                <p className="mono mobile-drawer__group-label">{group.label}</p>
                {group.items.map((item) => (
                  <TransitionLink
                    key={item.to}
                    to={item.to}
                    className="mobile-drawer__link"
                    onClick={() => setMenuOpen(false)}
                  >
                    <span>{item.label}</span>
                  </TransitionLink>
                ))}
              </div>
            ))}
          </nav>

          <div className="mobile-drawer__foot">
            <span className="mobile-drawer__signature">{brand.signature}</span>
            <EmblemeTeteSign style={{ width: '24px', height: '22px' }} />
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
          <span className="site-footer__brand">{brand.nom}</span>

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
      </footer>
    </div>
  );
}
