# MERAK: build brief
Save this file in the project root. Every phase must follow it.

## Product
merak is a fictional Mumbai patisserie and a portfolio piece that must feel like a real premium store.
Audience: gift buyers and celebration shoppers. Feeling: premium, warm, playful, elegant, memorable.
Language of the design: girly, editorial, Pinterest-like, and original.

## Reference (bernicebakery.com)
Take only the qualities: very smooth scroll, scroll reveals, image zoom, a lively hero,
layered background motion, a bestseller moment. Never copy its images, illustrations, text or layout.

## Signature idea: "Made in layers"
A pinned home-page scene where a cake is assembled as the visitor scrolls: sponge, cream,
berries, ganache, topping. Each layer reveals one line of the merak story, and the finished
cake links to the product. Use separate transparent image layers (assets I own or have licensed),
animating transform and opacity only. Until the art exists, use clearly named placeholders.
On small or slow devices and with reduced motion, show a simple static sequence.

## Design system
- Keep: #ff8fab, #ffe1ea, #fff6f8, #3a1d23. Put every colour in tokens; remove one-off hex values.
- Keep Fraunces (headings), Jost (body), Bodoni Moda (hero word). No italics. Self-host the fonts.
- One type scale, one spacing scale. Body 16px or more; no text under 12px.
- Remove the global border-radius:0 !important. Use a deliberate shape set: arches for images,
  scalloped or wavy edges for section breaks, soft pills for buttons.
- Large editorial layouts, generous space, asymmetry, a few hand-drawn SVG accents.
- Fewer waves: no two sections may separate the same way in a row.

## Motion rules
- Lenis for smooth scroll, GSAP + ScrollTrigger + SplitText (@gsap/react) for scroll motion.
  Keep framer-motion only for dialogs and drawer.
- One shared file of durations and easings. Animate transform, opacity and clip-path only.
- Loader: under 1.5s, first visit per session only, tied to real font/hero readiness.
- Page transition: cover in, swap route, scroll to top, refresh ScrollTrigger, cover out. Under 1.2s.
- Effects: masked text reveals, image zoom-out on reveal, gentle parallax, pinned signature scene,
  bestseller section with 3 products and drifting petals/sprinkles and large moving words behind,
  magnetic buttons on desktop only.
- prefers-reduced-motion: no Lenis, no pinning, no parallax, no marquee movement; content stays visible.
- Kill every ScrollTrigger and listener on unmount.

## Quality bar (every phase)
- npm run lint and npm run build pass, no console errors.
- Works at 360, 390, 768, 1024, 1440 and 1920px with no horizontal scroll.
- Keyboard usable, visible focus, one h1 per page, WCAG AA contrast.
- Targets on the live site: Lighthouse mobile performance 85+, accessibility 95+, LCP under 2.5s, CLS under 0.1.
- Images responsive (srcset, width, height, lazy). Hero video compressed, paused off screen.
- Budget is zero. No paid services or assets.

## Honesty rules
- Keep a small, visible "portfolio demo" notice. No real orders or payments.
- Never collect real card details: the fake payment step uses a prefilled, read-only test card.
- Reviews are labelled as samples. Remove "Based on all customer reviews".

## Working rules
Do only the current phase. Read the relevant files first, then give a short plan.
Do not invent files or claim a check passed without running it. Never print or commit secrets.
End with: files changed, checks run with results, what is unfinished. Then stop.
