import { useRef } from 'react';
import { gsap, useGSAP } from '../motion/gsap';
import { reducedMotion } from '../motion/runtime';
import { motionTokens as m } from '../motion/tokens';

// Small non-dialog UI entrances share the same timing and cleanup as scroll effects.
export default function MotionEntrance({ as: Tag = 'div', children, ...props }) {
  const ref = useRef(null);
  useGSAP(() => {
    if (!reducedMotion()) gsap.from(ref.current, { opacity: 0, y: 10, duration: m.duration.medium, ease: m.ease.out });
  }, { scope: ref });
  return <Tag ref={ref} {...props}>{children}</Tag>;
}
