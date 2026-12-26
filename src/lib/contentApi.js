import { setRemoteProducts } from '../data/products';
import { setRemoteOffers } from '../data/offers';
import { setRemoteReviews } from '../data/reviews';
import { setRemoteFaqs } from '../data/faqs';

const configuredUrl = import.meta.env.VITE_CONTENT_API_URL;

export async function loadContent(signal) {
  if (!configuredUrl) return false;
  let url;
  try {
    url = new URL('/api/content', configuredUrl);
    if (url.protocol !== 'https:' && !['localhost', '127.0.0.1'].includes(url.hostname)) return false;
  } catch { return false; }
  try {
    const response = await fetch(url, { signal });
    if (!response.ok) return false;
    const result = await response.json();
    if (Array.isArray(result.products)) setRemoteProducts(result.products.filter(p => p.slug && p.name && p.category && p.image && Number.isFinite(p.price) && Array.isArray(p.sizes) && p.sizes.length));
    if (Array.isArray(result.offers)) setRemoteOffers(result.offers.filter(o => o.text && o.action));
    if (Array.isArray(result.reviews)) setRemoteReviews(result.reviews.filter(r => r.name && r.text).map(r => [r.name, r.text]));
    if (Array.isArray(result.faqs)) setRemoteFaqs(result.faqs.filter(f => f.question && f.answer).map(f => [f.question, f.answer]));
    return true;
  } catch { return false; }
}
