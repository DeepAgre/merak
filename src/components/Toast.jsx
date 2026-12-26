import MotionEntrance from './MotionEntrance';
import { Check } from 'lucide-react';

export default function Toast({ message }) {
  return (
    <div className="toast-wrap"><MotionEntrance role="status" className="toast">
      <Check size={17} />{message}
    </MotionEntrance></div>
  );
}
