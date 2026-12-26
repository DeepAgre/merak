import { useEffect, useState } from 'react';
import MotionEntrance from './MotionEntrance';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from '../lib/router';



export default function Ribbon({ offers }) {
  const [ribbon, setRibbon] = useState(0);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer;
    const sync = () => {
      clearInterval(timer);
      if (!preference.matches && offers.length) timer = setInterval(() => setRibbon((i) => (i + 1) % offers.length), 4500);
    };
    sync();
    preference.addEventListener('change', sync);
    return () => { clearInterval(timer); preference.removeEventListener('change', sync); };
  }, [offers.length]);

  if (!offers.length) return null;
  const active = offers[ribbon % offers.length];

  return (
    <div className="ribbon" role="region" aria-label="Store offers">
      <MotionEntrance key={ribbon}>
        <Link className="ribbon-item" to="/collection">
          <Sparkles size={12} /><span>{active.text}</span><strong>{active.action} <ArrowRight size={12} /></strong>
        </Link>
      </MotionEntrance>
    </div>
  );
}
