import TextReveal from '../motion/TextReveal';
import Parallax from '../motion/Parallax';
import { ArrowRight } from 'lucide-react';
import HeroVideo from '../components/HeroVideo';
import Wave from '../components/Wave';
import { Link } from '../lib/router';
import { photo } from '../lib/media';
import useHeroFit from '../hooks/useHeroFit';

export default function Hero({ loading }) {
  const { lineRef, wordRef } = useHeroFit();

  return (
    <section className="hero" id="top">
      <Parallax className="hero-media" aria-hidden="true"><img className="hero-photo" src={photo('photo-1578985545062-69928b1d9587', 2000)} alt="" /><HeroVideo /></Parallax>
      <div className="hero-shade" />
      <div className="hero-copy">
        <h1>
          <TextReveal as="span" className="hero-line" elementRef={lineRef} enabled={!loading}>Some moments deserve</TextReveal>
          <TextReveal as="span" className="hero-merak" elementRef={wordRef} enabled={!loading}>merak.</TextReveal>
        </h1>
        <Link className="button cream" to="/collection">Explore the collection <span className="button-arrow"><ArrowRight size={16} /></span></Link>
      </div>
      <div className="hero-bottom"><span>01</span><i /><span>SCROLL TO SAVOUR</span></div>
      <Wave to="#fff6f8" className="hero-wave" />
    </section>
  );
}
