import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PAGES } from '../src/data/pages.js';
import { getProducts } from '../src/data/products.js';
import { imageAltForPage, imageForPage, pageUrl, productStructuredData } from '../src/lib/seo.js';
import { photo, photoSrcSet } from '../src/lib/media.js';

const dist = new URL('../dist/', import.meta.url);
const index = await readFile(new URL('index.html', dist), 'utf8');
const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const json = value => JSON.stringify(value).replaceAll('<', '\\u003c');
const routes = Object.entries(PAGES).map(([path, page]) => ({ ...page, path, type: 'page' }));
let products = getProducts();
if (process.env.VITE_CONTENT_API_URL) {
  try {
    const url = new URL('/api/content', process.env.VITE_CONTENT_API_URL);
    if (url.protocol !== 'https:' && !['localhost', '127.0.0.1'].includes(url.hostname)) throw new Error('API URL must use HTTPS');
    const response = await fetch(url, { signal: AbortSignal.timeout(3000) });
    if (!response.ok) throw new Error('Public content is unavailable');
    const data = await response.json();
    if (!Array.isArray(data.products)) throw new Error('No product list');
    products = data.products.filter(product => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(product.slug) && product.name && product.description && product.image);
  } catch {
    console.warn('Public catalogue unavailable during build; using local products for SEO.');
  }
}
for (const product of products) routes.push({
  path: `/collection/${product.slug}`,
  title: `${product.name} | merak`,
  description: `${product.description} ${product.note}.`,
  type: 'product',
  product,
});

const preloadFor = route => {
  if (route.path === '/') return '<link rel="preload" href="/hero-poster.jpg" as="image" fetchpriority="high" />';
  let imageId;
  let width = 960;
  let sizes = '(max-width: 650px) 90vw, 50vw';
  if (route.type === 'product') imageId = route.product.image;
  else if (route.path === '/gifting') {
    imageId = 'photo-1569864358642-9d1684040f43';
    sizes = '(max-width: 650px) 100vw, 50vw';
  } else if (route.path === '/collection' && products.length) {
    imageId = products[0].image;
    width = 720;
    sizes = '(max-width: 650px) 44vw, (max-width: 1000px) 45vw, 23vw';
  }
  if (!imageId) return '';
  const srcSet = photoSrcSet(imageId);
  return `<link rel="preload" as="image" href="${escape(photo(imageId, width))}"${srcSet ? ` imagesrcset="${escape(srcSet)}" imagesizes="${sizes}"` : ''} fetchpriority="high" />`;
};

for (const route of routes) {
  const url = pageUrl(route.path);
  const image = imageForPage(route);
  const tags = [
    `<link rel="canonical" href="${escape(url)}" />`,
    `<meta property="og:url" content="${escape(url)}" />`,
    `<meta property="og:type" content="${route.type === 'product' ? 'product' : 'website'}" />`,
    `<meta property="og:title" content="${escape(route.title)}" />`,
    `<meta property="og:description" content="${escape(route.description)}" />`,
    `<meta property="og:image" content="${escape(image)}" />`,
    `<meta property="og:image:alt" content="${escape(imageAltForPage(route))}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
  ];
  const structuredData = productStructuredData(route);
  if (structuredData) tags.push(`<script id="product-jsonld" type="application/ld+json">${json(structuredData)}</script>`);
  const html = index
    .replace('<link rel="preload" href="/hero-poster.jpg" as="image" fetchpriority="high" />', preloadFor(route))
    .replace(/<title>[^<]*<\/title>/, `<title>${escape(route.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${escape(route.description)}" />`)
    .replace(/<!-- SEO:START -->[\s\S]*?<!-- SEO:END -->/, `<!-- SEO:START -->\n    ${tags.join('\n    ')}\n    <!-- SEO:END -->`);
  if (route.path === '/') await writeFile(new URL('index.html', dist), html);
  else {
    const file = join(fileURLToPath(dist), `${route.path.slice(1)}.html`);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, html);
  }
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map(route => `  <url><loc>${escape(pageUrl(route.path))}</loc></url>`).join('\n')}\n</urlset>\n`;
await writeFile(new URL('sitemap.xml', dist), sitemap);
console.log(`Generated metadata for ${routes.length} routes and sitemap.xml`);
