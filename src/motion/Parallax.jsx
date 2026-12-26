import { useRef } from 'react';
import { gsap, useGSAP } from './gsap';
import { motionTokens as m } from './tokens';

export default function Parallax({ children, className = '', distance = m.parallax, ...props }) {
  const ref = useRef(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference) and (min-width: 768px)', () => {
      gsap.fromTo(ref.current.firstElementChild, { yPercent: -distance }, { yPercent: distance,
        ease: m.ease.linear, scrollTrigger: { id: 'merak:parallax', trigger: ref.current,
          start: 'top bottom', end: 'bottom top', scrub: true } });
    });
    return () => mm.revert();
  }, { scope: ref, dependencies: [distance], revertOnUpdate: true });
  return <div ref={ref} className={`parallax ${className}`} {...props}><div className="parallax-content">{children}</div></div>;
}
