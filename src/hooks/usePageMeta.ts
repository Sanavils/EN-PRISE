import { useEffect } from 'react';
import { siteConfig } from '../config/site';
import { shareImage } from '../data/media';

interface PageMetaOptions {
  title: string;
  description: string;
  path: string;
  ogDescription?: string;
  image?: string;
  imageAlt?: string;
}

const setMeta = (
  selector: string,
  attr: 'name' | 'property',
  key: string,
  content: string
) => {
  let element = document.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attr, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
};

/**
 * Résout proprement une URL canonique ou d'image de partage sans jamais
 * dupliquer le chemin de base (ex. /EN-PRISE/) sur GitHub Pages.
 */
const resolvePublicOriginAndBase = (): { origin: string; basePath: string } => {
  const configured = siteConfig.siteUrl;
  if (configured) {
    try {
      const parsed = new URL(configured);
      const basePath = parsed.pathname.endsWith('/')
        ? parsed.pathname
        : `${parsed.pathname}/`;
      return { origin: parsed.origin, basePath };
    } catch {
      // Fallback sur window.location
    }
  }

  const baseEnv = import.meta.env.BASE_URL || '/';
  const basePath = baseEnv.endsWith('/') ? baseEnv : `${baseEnv}/`;
  return { origin: window.location.origin, basePath };
};

const resolveAbsoluteUrl = (
  targetPath: string,
  origin: string,
  basePath: string
): string => {
  if (/^https?:\/\//i.test(targetPath)) {
    return targetPath;
  }

  // Si targetPath commence déjà par basePath (ex. /EN-PRISE/assets/...), ne pas le préfixer deux fois
  if (basePath !== '/' && targetPath.startsWith(basePath)) {
    return new URL(targetPath, origin).href;
  }

  const cleanRel = targetPath.replace(/^\/+/, '');
  return new URL(`${basePath}${cleanRel}`, origin).href;
};

export function usePageMeta({
  title,
  description,
  path,
  ogDescription,
  image,
  imageAlt,
}: PageMetaOptions) {
  useEffect(() => {
    document.title = title;
    const shareDesc = ogDescription ?? description;
    const { origin, basePath } = resolvePublicOriginAndBase();

    const imageTarget = image ?? shareImage.src;
    const imageHref = resolveAbsoluteUrl(imageTarget, origin, basePath);
    const canonicalHref = resolveAbsoluteUrl(path, origin, basePath);

    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', title);
    setMeta(
      'meta[property="og:description"]',
      'property',
      'og:description',
      shareDesc
    );
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalHref);
    setMeta('meta[property="og:image"]', 'property', 'og:image', imageHref);
    if (imageAlt ?? shareImage.alt) {
      setMeta(
        'meta[property="og:image:alt"]',
        'property',
        'og:image:alt',
        imageAlt ?? shareImage.alt
      );
    }

    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMeta(
      'meta[name="twitter:description"]',
      'name',
      'twitter:description',
      shareDesc
    );
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', imageHref);

    let canonical = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    );
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalHref;
  }, [title, description, path, ogDescription, image, imageAlt]);
}
