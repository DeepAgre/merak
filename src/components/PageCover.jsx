import { motion } from 'framer-motion';
import Logo from './Logo';

export default function PageCover({ label, phase, softCover, onAnimationComplete }) {
  return (
    <motion.div
      className={`page-cover${softCover ? ' is-soft' : ''}`}
      role="status"
      aria-live="polite"
      initial={softCover ? { opacity: 0 } : { y: '100%' }}
      animate={softCover ? { opacity: phase === 'in' ? 1 : 0 } : { y: phase === 'in' ? '0%' : '-100%' }}
      transition={{ duration: softCover ? .28 : .55, ease: softCover ? 'linear' : [.76, 0, .24, 1] }}
      onAnimationComplete={onAnimationComplete}
    >
      <Logo />
      <p className="cover-label">{label || 'merak'}</p>
      <span className="loading-line" />
    </motion.div>
  );
}
