import { ArrowDownRight, ArrowRight } from 'lucide-react';
import TextReveal from '../motion/TextReveal';
import Parallax from '../motion/Parallax';
import HeroVideo from '../components/HeroVideo';
import { Link } from '../lib/router';

export default function Hero({ loading }) {
  return (
    <section className="hero hero-editorial" id="top" aria-labelledby="hero-title">
      <div className="hero-editorial-copy">
        <p className="eyebrow">The art of a little more</p>
        <h1 id="hero-title"><TextReveal as="span" enabled={!loading}>Some moments</TextReveal><TextReveal as="span" enabled={!loading}>deserve <strong>merak.</strong></TextReveal></h1>
        <p className="hero-deck">A patisserie imagined for the celebrations you remember, and the ordinary days you choose to make special.</p>
        <Link className="button dark" to="/collection">Explore the collection <ArrowRight size={17} /></Link>
        <span className="hero-edition">A fictional patisserie · A portfolio experience</span>
      </div>
      <Parallax className="hero-editorial-media" distance={3} aria-hidden="true">
        <img className="hero-photo" src="/hero-poster.jpg" alt="" width="1200" height="900" fetchPriority="high" />
        <HeroVideo />
      </Parallax>
      <a className="hero-scroll" href="#made-in-layers" aria-label="Discover the story: Made in layers"><span>Discover the story</span><ArrowDownRight size={19} /></a>
    </section>
  );
}
