import { useRef } from 'react';
import { gsap, useGSAP } from './gsap';
import { motionTokens as m } from './tokens';

export default function ImageReveal({ children, className = '', ...props }) {
  const ref = useRef(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const images = ref.current.querySelectorAll('img');
      if (!images.length) return;
      gsap.set(images, { transition: 'none' });
      gsap.fromTo(images, { scale: m.imageScale, opacity: 0 }, { scale: 1, opacity: 1,
        clearProps: 'transform,opacity,transition',
        ease: m.ease.out, duration: m.duration.reveal,
        scrollTrigger: { id: 'merak:image', trigger: ref.current, start: 'top 92%', once: true } });
    });
    return () => mm.revert();
  }, { scope: ref });
  return <div ref={ref} className={`image-reveal ${className}`} {...props}>{children}</div>;
}
