import MotionEntrance from './MotionEntrance';
import { Check } from 'lucide-react';

export default function Toast({ message }) {
  return (
    <MotionEntrance role="status" className="toast">
      <Check size={17} />{message}
    </MotionEntrance>
  );
}
