import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

export default function Toast({ message }) {
  return (
    <motion.div role="status" className="toast" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }}>
      <Check size={17} />{message}
    </motion.div>
  );
}
