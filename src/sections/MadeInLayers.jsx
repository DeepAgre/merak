import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap, useGSAP } from '../motion/gsap';
import { Link } from '../lib/router';

const beats = [
  { name: 'Sponge', line: 'Every good moment begins with care.', file: '01-sponge' },
  { name: 'Cream', line: 'A little softness changes everything.', file: '02-cream' },
  { name: 'Berries', line: 'Then comes the unexpected joy.', file: '03-berries' },
  { name: 'Ganache', line: 'Richness, made to linger.', file: '04-ganache' },
  { name: 'Topping', line: 'Made in layers. Made to remember.', file: '05-topping' },
];

export default function MadeInLayers() {
  const root = useRef(null);
  const lowPower = navigator.connection?.saveData || (navigator.deviceMemory && navigator.deviceMemory <= 4);
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      if (lowPower) return;
      const layers = gsap.utils.toArray('.layer-art', root.current);
      const lines = gsap.utils.toArray('.layer-line', root.current);
      gsap.set(layers.slice(1), { autoAlpha: 0, yPercent: -9 });
      gsap.set(lines.slice(1), { autoAlpha: 0, y: 18 });
      const timeline = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: {
        id: 'merak:layers', trigger: root.current, start: 'top top',
        end: () => `+=${window.innerHeight * 2.5}`, scrub: 0.5,
        pin: root.current.querySelector('.layers-stage'), anticipatePin: 1, invalidateOnRefresh: true,
      } });
      for (let i = 1; i < beats.length; i++) {
        timeline.to(lines[i - 1], { autoAlpha: 0, y: -18, duration: 0.22 }, i);
        timeline.to(layers[i], { autoAlpha: 1, yPercent: 0, duration: 0.7 }, i);
        timeline.to(lines[i], { autoAlpha: 1, y: 0, duration: 0.35 }, i + 0.42);
      }
      timeline.to({}, { duration: 0.55 });
    });
    return () => media.revert();
  }, { scope: root, dependencies: [lowPower], revertOnUpdate: true });

  return <section ref={root} className={lowPower ? 'layers is-static' : 'layers'} id="made-in-layers" aria-labelledby="layers-title">
    <div className="layers-stage">
      <div className="layers-intro"><p className="eyebrow">The merak signature</p><h2 id="layers-title">Made in <span>layers.</span></h2><p>One thoughtful detail at a time.</p></div>
      <div className="layers-visual" aria-hidden="true">
        {beats.map((beat, index) => <img className="layer-art" key={beat.file} src={`/layers/${beat.file}.svg`} alt="" width="1600" height="1800" loading={index ? 'lazy' : 'eager'} />)}
      </div>
      <div className="layers-static-visual"><img src="/layers/cake-complete.svg" alt="Illustrated chocolate cake with cream, berries, ganache and a final topping" width="1600" height="1800" loading="lazy" /></div>
      <div className="layers-story"><span className="layers-count">01 — 05</span><div className="layers-lines">{beats.map((beat, index) => <p className="layer-line" key={beat.file}><span>0{index + 1} / {beat.name}</span>{beat.line}</p>)}</div><Link to="/collection/noir-chocolate-gateau" className="layers-cta">Meet the Noir chocolate gâteau <ArrowUpRight size={19} /></Link></div>
      <p className="layers-disclaimer">Concept illustration · Portfolio demo</p>
    </div>
  </section>;
}
