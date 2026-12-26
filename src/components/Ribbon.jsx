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
      if (!preference.matches) timer = setInterval(() => setRibbon((i) => (i + 1) % offers.length), 4500);
    };
    sync();
    preference.addEventListener('change', sync);
    return () => { clearInterval(timer); preference.removeEventListener('change', sync); };
  }, [offers.length]);

  return (
    <div className="ribbon" role="region" aria-label="Store offers">
      <MotionEntrance key={ribbon}>
        <Link className="ribbon-item" to="/collection">
          <Sparkles size={12} /><span>{offers[ribbon].text}</span><strong>{offers[ribbon].action} <ArrowRight size={12} /></strong>
        </Link>
      </MotionEntrance>
    </div>
  );
}
