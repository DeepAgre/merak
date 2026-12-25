import { motion } from 'framer-motion';
import Logo from './Logo';

export default function Loader() {
  return (
    <motion.div className="loader" exit={{ y: '-100%' }} transition={{ duration: .7, ease: [.76, 0, .24, 1] }}>
      <Logo /><p>A little art. A little indulgence.</p><div className="loading-line" />
    </motion.div>
  );
}
