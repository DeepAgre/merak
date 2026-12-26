import { ArrowDownRight, ArrowRight } from 'lucide-react';
import TextReveal from '../motion/TextReveal';
import Parallax from '../motion/Parallax';
import HeroVideo from '../components/HeroVideo';
import { Link } from '../lib/router';

export default function Hero({ loading }) {
  return (
    <section className="hero hero-editorial" id="top" aria-labelledby="hero-title">
      <div className="hero-editorial-copy">
        <h1 id="hero-title"><TextReveal as="span" className="hero-title-line hero-title-line-basic" enabled={!loading}>Some moments deserve</TextReveal><TextReveal as="span" className="hero-title-line hero-title-line-brand" enabled={!loading}>merak</TextReveal></h1>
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
