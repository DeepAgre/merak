# Phase 4 art handoff

The current `public/layers/*.svg` files are original, transparent vector placeholders. They have matching 1600 × 1800 canvases and can be replaced without changing the section layout.

Deliver five transparent WebP exports at 1600 × 1800 px, plus one flattened `cake-complete.webp` for the static version. Keep PNG masters. Use a fixed three-quarter camera angle about 25° above horizontal, upper-left light, the cake centred on every canvas, and about 15% clear space around it. Match each layer's position exactly so the cake assembles without jumps.

1. `01-sponge.webp` — chocolate sponge, plate and contact shadow.
2. `02-cream.webp` — vanilla cream layer.
3. `03-berries.webp` — berries, with transparent gaps around each fruit.
4. `04-ganache.webp` — dark ganache and drips.
5. `05-topping.webp` — finishing cream, berries and garnish.
6. `cake-complete.webp` — flattened final composition with all five layers.

Only use art you own or are licensed to use. Until it arrives, the placeholder illustrations remain labelled “Concept illustration · Portfolio demo.” Once the files are ready, update the six image paths in `src/sections/MadeInLayers.jsx` from `.svg` to `.webp`.

Desktop uses 250vh of pinned scroll travel for five beats. Screens under 1024px, reduced motion, Save-Data and reported memory of 4 GB or less use a static, unpinned sequence.
