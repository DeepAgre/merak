import { useLayoutEffect } from 'react';
import { lockScroll } from '../motion/runtime';

// Every owner releases only its own lock; dialogs hold it through their exit animation.
export default function useBodyScrollLock(locked) {
  useLayoutEffect(() => locked ? lockScroll() : undefined, [locked]);
}
