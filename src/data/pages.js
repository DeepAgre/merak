import { getProduct } from './products.js';

export const SITE_URL = 'https://merak-by-deep.vercel.app';

export const PAGES = {
  '/': { title: 'merak | The art of indulgence', description: 'Explore merak, a premium patisserie ecommerce concept by Deep Prakash Agre. Discover thoughtful design, an interactive shopping journey, and custom ecommerce development for your business.', label: 'Home' },
  '/collection': { title: 'The collection | merak', description: 'Explore the merak collection: celebration cakes, petite desserts, viennoiserie, cookies and breads. A fictional premium patisserie portfolio demo.', label: 'The collection' },
  '/philosophy': { title: 'Our philosophy | merak', description: 'The merak philosophy: creations for the moments that make a life feel full. Read the story and answers to common questions about this portfolio demo.', label: 'Our philosophy' },
  '/gifting': { title: 'The art of gifting | merak', description: 'Discover thoughtful gifting from merak: beautiful petite creations, a personal note at checkout and a keepsake box for the people who matter.', label: 'The art of gifting' },
  '/work-with-me': { title: 'Work with me | merak', description: 'Work with Deep Prakash Agre, the designer and developer behind merak, to build a premium ecommerce storefront or business website.', label: 'Work with me' },
};

const NOT_FOUND = {
  title: 'Page not found | merak',
  description: 'This page does not exist. Explore the merak collection of cakes, pastries and gifting ideas instead.',
  label: 'Page not found',
  type: 'not-found',
};

export const getPage = (path) => {
  if (PAGES[path]) return { ...PAGES[path], path, type: 'page' };
  const match = /^\/collection\/([^/]+)$/.exec(path);
  if (match) {
    const product = getProduct(match[1]);
    if (product) {
      return {
        title: `${product.name} | merak`,
        description: `${product.description} ${product.note}.`,
        label: product.name,
        path,
        type: 'product',
        product,
      };
    }
  }
  return { ...NOT_FOUND, path };
};
