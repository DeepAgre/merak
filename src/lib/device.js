export const canHover = () => window.matchMedia('(hover: hover) and (min-width:651px)').matches;

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
