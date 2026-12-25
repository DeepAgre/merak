# merak

**A premium patisserie storefront, designed around the moments worth savouring.**

merak is an ecommerce portfolio project by **Deep Prakash Agre**. It combines an editorial visual identity with an interactive shopping journey, from discovering a product to reviewing delivery details and completing a simulated order.

[Live demo](https://merak-by-deep.vercel.app) · [Explore the code](https://github.com/DeepAgre/merak) · [Contact Deep](mailto:deepagre1234@gmail.com) · [LinkedIn](https://www.linkedin.com/in/deep-agre-62328632a/)

## Need an ecommerce website for your business?

I design and develop custom ecommerce websites for real businesses. Whether you sell baked goods, fashion, gifts, or other products, I can help shape a storefront around your brand and your customers.

Potential project scope includes responsive design, product catalogs, payment integration, order management, and deployment. Requirements, integrations, and delivery timelines are agreed for each project.

**Tell me about your business:** [deepagre1234@gmail.com](mailto:deepagre1234@gmail.com?subject=Ecommerce%20website%20enquiry)

## The experience

- Eight distinct products across celebration cakes, petite desserts, viennoiserie, cookies, and breads.
- Category browsing, text search, and price sorting.
- Product popups with portion selection and sample allergen information.
- Shopping bag with quantity controls and local browser persistence.
- Welcome offer `MERAK10`, with transparent discount and delivery calculations.
- Delivery date and time selection, gift notes, order review, and simulated confirmation.
- Responsive desktop and mobile layouts, loading animation, hover transitions, and reduced-motion styling.
- Keyboard-focus handling and Escape-to-close dialogs.
- Creator links, downloadable resume, and a business enquiry section.

## Demo boundaries

This repository is a fictional storefront, not an operating bakery. Checkout does not send orders, collect payments, or reserve deliveries. Product specifications, prices, offers, and delivery windows are illustrative.

The bag is stored in `localStorage` under `merak-bag`. Offer dismissal is stored in `sessionStorage`. Delivery form values remain in page memory and are not sent to a backend. Use sample details when trying the checkout. Product images and fonts load from external providers.

Real commerce would require server-side pricing and validation, a merchant payment integration, verified payment webhooks, persistent orders, inventory, fulfilment workflows, and appropriate business policies.

## Technology

React 19, Vite 6, Framer Motion, Lucide icons, and CSS. Tailwind CSS is available through the Vite integration. The app is deployed on Vercel.

## Run locally

Use Node.js 22 LTS and npm.

```sh
git clone https://github.com/DeepAgre/merak.git
cd merak
npm ci
npm run dev
```

No API keys or environment variables are required for the demo.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Project structure

```text
src/
  App.jsx              Storefront, catalog, bag, and demo checkout
  BusinessContact.jsx  Business enquiry section
  Logo.jsx             Brand mark and wordmark
  HeroVideo.jsx        Muted looping hero video
  merak.css            Visual design and responsive layouts
  index.css            Base stylesheet and Tailwind entry
  main.jsx             React entry point
public/
  merak-mark.svg       Brand mark and favicon
  hero-cake.mp4        Hero background video (muted, no controls)
  hero-poster.jpg      Hero video poster image
  Deep_Prakash_Agre_Resume.pdf
index.html             Page title and sharing metadata
```

Product content is defined in the `products` array in `src/App.jsx`. The same file contains the demo offer and delivery calculations. Adjust styling in `src/merak.css` and enquiry copy in `src/BusinessContact.jsx`.

## Deployment

Import this repository into Vercel using the Vite preset. Set the build command to `npm run build` and the output directory to `dist`. The production branch is `main`.

Before releasing changes, run the build and lint checks and exercise product selection, bag updates, discount application, and checkout at desktop and mobile widths.

## Design and media

The interface uses warm ivory, espresso, and muted gold, paired with Cormorant Garamond and DM Sans. Product photography is served from Unsplash; fonts are served from Google Fonts. External images and fonts remain subject to their respective providers’ terms.

## Author

**Deep Prakash Agre** — design and development.

[GitHub](https://github.com/DeepAgre) · [LinkedIn](https://www.linkedin.com/in/deep-agre-62328632a/) · [Email](mailto:deepagre1234@gmail.com) · [Resume](public/Deep_Prakash_Agre_Resume.pdf)
