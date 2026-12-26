import { useRef } from 'react';
import Logo from './Logo';
import { gsap, useGSAP } from '../motion/gsap';
import { reducedMotion } from '../motion/runtime';
import { motionTokens as m } from '../motion/tokens';

export default function Loader({ ready, onComplete }) {
  const ref = useRef(null);
  useGSAP(() => {
    if (ready) {
      gsap.to(ref.current, { opacity: 0, yPercent: reducedMotion() ? 0 : -8,
        duration: reducedMotion() ? m.duration.reduced : m.duration.loaderExit,
        ease: m.ease.out, onComplete });
    } else if (!reducedMotion()) {
      gsap.fromTo('.loading-line', { scaleX: 0 }, { scaleX: 1, duration: m.loaderDeadline / 1000, ease: m.ease.out });
    }
  }, { scope: ref, dependencies: [ready, onComplete], revertOnUpdate: true });
  return <div ref={ref} className="loader" role="status" aria-label="Preparing merak"><Logo /><p>A little art. A little indulgence.</p><div className="loading-line" /></div>;
}
