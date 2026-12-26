import { useEffect } from 'react';
import { SITE_URL } from '../data/pages';
import { imageAltForPage, imageForPage, productStructuredData } from '../lib/seo';

const setNamedMeta = (name, content) => {
  let el = document.head.querySelector(`meta[name="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute('name', name);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

const setPropertyMeta = (property, content) => {
  let el = document.head.querySelector(`meta[property="${property}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute('property', property);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

export default function usePageMeta(meta) {
  useEffect(() => {
    if (!meta) return;
    document.title = meta.title;
    const url = `${SITE_URL}${meta.path === '/' ? '/' : meta.path}`;
    setNamedMeta('description', meta.description);
    setPropertyMeta('og:title', meta.title);
    setPropertyMeta('og:description', meta.description);
    setPropertyMeta('og:url', url);
    setPropertyMeta('og:type', meta.type === 'product' ? 'product' : 'website');
    setPropertyMeta('og:image', imageForPage(meta));
    setPropertyMeta('og:image:alt', imageAltForPage(meta));
    setNamedMeta('twitter:card', 'summary_large_image');

    let structuredData = document.head.querySelector('#product-jsonld');
    const product = productStructuredData(meta);
    if (product) {
      if (!structuredData) {
        structuredData = document.createElement('script');
        structuredData.id = 'product-jsonld';
        structuredData.type = 'application/ld+json';
        document.head.appendChild(structuredData);
      }
      structuredData.textContent = JSON.stringify(product);
    } else if (structuredData) structuredData.remove();

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', url);

    const robots = document.head.querySelector('meta[name="robots"]');
    if (meta.type === 'not-found') setNamedMeta('robots', 'noindex');
    else if (robots) robots.remove();
  }, [meta]);
}
