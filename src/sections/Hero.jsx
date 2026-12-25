import { motion } from 'framer-motion';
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
      <div className="hero-media" aria-hidden="true"><img className="hero-photo" src={photo('photo-1578985545062-69928b1d9587', 2000)} alt="" /><HeroVideo /></div>
      <div className="hero-shade" />
      <motion.div className="hero-copy" initial={{ opacity: 0, y: 35 }} animate={!loading ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1, delay: .2 }}>
        <h1><span className="hero-line" ref={lineRef}>Some moments deserve</span><span className="hero-merak" ref={wordRef}>merak.</span></h1>
        <Link className="button cream" to="/collection">Explore the collection <span className="button-arrow"><ArrowRight size={16} /></span></Link>
      </motion.div>
      <div className="hero-bottom"><span>01</span><i /><span>SCROLL TO SAVOUR</span></div>
      <Wave to="#fff6f8" className="hero-wave" />
    </section>
  );
}
