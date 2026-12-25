import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from '../lib/router';
import { prefersReducedMotion } from '../lib/device';

const MotionLink = motion.create(Link);

export default function Ribbon({ offers }) {
  const [ribbon, setRibbon] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const t = setInterval(() => setRibbon((i) => (i + 1) % offers.length), 4500);
    return () => clearInterval(t);
  }, [offers.length]);

  return (
    <div className="ribbon" role="region" aria-label="Store offers">
      <AnimatePresence mode="wait" initial={false}>
        <MotionLink key={ribbon} className="ribbon-item" to="/collection" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: .3, ease: [.22, 1, .36, 1] }}>
          <Sparkles size={12} /><span>{offers[ribbon].text}</span><strong>{offers[ribbon].action} <ArrowRight size={12} /></strong>
        </MotionLink>
      </AnimatePresence>
    </div>
  );
}
