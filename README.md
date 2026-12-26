# merak

**A premium patisserie storefront concept, built around the moments worth savouring.**

merak is an ecommerce portfolio project by **Deep Prakash Agre**. It pairs a pink editorial look with a full demo shopping journey: browse the collection, choose a portion, fill a bag, apply a welcome offer, and finish a simulated checkout.

[Live demo](https://merak-by-deep.vercel.app) · [Explore the code](https://github.com/DeepAgre/merak) · [Contact Deep](mailto:deepagre1234@gmail.com) · [LinkedIn](https://www.linkedin.com/in/deep-agre-62328632a/)

## Need an ecommerce website for your business?

I design and develop custom ecommerce websites for real businesses. Whether you sell baked goods, fashion, gifts, or other products, I can help shape a storefront around your brand and your customers.

Potential project scope includes responsive design, product catalogs, payment integration, order management, and deployment. Requirements, integrations, and delivery timelines are agreed for each project.

**Tell me about your business:** [deepagre1234@gmail.com](mailto:deepagre1234@gmail.com?subject=Ecommerce%20website%20enquiry)

## Pages

The site is a single-page app with five main routes, product pages under `/collection/:slug`, and a 404 page. A small custom router uses the browser History API instead of a routing library. Each route sets its own title, description and sharing metadata.

| Route | Contents |
| --- | --- |
| `/` | Hero video and headline, service strip, three featured products, sample reviews |
| `/collection` | Eight sample products with category filters, search, sorting, and bag |
| `/collection/:slug` | Product page with description, allergens, portion selection, and add to bag |
| other paths | 404 page with a link back to the collection |
| `/philosophy` | Brand story and FAQ |
| `/gifting` | Gift copy, wavy-clipped macaron photo, and a gift call to action |
| `/work-with-me` | Services and contact card for website projects |

A full-screen pink cover plays during route changes. A welcome offer popup (`MERAK10`, 10% off) appears after the first scroll. Unknown paths show a 404 page and keep their address.

## The experience

- Eight sample products across celebration cakes, petite desserts, viennoiserie, cookies, and breads.
- Category browsing, text search, and price sorting.
- Product pages with portion selection and sample allergen information.
- Shopping bag with quantity controls and local browser persistence.
- Welcome offer `MERAK10`, with transparent discount and delivery calculations.
- Delivery date and time selection, gift notes, order review, and simulated confirmation.
- Responsive desktop and mobile layouts, initial loader, page transition, hover and scroll motion, and reduced-motion styling.
- Keyboard focus handling and Escape-to-close dialogs.
- Creator links, downloadable resume, and a work-with-me section.

## Demo boundaries

This repository is a fictional storefront, not an operating bakery. Checkout does not send orders, collect payments, or reserve deliveries. Product specifications, prices, offers, and delivery windows are illustrative.

The bag is stored in `localStorage` under `merak-bag`; an applied `MERAK10` benefit is stored separately as `merak-benefit` so it survives reloads. Offer dismissal is stored in `sessionStorage`. Delivery form values stay in page memory and are not sent to a backend. Checkout displays a read-only sample card and lets visitors try success or recovery states. Closing during processing cancels the simulation. Use sample details when you try the checkout. Product images load from Unsplash. Fonts are served from this site.

Real commerce would require server-side pricing and validation, a merchant payment integration, verified payment webhooks, persistent orders, inventory, fulfilment workflows, and appropriate business policies.

## Technology

React 19, Vite 6, Framer Motion, Lucide icons, and hand-written CSS. Tailwind CSS v4 runs through the Vite plugin for base reset and font theme variables. Fraunces, Jost and Bodoni Moda are self-hosted in `public/fonts`. Lenis powers smooth scrolling; GSAP ScrollTrigger and SplitText handle reveals and route motion. See `docs/MOTION.md`. The app is deployed on Vercel. A separate FastAPI and PostgreSQL service can supply the catalogue, offers, sample reviews and FAQs.

## Run locally

Use Node.js 22 LTS and npm.

```sh
git clone https://github.com/DeepAgre/merak.git
cd merak
npm ci
npm run dev
```

The built-in sample content works without a backend. To use PostgreSQL content locally, follow [the backend guide](backend/README.md), copy `.env.example` to `.env.local`, and start the API. Only the public API URL belongs in the Vite environment. The admin key stays on the server.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Project structure

```text
src/
  App.jsx              App shell: routing, page cover, dialogs, and shared state
  pages/               Home, Collection, Product, Philosophy, Gifting, WorkWithMe, NotFound
  sections/            Hero, ServiceStrip, Featured, Reviews, Faq, Intro, Gifting, BusinessContact
  components/          Header, Footer, Ribbon, ProductCard, Dialog, BagDrawer, OfferDialog,
                       PageCover, Loader, Toast, Wave, Logo, HeroVideo
  hooks/               useCart, useCheckout, useCollectionFilters, useLoader,
                       useWelcomeOffer, usePageMeta, useBodyScrollLock, useHeroFit
  data/                products, offers, reviews, faqs, pages (route titles and metadata)
  lib/                 router, router-context, format, media, device helpers
  styles/              Design tokens (tokens.css), base styles and fonts (base.css), and one
                       stylesheet per component: logo, buttons, product-card, ribbon, header,
                       footer; legacy.css holds the styles not yet moved to component files
  index.css            Tailwind entry and font theme variables
  main.jsx             React entry point
public/
  fonts/               Self-hosted Fraunces, Jost and Bodoni Moda (woff2, latin and latin-ext)
  merak-mark.svg       Brand mark and favicon
  hero-cake.mp4        Hero background video (muted, no controls)
  hero-poster.jpg      Hero video poster image
  Deep_Prakash_Agre_Resume.pdf
backend/              FastAPI, PostgreSQL models, seed data, local database helper, tests
vercel.json            Clean page URLs and an SPA fallback for unknown paths
index.html             Default sharing metadata and early hero image preload
scripts/generate-seo.mjs  Build-time page metadata, product data and sitemap
```

The storefront requests published content from `VITE_CONTENT_API_URL/api/content`. If no API URL is configured or the request fails, the local data in `src/data/` supplies the storefront. Adjust styling in `src/merak.css` and work-with-me copy in `src/sections/BusinessContact.jsx`.

## Deployment

Import this repository into Vercel using the Vite preset. Set the build command to `npm run build` and the output directory to `dist`. The production branch is `main`.

The build creates HTML for the five main pages and each published product in the build-time catalogue. These files contain a canonical URL, Open Graph image and product structured data where relevant. It also creates `sitemap.xml`; `public/robots.txt` points to it. Vercel serves the known pages at clean URLs, then uses the SPA fallback for unknown paths. A new backend product needs a fresh frontend build before it appears in the sitemap and static sharing tags.

Before releasing changes, run the build and lint checks and try product selection, bag updates, discount application, and checkout at desktop and mobile widths.

See [Phase 8 quality results and deployment checklist](docs/PHASE8_LAUNCH.md).

The current Vercel link serves the local sample catalogue. To publish database edits there, deploy the FastAPI service with a hosted PostgreSQL database and set Vercel's `VITE_CONTENT_API_URL` to the public HTTPS API origin. The PostgreSQL instance on a developer's computer cannot serve the live site. See [backend deployment notes](backend/README.md#publishing).

## Design and media

The interface uses pink `#ff8fab`, blush `#ffe1ea`, porcelain `#fff6f8`, and deep berry `#3a1d23`, with Fraunces for headings, Jost for body text, and Bodoni Moda for the hero word. Colours, type, spacing and shapes are defined once in `src/styles/tokens.css`. Images use arches, buttons use soft pills, and section breaks use waves. Text is never italic. Product photography is served from Unsplash and remains subject to Unsplash's terms. Fonts are self-hosted under the SIL Open Font License.

## Author

**Deep Prakash Agre** — design and development.

[GitHub](https://github.com/DeepAgre) · [LinkedIn](https://www.linkedin.com/in/deep-agre-62328632a/) · [Email](mailto:deepagre1234@gmail.com) · [Resume](public/Deep_Prakash_Agre_Resume.pdf)
