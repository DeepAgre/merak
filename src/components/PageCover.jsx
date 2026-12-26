import { useLayoutEffect, useRef } from 'react';
import Logo from './Logo';
import { gsap, useGSAP } from '../motion/gsap';
import { reducedMotion } from '../motion/runtime';
import { motionTokens as m } from '../motion/tokens';

export default function PageCover({ label, phase, onAnimationComplete }) {
  const ref = useRef(null);
  const done = useRef(onAnimationComplete);
  useLayoutEffect(() => { done.current = onAnimationComplete; }, [onAnimationComplete]);
  useGSAP(() => {
    let active = true;
    const reduced = reducedMotion();
    const incoming = phase === 'in';
    gsap.fromTo(ref.current,
      reduced ? { opacity: incoming ? 0 : 1, yPercent: 0 } : { yPercent: incoming ? 100 : 0, opacity: 1 },
      { ...(reduced ? { opacity: incoming ? 1 : 0 } : { yPercent: incoming ? 0 : -100 }),
        duration: reduced ? m.duration.reduced : m.duration.cover,
        // React's route effects must not become children of this tween's GSAP context.
        ease: m.ease.cover, onComplete: () => queueMicrotask(() => { if (active) done.current(); }) });
    return () => { active = false; };
  }, { scope: ref, dependencies: [phase], revertOnUpdate: true });
  return <div ref={ref} className="page-cover motion-cover" role="status" aria-live="polite"><Logo /><p className="cover-label">{label || 'merak'}</p></div>;
}
