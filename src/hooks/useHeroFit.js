import { useEffect, useRef } from 'react';

export default function useHeroFit() {
  const lineRef = useRef(null);
  const wordRef = useRef(null);

  useEffect(() => {
    const line = lineRef.current;
    const word = wordRef.current;
    if (!line || !word) return undefined;
    const fit = () => {
      const target = line.getBoundingClientRect().width;
      const ctx = document.createElement('canvas').getContext('2d');
      if (!ctx || !target) return;
      ctx.font = '800 100px "Bodoni Moda", "Playfair Display", Georgia, serif';
      if ('letterSpacing' in ctx) ctx.letterSpacing = '-1px';
      const natural = ctx.measureText('merak.').width;
      if (!natural) return;
      word.style.fontSize = `${(100 * target / natural).toFixed(2)}px`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(line);
    window.addEventListener('resize', fit);
    document.addEventListener('visibilitychange', fit);
    if (document.fonts?.ready) document.fonts.ready.then(fit).catch(() => {});
    return () => { ro.disconnect(); window.removeEventListener('resize', fit); document.removeEventListener('visibilitychange', fit); };
  }, []);

  return { lineRef, wordRef };
}
