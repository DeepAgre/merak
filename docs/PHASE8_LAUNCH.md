# Phase 8: quality and launch

Production site: https://merak-by-deep.vercel.app

## Quality bar

Results below are from the Phase 8 production build and local browser checks. Lighthouse is a throttled lab measurement; repeat runs varied, so repeated routes use the median. The live backend is not hosted yet, and the production storefront uses its built-in sample catalogue.

| Check | Status | Measured result |
| --- | --- | --- |
| Lint, build, console | Pass | `npm run lint` and `npm run build` exit 0; 0 browser script or console errors across 42 route and viewport combinations. |
| Responsive layout | Pass | 7 routes at 360, 390, 768, 1024, 1440 and 1920 px: 42/42 had 0 px horizontal overflow and exactly 1 main h1. |
| Keyboard and focus | Pass | First keyboard target shows a 2 px focus outline. Bag traps focus, closes with Escape, restores focus and unlocks scrolling in the browser regression suite. |
| WCAG AA automated checks | Pass | 14 axe scans: 7 routes at 390 and 1440 px, 0 violations with reduced motion. Lighthouse mobile accessibility was 98–100 across the measured pages. Manual screen reader testing remains outside this automated check. |
| Live mobile Lighthouse | Pass by median | Home: performance 88 median across 5 runs (74–93), accessibility 100, SEO 100. Collection: 91 / 98 / 100. Product: 95 / 100 / 100. Gifting: performance 97 median, accessibility 100, SEO 100. Philosophy: performance 93 median, accessibility 100, SEO 100. Work with me: 96 / 98 / 100. Single low performance runs occurred on home and philosophy. |
| Live LCP and CLS | Pass by median | Home LCP 1.22 s median, CLS at most 0.0004. Collection LCP 2.23 s, product 1.99 s, gifting 2.21 s median, philosophy 0.92 s median, work with me 0.94 s. Other measured CLS values were 0. One gifting run reached 2.54 s. |
| Images | Pass for current catalogue | 20/20 main page images in the four image-bearing routes have width and height. All 13 product and gifting photos have responsive `srcset`; below-fold photos are lazy. The first collection photo, product detail, gifting photo and home hero are prioritized where they can be LCP. Uploaded backend images use one URL and need a resizing service when the backend is hosted. |
| Hero video | Pass | H.264, 1280 × 720, 11.96 s, 1.02 MB (previously 2.87 MB). Browser checks confirm it pauses off screen and with reduced motion. |
| Reduced motion off and on | Pass | Reduced: 0 Lenis instances, 0 ScrollTriggers, no review marquee, paused hero video, visible content. Normal: 1 Lenis instance, moving marquee, desktop signature scene. Repeated routes leave no duplicate or detached triggers. |
| Zero-cost implementation | Pass | 0 new paid services or assets; the storefront uses the existing Vercel project, open-source packages, local PostgreSQL and existing media. |
| Billing and media rights | Not tested | The repository cannot confirm the Vercel account's billing status or ownership and permitted use of pre-existing photos and video. Confirm both before broader promotion. |

## Search and sharing

The build creates clean-URL HTML for 5 main pages and 8 sample product pages. Each has a canonical URL and Open Graph image. Product pages include `Product` JSON-LD with name, description, photo, category, brand and URL. The schema deliberately omits a sale offer because this storefront takes no real orders. `sitemap.xml` contains 13 URLs, and `robots.txt` points to it. The production product URL, sitemap and robots file returned HTTP 200 during the launch check.

Publishing a new product through a future hosted API requires a new frontend build to add it to the sitemap and static sharing pages. The build reads the public product list when `VITE_CONTENT_API_URL` is configured and falls back to local sample data if that API is unavailable.

## Deploy checklist

1. Confirm product photos and the hero video can be used publicly, and confirm the Vercel project remains on a no-cost plan.
2. Run `npm ci`, `npm run lint`, `npm run build` and `npm run test:motion`. If using the local content backend, also run `backend\.venv\Scripts\python.exe -m pytest backend/test_api.py -q`.
3. Inspect `dist/sitemap.xml`, `dist/robots.txt` and a generated product HTML file. Check that no `.env`, database password or admin key is in Git or a `VITE_` variable.
4. Deploy to Vercel with the Vite build command `npm run build` and output directory `dist`. Open `/`, `/collection`, a product URL, `/gifting`, `/philosophy` and `/work-with-me` directly, then test the demo bag and checkout on phone and desktop.
5. Run mobile Lighthouse on the live URL several times. Check median performance ≥85, accessibility ≥95, LCP <2.5 s and CLS <0.1. Check the shared link image and that `/robots.txt` and `/sitemap.xml` return the expected files.
6. To make content edits appear live, host FastAPI, PostgreSQL and persistent image storage, then set Vercel's `VITE_CONTENT_API_URL` to the public HTTPS API origin and redeploy. Until then, the live site intentionally uses the sample catalogue. Never put `ADMIN_API_KEY` or `DATABASE_URL` in Vercel's frontend variables.

## Remaining limits

This is a fictional ecommerce portfolio demo. Checkout uses a read-only test card, sends no orders and collects no real payments. Product prices and sample reviews do not represent a trading bakery. Automated checks cannot establish full WCAG conformance or real-user Core Web Vitals; those need manual assistive technology and field testing.
