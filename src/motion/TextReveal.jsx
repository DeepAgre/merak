import { useCallback, useRef } from 'react';
import { gsap, SplitText, useGSAP } from './gsap';
import { motionTokens as m } from './tokens';

export default function TextReveal({ as: Tag = 'div', children, className = '', enabled = true, textKey, elementRef, ...props }) {
  const ref = useRef(null);
  const setRef = useCallback(node => {
    ref.current = node;
    if (elementRef) elementRef.current = node;
  }, [elementRef]);
  useGSAP(() => {
    if (!enabled) return;
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const split = SplitText.create(ref.current, {
        type: 'lines', mask: 'lines', autoSplit: true, tag: 'span',
        onSplit(self) {
          return gsap.from(self.lines, { yPercent: 105, opacity: 0, duration: m.duration.reveal,
            stagger: m.stagger, ease: m.ease.out,
            scrollTrigger: { id: 'merak:text', trigger: ref.current, start: 'top 90%', once: true } });
        },
      });
      return () => split.revert();
    });
    return () => mm.revert();
  }, { scope: ref, dependencies: [enabled, textKey], revertOnUpdate: true });
  return <Tag ref={setRef} className={`text-reveal ${className}`} {...props}>{children}</Tag>;
}
