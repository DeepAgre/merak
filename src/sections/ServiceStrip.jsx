import { Clock, Gift, Package, Truck } from 'lucide-react';

const items = [[Package, 'Thoughtfully presented'], [Clock, 'Prepared for your occasion'], [Truck, 'Scheduled delivery'], [Gift, 'Made for giving']];

export default function ServiceStrip() {
  return (
    <div className="service-strip">
      {items.map(([Icon, text]) => <span key={text}><Icon size={19} />{text}</span>)}
    </div>
  );
}
