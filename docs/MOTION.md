# Phase 3: motion foundation

The motion runtime is mounted once by `App`. It owns one Lenis instance and one GSAP ticker callback. The ticker passes milliseconds to Lenis; Lenis scroll events update ScrollTrigger. Font readiness and image loading refresh measurements. All runtime listeners, frames and ticker callbacks are removed on unmount, including React Strict Mode remounts.

## Shared timing

`src/motion/tokens.js` supplies GSAP timing, Framer dialog timing and CSS duration/easing variables. Durations use seconds; `loaderDeadline` uses milliseconds. New motion should use these tokens and animate only transform, opacity or clip-path.

## Reusable components

- `TextReveal`: masked, automatically reflowing SplitText lines. Use `as="h1"` or another semantic text element. Keep interactive links outside the split element. `enabled` defers the effect; change `textKey` when changing its text in place.
- `ImageReveal`: wraps images in a clipped container and reveals them with a gentle zoom-out. Restores inline image styles after completion so existing hover styles still work.
- `Parallax`: moves its inner layer on desktop only. The parent must provide dimensions and sufficient image bleed. `distance` defaults to the shared token.

Each component uses a scoped GSAP context and matchMedia cleanup. Reduced-motion changes revert splits and animations, keep content visible, and destroy/recreate Lenis as appropriate. The review marquee stops, and the hero video pauses under reduced motion or when off screen.

## Loader and navigation

The intro appears once per tab session. It waits for fonts and the hero image (including image failure), or starts its exit after 1.1 seconds. The exit lasts 0.24 seconds. A separate wall-clock deadline removes the loader even if the animation ticker is throttled. Storage failures do not block access.

Navigation covers the page for 0.38 seconds, commits the route, scrolls to the top, refreshes ScrollTrigger, focuses the main content and uncovers it for 0.38 seconds. Browser history changes arriving during a transition are queued; the latest destination wins. Reduced motion uses a brief opacity change. Normal links keep modified-click and new-tab behavior.

## Scroll ownership

`useBodyScrollLock` acquires a reference-counted lock. Loader, transition, mobile navigation and mounted dialogs each own their locks. The final release restores the previous document overflow styles and restarts Lenis. Dialog locks last through Framer's exit animation. Dialog content uses `data-lenis-prevent` and contained overscroll so it can scroll independently.

## Regression checks

Run `npm run lint`, `npm run build` and `npm run test:motion`. First-time browser setup: `npx playwright install chromium`.

The Playwright suite checks repeated route cleanup, Back navigation during a transition, dialog locks and keyboard focus restoration, reduced-motion preference changes, a delayed-font loader, session reloads, and horizontal overflow at 360, 390, 768, 1024, 1440 and 1920 pixels. Development-only `window.__MERAK_MOTION__()` exposes read-only runtime and trigger diagnostics; it is absent in production builds.

The pinned cake scene, bestseller choreography and magnetic buttons belong to later phases. Live Lighthouse, full contrast auditing and production deployment are outside this Phase 3 implementation.

## Files in this phase

- `src/motion/`: GSAP registration, shared tokens, runtime, TextReveal, ImageReveal and Parallax.
- `src/components/`: Loader, PageCover, Dialog, MotionEntrance, ProductCard, Header, Ribbon, Toast and HeroVideo integrations.
- `src/sections/Hero.jsx`, `src/App.jsx`, `src/main.jsx`: reveal integration and navigation/runtime ownership.
- `src/hooks/useLoader.js`, `src/hooks/useBodyScrollLock.js`: readiness and scroll-lock ownership.
- `src/styles/motion.css`, `src/styles/tokens.css`: motion styling and shared CSS timing variables.
- `package.json`, `package-lock.json`, `.gitignore`, `playwright.config.mjs`, `tests/motion.spec.mjs`: dependencies and regression checks.
- `docs/MOTION.md`: this lifecycle guide.

Earlier-phase working changes are retained separately; this phase does not publish or deploy the project.

## Validation result

Lint and production build passed. All five browser regression checks passed on the final implementation (the route check was rerun after a documentation-triggered development reload). Fifteen route changes retained the expected current-page triggers without disconnected or accumulating triggers; transitions stayed below 1.2 seconds. The delayed-font loader stayed below 1.5 seconds. Dialog exit locks, keyboard focus, live reduced-motion changes and six responsive widths passed. Desktop and mobile hero screenshots were inspected.

The production bundle is approximately 517 kB before gzip (174 kB gzip), so Vite still reports its 500 kB chunk warning. No live Lighthouse or complete contrast audit was performed, and no deployment was made.
