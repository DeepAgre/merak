import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap, useGSAP } from './gsap';
import { motionTokens as m } from './tokens';

let pluginPromise;
const loadSplitText = () => {
  pluginPromise ||= import('gsap/SplitText').then(({ SplitText }) => {
    gsap.registerPlugin(SplitText);
    return SplitText;
  });
  return pluginPromise;
};

export default function TextReveal({ as: Tag = 'div', children, className = '', enabled = true, textKey, elementRef, ...props }) {
  const ref = useRef(null);
  const [splitText, setSplitText] = useState(null);
  const setRef = useCallback(node => {
    ref.current = node;
    if (elementRef) elementRef.current = node;
  }, [elementRef]);
  useEffect(() => {
    if (!enabled) return undefined;
    let active = true;
    const query = window.matchMedia('(min-width: 768px)');
    const load = () => {
      if (query.matches) loadSplitText().then(plugin => { if (active) setSplitText(() => plugin); }).catch(() => {});
    };
    load();
    query.addEventListener('change', load);
    return () => { active = false; query.removeEventListener('change', load); };
  }, [enabled]);
  useGSAP(() => {
    if (!enabled || !splitText) return;
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference) and (min-width: 768px)', () => {
      const split = splitText.create(ref.current, {
        type: 'lines', mask: 'lines', autoSplit: true, tag: 'span', aria: 'none',
        onSplit(self) {
          return gsap.from(self.lines, { yPercent: 105, opacity: 0, duration: m.duration.reveal,
            stagger: m.stagger, ease: m.ease.out,
            scrollTrigger: { id: 'merak:text', trigger: ref.current, start: 'top 90%', once: true } });
        },
      });
      return () => split.revert();
    });
    return () => mm.revert();
  }, { scope: ref, dependencies: [enabled, textKey, splitText], revertOnUpdate: true });
  return <Tag ref={setRef} className={`text-reveal ${className}`} {...props}>{children}</Tag>;
}
