import { useEffect } from 'react';
import { siteConfig } from '../config/site';
import { shareImage } from '../data/media';

interface PageMetaOptions {
  title: string;
  description: string;
  path: string;
  ogDescription?: string;
}

const setMeta = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
  let element = document.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attr, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
};

export function usePageMeta({ title, description, path, ogDescription }: PageMetaOptions) {
  useEffect(() => {
    document.title = title;
    const shareDesc = ogDescription ?? description;

    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', shareDesc);
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', shareDesc);

    const imageHref = siteConfig.siteUrl
      ? `${siteConfig.siteUrl.replace(/\/$/, '')}${shareImage.src}`
      : shareImage.src;
    setMeta('meta[property="og:image"]', 'property', 'og:image', imageHref);
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', imageHref);

    if (siteConfig.siteUrl) {
      const canonicalHref = `${siteConfig.siteUrl.replace(/\/$/, '')}${path}`;
      setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalHref);
      let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = 'canonical';
        document.head.appendChild(canonical);
      }
      canonical.href = canonicalHref;
    }
  }, [title, description, path, ogDescription]);
}
