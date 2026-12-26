import { useLayoutEffect, useRef } from 'react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import Parallax from '../motion/Parallax';
import HeroVideo from '../components/HeroVideo';
import { Link } from '../lib/router';

export default function Hero() {
  const sentenceRef = useRef(null);
  const brandRef = useRef(null);

  useLayoutEffect(() => {
    const sentence = sentenceRef.current;
    const brand = brandRef.current;
    if (!sentence || !brand) return undefined;

    const measure = () => {
      brand.style.transform = 'none';
      const sentenceRange = document.createRange();
      const brandRange = document.createRange();
      sentenceRange.selectNodeContents(sentence);
      brandRange.selectNodeContents(brand);
      const sentenceWidth = sentenceRange.getBoundingClientRect().width;
      const brandWidth = brandRange.getBoundingClientRect().width;
      if (sentenceWidth && brandWidth) brand.style.transform = `scaleX(${sentenceWidth / brandWidth})`;
    };

    const observer = new ResizeObserver(measure);
    observer.observe(sentence);
    observer.observe(brand);
    measure();
    document.fonts?.ready.then(measure);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="hero hero-editorial" id="top" aria-labelledby="hero-title">
      <div className="hero-editorial-copy">
        <h1 id="hero-title"><span ref={sentenceRef} className="hero-title-line hero-title-line-basic">Some moments deserve</span><span className="hero-title-line hero-title-line-brand"><span ref={brandRef}>merak</span></span></h1>
        <Link className="button dark" to="/collection">Explore the collection <ArrowRight size={17} /></Link>
      </div>
      <Parallax className="hero-editorial-media" distance={3} aria-hidden="true">
        <img className="hero-photo" src="/hero-poster.jpg" alt="" width="1200" height="900" fetchPriority="high" />
        <HeroVideo />
      </Parallax>
      <a className="hero-scroll" href="#made-in-layers" aria-label="Scroll to Made in layers"><span>Discover the story</span><ArrowDownRight size={19} /></a>
    </section>
  );
}
