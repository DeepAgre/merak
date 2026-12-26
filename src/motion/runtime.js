import Lenis from 'lenis';
import { gsap, ScrollTrigger } from './gsap';
import { installMotionTokens, motionTokens } from './tokens';

let lenis = null;
let mounted = false;
let savedStyles;
const locks = new Set();
const reduceQuery = '(prefers-reduced-motion: reduce)';
export const reducedMotion = () => window.matchMedia(reduceQuery).matches;

export function lockScroll() {
  const token = Symbol('scroll-lock');
  if (!locks.size) {
    savedStyles = [document.documentElement.style.overflow, document.body.style.overflow];
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    lenis?.stop();
  }
  locks.add(token);
  return () => {
    if (!locks.delete(token) || locks.size) return;
    [document.documentElement.style.overflow, document.body.style.overflow] = savedStyles;
    lenis?.start();
  };
}

export function scrollToTop(immediate = true) {
  if (lenis) lenis.scrollTo(0, { immediate, force: true });
  else window.scrollTo({ top: 0, left: 0, behavior: immediate || reducedMotion() ? 'instant' : 'smooth' });
}

export function mountMotion() {
  if (mounted) throw new Error('Only one merak motion runtime may be mounted.');
  mounted = true;
  installMotionTokens();
  const preference = window.matchMedia(reduceQuery);
  const tick = time => lenis?.raf(time * 1000);
  const sync = () => {
    gsap.ticker.remove(tick);
    lenis?.off('scroll', ScrollTrigger.update);
    lenis?.destroy();
    lenis = null;
    if (!preference.matches) {
      lenis = new Lenis({ autoRaf: false, duration: motionTokens.duration.reveal, smoothWheel: true, anchors: true });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tick);
      if (locks.size) lenis.stop();
    }
  };
  sync();
  preference.addEventListener('change', sync);
  const previousRestoration = window.history.scrollRestoration;
  window.history.scrollRestoration = 'manual';
  let frame;
  const refresh = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(() => ScrollTrigger.refresh()); };
  const onLoad = event => { if (event.target instanceof HTMLImageElement) refresh(); };
  document.addEventListener('load', onLoad, true);
  let disposed = false;
  document.fonts?.ready.then(() => { if (!disposed) refresh(); });
  // Read-only diagnostics used by the lifecycle regression tests, never exposed in production.
  if (import.meta.env.DEV) window.__MERAK_MOTION__ = () => ({
    lenisInstances: lenis ? 1 : 0, tickerCallbacks: lenis ? 1 : 0,
    locks: locks.size, stopped: lenis?.isStopped ?? false,
    triggers: ScrollTrigger.getAll().map(t => ({ id: t.vars.id, connected: !!t.trigger?.isConnected })),
  });
  return () => {
    disposed = true;
    cancelAnimationFrame(frame);
    preference.removeEventListener('change', sync);
    document.removeEventListener('load', onLoad, true);
    gsap.ticker.remove(tick);
    lenis?.off('scroll', ScrollTrigger.update);
    lenis?.destroy();
    lenis = null;
    window.history.scrollRestoration = previousRestoration;
    delete window.__MERAK_MOTION__;
    mounted = false;
  };
}
