import { SITE_URL } from '../data/pages.js';
import { photo } from './media.js';

export const pageUrl = path => `${SITE_URL}${path === '/' ? '/' : path}`;
export const imageForPage = meta => meta.product ? photo(meta.product.image, 1200) : `${SITE_URL}/hero-poster.jpg`;
export const imageAltForPage = meta => meta.product ? meta.product.name : 'merak patisserie hero photograph';

export const productStructuredData = meta => meta.product ? {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: meta.product.name,
  description: meta.product.description,
  image: [imageForPage(meta)],
  category: meta.product.category,
  sku: meta.product.slug,
  brand: { '@type': 'Brand', name: 'merak' },
  url: pageUrl(meta.path),
} : null;
