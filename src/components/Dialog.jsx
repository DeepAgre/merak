import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import useBodyScrollLock from '../hooks/useBodyScrollLock';
import { motionTokens as m } from '../motion/tokens';
import { X } from 'lucide-react';

export default function Dialog({ children, onClose, label, drawer = false }) {
  useBodyScrollLock(true);
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const closeRef = useRef(onClose);
  useEffect(() => { closeRef.current = onClose; }, [onClose]);
  useEffect(() => {
    const previous = document.activeElement;
    ref.current?.focus();
    const key = (e) => {
      if (e.key === 'Escape') closeRef.current();
      if (e.key === 'Tab') {
        const els = ref.current?.querySelectorAll('button,a,input,select,textarea,[tabindex="0"]');
        const list = [...els].filter((el) => !el.disabled);
        if (!list.length) return;
        if (e.shiftKey && (document.activeElement === list[0] || document.activeElement === ref.current)) { e.preventDefault(); list.at(-1).focus(); }
        else if (!e.shiftKey && document.activeElement === list.at(-1)) { e.preventDefault(); list[0].focus(); }
      }
    };
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('keydown', key); previous?.focus(); };
  }, []);
  return (
    <motion.div className="overlay" transition={{ duration: m.duration.fast, ease: m.bezier.out }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div data-lenis-prevent data-scroll-lock-allow transition={{ duration: reduce ? m.duration.reduced : m.duration.medium, ease: m.bezier.out }} ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-label={label} className={drawer ? 'dialog drawer' : 'dialog'} initial={reduce ? { opacity: 0 } : drawer ? { x: 80 } : { y: 30, scale: .97 }} animate={{ opacity: 1, x: 0, y: 0, scale: 1 }} onClick={(e) => e.stopPropagation()}>
        <button className="close icon" onClick={onClose} aria-label="Close dialog"><X /></button>
        {children}
      </motion.div>
    </motion.div>
  );
}
