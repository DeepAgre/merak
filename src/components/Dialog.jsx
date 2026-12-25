import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';

export default function Dialog({ children, onClose, label, drawer = false }) {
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
        if (e.shiftKey && document.activeElement === list[0]) { e.preventDefault(); list.at(-1).focus(); }
        else if (!e.shiftKey && document.activeElement === list.at(-1)) { e.preventDefault(); list[0].focus(); }
      }
    };
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('keydown', key); previous?.focus(); };
  }, []);
  return (
    <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-label={label} className={drawer ? 'dialog drawer' : 'dialog'} initial={drawer ? { x: 80 } : { y: 30, scale: .97 }} animate={{ x: 0, y: 0, scale: 1 }} onClick={(e) => e.stopPropagation()}>
        <button className="close icon" onClick={onClose} aria-label="Close dialog"><X /></button>
        {children}
      </motion.div>
    </motion.div>
  );
}
