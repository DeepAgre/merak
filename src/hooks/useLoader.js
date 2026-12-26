import { useEffect, useState, useCallback } from 'react';
import { motionTokens as m } from '../motion/tokens';

function needsIntro() {
  try { return sessionStorage.getItem(m.loaderSessionKey) !== '1'; } catch { return true; }
}
export default function useLoader() {
  const [loading, setLoading] = useState(needsIntro);
  const [ready, setReady] = useState(false);
  const complete = useCallback(() => {
    try { sessionStorage.setItem(m.loaderSessionKey, '1'); } catch { /* Storage can be unavailable. */ }
    setLoading(false);
  }, []);
  useEffect(() => {
    if (!loading) return;
    let cancelled = false;
    const image = document.querySelector('.hero-photo');
    let detach = () => {};
    const imageReady = new Promise(resolve => {
      if (!image || image.complete) return resolve();
      const finish = () => resolve();
      image.addEventListener('load', finish, { once: true });
      image.addEventListener('error', finish, { once: true });
      detach = () => { image.removeEventListener('load', finish); image.removeEventListener('error', finish); };
    });
    const finish = () => { if (!cancelled) setReady(true); };
    const timeout = setTimeout(finish, m.loaderDeadline);
    // Wall-clock cap also covers a throttled GSAP ticker or a slow first frame.
    const deadline = setTimeout(complete, m.loaderDeadline + m.duration.loaderExit * 1000);
    Promise.all([document.fonts?.ready, imageReady]).then(() => { clearTimeout(timeout); finish(); });
    return () => { cancelled = true; clearTimeout(timeout); clearTimeout(deadline); detach(); };
  }, [loading, complete]);
  return { loading, ready, complete };
}
