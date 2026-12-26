import { ArrowUpRight, Gift } from 'lucide-react';
import { Link } from '../lib/router';
import { photo, photoSrcSet } from '../lib/media';

const GIFT_CLIP_PATH = 'M0,.082 C.0556,.042 .1111,.03 .1736,.052 C.2361,.074 .2639,.112 .3264,.106 C.3889,.1 .4167,.046 .4792,.04 C.5417,.034 .5694,.084 .6319,.104 C.6944,.124 .7222,.1 .7847,.072 C.8472,.044 .9167,.036 1,.068 L1,.932 C.9167,.964 .8472,.956 .7847,.928 C.7222,.9 .6944,.876 .6319,.896 C.5694,.916 .5417,.966 .4792,.96 C.4167,.954 .3889,.9 .3264,.894 C.2639,.888 .2361,.926 .1736,.948 C.1111,.97 .0556,.958 0,.918 Z';

export default function Gifting({ onShopCategory }) {
  return (
    <section className="gifting" id="gifting">
      <div className="gift-photo"><img src={photo('photo-1569864358642-9d1684040f43', 960)} srcSet={photoSrcSet('photo-1569864358642-9d1684040f43')} sizes="(max-width: 650px) 100vw, 50vw" alt="An assortment of delicate macarons" width="960" height="1200" fetchPriority="high" decoding="async" /></div>
      <div className="gift-copy">
        <Gift size={30} strokeWidth={1} />
        <p className="eyebrow">The art of giving</p>
        <h1>A thoughtful gesture.<br /><em>A lasting impression.</em></h1>
        <p>Beautiful little creations, ready for the people who matter. Add a personal note at checkout and make the moment entirely theirs.</p>
        <Link className="button dark" to="/collection" onClick={() => onShopCategory('Petite desserts')}>Discover gifting <ArrowUpRight size={17} /></Link>
        <span className="gift-footnote">A personal message, with every selection.</span>
      </div>
      <svg className="gift-clip-defs" width="0" height="0" aria-hidden="true" focusable="false"><defs><clipPath id="gift-wave-clip" clipPathUnits="objectBoundingBox"><path d={GIFT_CLIP_PATH} /></clipPath></defs></svg>
    </section>
  );
}
