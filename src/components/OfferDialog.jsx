import { ArrowRight, Gift } from 'lucide-react';
import Dialog from './Dialog';

export default function OfferDialog({ onClose, onAccept }) {
  return (
    <Dialog label="Your merak welcome benefit" onClose={onClose}>
      <div className="offer-content">
        <Gift size={34} strokeWidth={1} />
        <p className="eyebrow">A little something, for you</p>
        <h2>Your first<br /><em>merak moment.</em></h2>
        <p>Enjoy 10% off your first selection.<br />A beautiful beginning, on us.</p>
        <div className="offer-code">MERAK10</div>
        <button className="button dark" onClick={onAccept}>Accept your welcome benefit <ArrowRight size={16} /></button>
        <small>Demo offer. Products only. One code per bag.</small>
        <button className="text-button" onClick={onClose}>Perhaps later</button>
      </div>
    </Dialog>
  );
}
