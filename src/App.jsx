import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight, ShoppingBag, X, Menu, Search, Plus, Minus, Truck, Gift, Check, ChevronDown, Clock, ShieldCheck, MapPin, Package, Github, Linkedin, FileText, Mail, Sparkles, Star } from 'lucide-react';
import './merak.css';
import BusinessContact from './BusinessContact';
import Logo from './Logo';
import HeroVideo from './HeroVideo';
import { Link } from './router';
import { RouterContext, readPath } from './router-context';

const photo = (id, width = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

const products = [
  { id: 1, name: 'Noir chocolate gâteau', category: 'Celebration cakes', price: 2400, image: 'photo-1578985545062-69928b1d9587', note: 'Dark chocolate · vanilla cream', description: 'Layers of chocolate sponge, silky ganache and a delicate vanilla cream. A quietly dramatic centrepiece.', tag: 'Signature', allergens: 'Wheat, dairy, eggs', sizes: ['500 g', '1 kg'] },
  { id: 2, name: 'Strawberry cloud', category: 'Celebration cakes', price: 2200, image: 'photo-1464305795204-6f5bbfc7fb81', note: 'Strawberry · whipped cream', description: 'A light sponge layered with strawberry compote and whipped vanilla cream, finished with fresh berries.', tag: 'Seasonal', allergens: 'Wheat, dairy, eggs', sizes: ['500 g', '1 kg'] },
  { id: 3, name: 'Midnight cocoa cupcake', category: 'Petite desserts', price: 680, image: 'photo-1576618148400-f54bed99fcfd', note: 'Chocolate · soft buttercream', description: 'Four little chocolate cakes with a generous swirl of buttercream. Made for sharing, or keeping.', tag: 'Box of four', allergens: 'Wheat, dairy, eggs', sizes: ['4 pieces', '8 pieces'] },
  { id: 4, name: 'Parisian macarons', category: 'Petite desserts', price: 950, image: 'photo-1569864358642-9d1684040f43', note: 'Almond · assorted ganaches', description: 'Delicate almond shells with a selection of chocolate, vanilla and fruit fillings, presented in a keepsake box.', tag: 'Gift favourite', allergens: 'Almonds, dairy, eggs', sizes: ['6 pieces', '12 pieces'] },
  { id: 5, name: 'Butter croissant', category: 'Viennoiserie', price: 320, image: 'photo-1555507036-ab1f4038808a', note: 'Cultured butter · golden layers', description: 'A golden, crisp shell with a soft, open centre. An invitation to make a little more of your morning.', tag: 'Morning ritual', allergens: 'Wheat, dairy, eggs', sizes: ['1 piece', '2 pieces'] },
  { id: 6, name: 'Cinnamon morning bun', category: 'Viennoiserie', price: 380, image: 'photo-1509365465985-25d11c17e812', note: 'Cinnamon · brown sugar', description: 'Soft rolled dough wrapped around cinnamon sugar and finished with a light glaze.', tag: 'Slow mornings', allergens: 'Wheat, dairy, eggs', sizes: ['1 piece', '2 pieces'] },
  { id: 7, name: 'Chocolate chunk cookies', category: 'Cookies & breads', price: 720, image: 'photo-1499636136210-6f4ee915583e', note: 'Dark chocolate · sea salt', description: 'Golden edges, a tender centre and generous pieces of dark chocolate. Finished with a little sea salt.', tag: 'Box of six', allergens: 'Wheat, dairy, eggs', sizes: ['6 pieces', '12 pieces'] },
  { id: 8, name: 'Country sourdough', category: 'Cookies & breads', price: 540, image: 'photo-1509440159596-0249088772ff', note: 'Golden crust · gentle tang', description: 'A beautifully crusted country loaf with a soft, textured interior. Slice generously and serve with butter.', tag: 'The daily loaf', allergens: 'Wheat', sizes: ['1 loaf', '2 loaves'] },
];
const categories = [...new Set(products.map((p) => p.category))];
const featured = [products[0], products[1], products[3]];
const offers = [
  { text: 'Complimentary delivery on orders above ₹2,500', action: 'Explore the collection' },
  { text: 'A warm welcome — 10% off your first order', action: 'Shop now' },
  { text: 'Hurry — fresh batches are made every morning', action: 'Order today' },
];
const reviewRows = [
  [['Ananya S.', 'The noir gâteau was the quiet star of my mother’s birthday. Deep, rich and not too sweet.'], ['Rohan M.', 'Butter croissants arrive warm and shatteringly crisp. My Sunday mornings are sorted.'], ['Priya K.', 'Ordered macarons for a client gift. The box looked so beautiful that nobody wanted to open it.'], ['Kabir D.', 'Delivery was right on time and the packaging was spotless. Small details, big difference.'], ['Meera J.', 'The strawberry cloud is light as air. Finished with fresh berries, exactly as promised.']],
  [['Aditya N.', 'Midnight cocoa cupcakes disappeared in ten minutes. The buttercream is silky, not heavy.'], ['Sneha R.', 'A handwritten note in the gift box made my sister tear up. Such a lovely touch.'], ['Arjun V.', 'Country sourdough with salted butter. Simple, honest and beautifully baked.'], ['Isha T.', 'Ordered for a house party. Every single plate came back empty. That says it all.'], ['Neel P.', 'The cinnamon morning bun is my new ritual. Warm, spiced and gone too soon.']],
];
const reviewTones = ['tone-1', 'tone-2', 'tone-3', 'tone-4'];
const canHover = () => window.matchMedia('(hover: hover) and (min-width:651px)').matches;
const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const money = (n) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);
const tomorrow = () => { const d = new Date(); d.setDate(d.getDate() + 1); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

const PAGES = {
  '/': { title: 'merak | The art of indulgence', label: 'Home' },
  '/collection': { title: 'The collection | merak', label: 'The collection' },
  '/philosophy': { title: 'Our philosophy | merak', label: 'Our philosophy' },
  '/gifting': { title: 'The art of gifting | merak', label: 'The art of gifting' },
  '/work-with-me': { title: 'Work with me | merak', label: 'Work with me' },
};

function Dialog({ children, onClose, label, drawer = false }) {
  const ref = useRef(null);
  const closeRef = useRef(onClose);
  useEffect(() => { closeRef.current = onClose; }, [onClose]);
  useEffect(() => {
    const previous = document.activeElement;
    ref.current?.focus();
    const key = (e) => {
      if (e.key === 'Escape') closeRef.current();
      if (e.key === 'Tab') {
        const els = ref.current?.querySelectorAll('button,a,input,select,textarea,[tabindex="0"]');
        const list = [...els].filter((el) => !el.disabled);
        if (!list.length) return;
        if (e.shiftKey && document.activeElement === list[0]) { e.preventDefault(); list.at(-1).focus(); }
        else if (!e.shiftKey && document.activeElement === list.at(-1)) { e.preventDefault(); list[0].focus(); }
      }
    };
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('keydown', key); previous?.focus(); };
  }, []);
  return (
    <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-label={label} className={drawer ? 'dialog drawer' : 'dialog'} initial={drawer ? { x: 80 } : { y: 30, scale: .97 }} animate={{ x: 0, y: 0, scale: 1 }} onClick={(e) => e.stopPropagation()}>
        <button className="close icon" onClick={onClose} aria-label="Close dialog"><X /></button>
        {children}
      </motion.div>
    </motion.div>
  );
}

const WAVE_PATH = 'M0,62 C80,22 160,10 250,32 C340,54 380,92 470,86 C560,80 600,26 690,20 C780,14 820,64 910,84 C1000,104 1040,80 1130,52 C1220,24 1320,16 1440,48 L1440,110 L0,110 Z';
const GIFT_CLIP_PATH = 'M0,.082 C.0556,.042 .1111,.03 .1736,.052 C.2361,.074 .2639,.112 .3264,.106 C.3889,.1 .4167,.046 .4792,.04 C.5417,.034 .5694,.084 .6319,.104 C.6944,.124 .7222,.1 .7847,.072 C.8472,.044 .9167,.036 1,.068 L1,.932 C.9167,.964 .8472,.956 .7847,.928 C.7222,.9 .6944,.876 .6319,.896 C.5694,.916 .5417,.966 .4792,.96 C.4167,.954 .3889,.9 .3264,.894 C.2639,.888 .2361,.926 .1736,.948 C.1111,.97 .0556,.958 0,.918 Z';

function Wave({ from = 'transparent', to, flip = false, className = '' }) {
  return (
    <div className={`wave${flip ? ' is-flip' : ''}${className ? ` ${className}` : ''}`} style={{ background: from }} aria-hidden="true">
      <svg viewBox="0 0 1440 110" preserveAspectRatio="none" focusable="false">
        <path d={WAVE_PATH} fill={to} opacity=".45" transform="translate(0 -20)" />
        <path d={WAVE_PATH} fill={to} />
      </svg>
    </div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [route, setRoute] = useState(() => (PAGES[readPath()] ? readPath() : '/'));
  const [cover, setCover] = useState(null);
  const [nav, setNav] = useState(false);
  const [selected, setSelected] = useState(null);
  const [size, setSize] = useState(0);
  const [bag, setBag] = useState(false);
  const [step, setStep] = useState(0);
  const [offer, setOffer] = useState(false);
  const [toast, setToast] = useState('');
  const [category, setCategory] = useState('All creations');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('curated');
  const [code, setCode] = useState('');
  const [discount, setDiscount] = useState(false);
  const [codeError, setCodeError] = useState('');
  const [mega, setMega] = useState(false);
  const [ribbon, setRibbon] = useState(0);
  const headerRef = useRef(null);
  const triggerRef = useRef(null);
  const heroLineRef = useRef(null);
  const heroMerakRef = useRef(null);
  const pendingRef = useRef(null);
  const coverRef = useRef(null);
  useEffect(() => { coverRef.current = cover; }, [cover]);
  const [cart, setCart] = useState(() => { try { const c = JSON.parse(localStorage.getItem('merak-bag') || '[]'); return Array.isArray(c) ? c.filter((i) => products.some((p) => p.id === i.productId) && Number.isFinite(i.price) && i.qty > 0) : []; } catch { return []; } });
  const [delivery, setDelivery] = useState({ name: '', email: '', address: '', city: 'Mumbai', pin: '', date: tomorrow(), slot: '10:00 – 13:00', note: '' });

  useEffect(() => {
    if (!PAGES[readPath()]) window.history.replaceState({}, '', '/');
  }, []);

  useEffect(() => {
    document.title = (PAGES[route] || PAGES['/']).title;
  }, [route]);

  useEffect(() => {
    const onPop = () => {
      const to = readPath();
      if (!PAGES[to]) { window.history.replaceState({}, '', '/'); setRoute('/'); return; }
      if (to === route) return;
      setMega(false); setNav(false); setSelected(null); setBag(false);
      if (coverRef.current) { setRoute(to); window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); return; }
      setCover({ to, phase: 'in', push: false });
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [route]);

  const applyPending = () => {
    const pending = pendingRef.current;
    pendingRef.current = null;
    if (!pending) return;
    if (pending.category) { setCategory(pending.category); setQuery(''); }
    if (pending.product) {
      const found = products.find((p) => p.id === pending.product);
      if (found) { setSelected(found); setSize(0); }
    }
  };

  const commitRoute = (to, push) => {
    if (push) window.history.pushState({}, '', to);
    setRoute(to);
    applyPending();
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  };

  const navigate = (to) => {
    const target = to === '/' ? '/' : `/${String(to).replace(/^\/+|\/+$/g, '')}`;
    setMega(false);
    setNav(false);
    if (target === route) {
      if (!selected && !bag && !cover) window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (cover) return;
    setCover({ to: target, phase: 'in', push: true });
  };

  const onCoverDone = () => {
    if (!cover) return;
    if (cover.phase === 'in') {
      commitRoute(cover.to, cover.push);
      window.setTimeout(() => {
        setCover((current) => (current && current.phase === 'in' ? { ...current, phase: 'out' } : current));
      }, 140);
    } else {
      setCover(null);
    }
  };

  const goToCategory = (c) => {
    setMega(false);
    setNav(false);
    if (route === '/collection') {
      setCategory(c);
      setQuery('');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    pendingRef.current = { ...(pendingRef.current || {}), category: c };
    navigate('/collection');
  };

  const openProduct = (p) => {
    setMega(false);
    if (route === '/collection') { setSelected(p); setSize(0); return; }
    pendingRef.current = { ...(pendingRef.current || {}), product: p.id };
    navigate('/collection');
  };

  const logoClick = (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setNav(false);
    setMega(false);
    navigate('/');
  };

  useEffect(() => { const t = setTimeout(() => setLoading(false), 1800); return () => clearTimeout(t); }, []);

  useEffect(() => {
    if (loading || offer) return undefined;
    const onScroll = () => {
      if (window.scrollY < 80) return;
      window.removeEventListener('scroll', onScroll);
      if (sessionStorage.getItem('merak-offer')) return;
      sessionStorage.setItem('merak-offer', 'seen');
      setOffer(true);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    const t = setTimeout(onScroll, 600);
    return () => { window.removeEventListener('scroll', onScroll); clearTimeout(t); };
  }, [loading, offer]);

  useEffect(() => {
    const line = heroLineRef.current;
    const word = heroMerakRef.current;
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
  }, [route]);

  useEffect(() => { localStorage.setItem('merak-bag', JSON.stringify(cart)); }, [cart]);
  useEffect(() => { if (!toast) return undefined; const t = setTimeout(() => setToast(''), 3000); return () => clearTimeout(t); }, [toast]);
  useEffect(() => {
    const locked = bag || selected || (offer && !loading) || Boolean(cover);
    document.body.style.overflow = locked ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [bag, selected, offer, loading, cover]);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setInterval(() => setRibbon((i) => (i + 1) % offers.length), 4500);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    if (!mega) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') { setMega(false); triggerRef.current?.focus(); } };
    const onClick = (e) => { if (!headerRef.current?.contains(e.target)) setMega(false); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onClick);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onClick); };
  }, [mega]);

  const closeOffer = () => { setOffer(false); sessionStorage.setItem('merak-offer', 'seen'); };
  const count = cart.reduce((n, i) => n + i.qty, 0);
  const subtotal = cart.reduce((n, i) => n + i.qty * i.price, 0);
  const saving = discount ? Math.round(subtotal * .1) : 0;
  const shipping = subtotal >= 2500 || !subtotal ? 0 : 150;
  const total = subtotal - saving + shipping;
  const add = () => {
    const key = `${selected.id}-${size}`;
    setCart((c) => (c.some((i) => i.key === key) ? c.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i)) : [...c, { key, productId: selected.id, name: selected.name, portion: selected.sizes[size], image: selected.image, price: selected.price * (size + 1), qty: 1 }]));
    setSelected(null);
    setToast('A little pleasure, added to your bag.');
  };
  const filtered = products.filter((p) => (category === 'All creations' || p.category === category) && `${p.name} ${p.note}`.toLowerCase().includes(query.toLowerCase())).sort((a, b) => (sort === 'low' ? a.price - b.price : sort === 'high' ? b.price - a.price : a.id - b.id));
  const openBag = () => { setStep(0); setBag(true); };

  const productCard = (p) => (
    <motion.button key={p.id} className="product" onClick={() => openProduct(p)} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .6 }}>
      <div className="product-image"><img src={photo(p.image)} alt={p.name} loading="lazy" /><span className="tag">{p.tag}</span><span className="product-add"><Plus size={20} /></span></div>
      <div className="product-meta"><span>{p.category}</span><span>{money(p.price)}</span></div>
      <h3>{p.name}</h3>
      <p>{p.note}</p>
    </motion.button>
  );

  const reviewsSection = (
    <section className="reviews" id="reviews" aria-label="Customer reviews">
      <div className="reviews-head">
        <p className="eyebrow">Kind words</p>
        <h2>Our customers <em>love us.</em></h2>
        <p className="reviews-rating"><span className="review-stars" aria-hidden="true">{Array.from({ length: 5 }, (_, i) => <Star key={i} size={13} fill="currentColor" strokeWidth={0} />)}</span><strong>5.0 star</strong><span>Based on all customer reviews</span></p>
      </div>
      <div className="reviews-rows">
        {reviewRows.map((row, r) => (
          <div className={`reviews-track${r ? ' is-lower' : ''}`} key={r}>
            <div className="reviews-marquee">
              {[...row, ...row].map(([name, text], i) => (
                <article className={`review-card${i >= row.length ? ' is-clone' : ''}`} key={`${name}-${i}`} aria-hidden={i >= row.length || undefined}>
                  <span className={`review-avatar ${reviewTones[(i % row.length) % reviewTones.length]}`} aria-hidden="true">{name[0]}</span>
                  <div className="review-body">
                    <p className="review-meta"><strong>{name}</strong><span className="review-stars" role="img" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, k) => <Star key={k} size={12} fill="currentColor" strokeWidth={0} aria-hidden="true" />)}</span></p>
                    <p className="review-text">{text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="reviews-note">Sample reviews for this fictional storefront</p>
    </section>
  );

  const faqSection = (
    <section className="section faq">
      <div><p className="eyebrow">A few considered details</p><h2>Before your<br /> <em>first bite.</em></h2></div>
      <div>
        {[['When can I schedule delivery?', 'The demonstration checkout offers delivery from tomorrow, with morning, afternoon and evening windows. No real delivery is booked.'], ['Can I include a gift message?', 'Yes. Add a personal message during checkout. It will appear in your order review.'], ['What about allergens?', 'Each product lists its sample allergens. This is a fictional storefront; specifications are illustrative and should not be used for a real dietary decision.'], ['Is this a real store?', 'merak is an ecommerce portfolio concept by Deep Prakash Agre. You can explore the complete shopping journey, including a simulated order confirmation. No payments or orders are sent.']].map(([q, a]) => (
          <details key={q}><summary>{q}<ChevronDown size={17} /></summary><p>{a}</p></details>
        ))}
      </div>
    </section>
  );

  const heroSection = (
    <section className="hero" id="top">
      <div className="hero-media" aria-hidden="true"><img className="hero-photo" src={photo('photo-1578985545062-69928b1d9587', 2000)} alt="" /><HeroVideo /></div>
      <div className="hero-shade" />
      <motion.div className="hero-copy" initial={{ opacity: 0, y: 35 }} animate={!loading ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1, delay: .2 }}>
        <h1><span className="hero-line" ref={heroLineRef}>Some moments deserve</span><span className="hero-merak" ref={heroMerakRef}>merak.</span></h1>
        <Link className="button cream" to="/collection">Explore the collection <span className="button-arrow"><ArrowRight size={16} /></span></Link>
      </motion.div>
      <div className="hero-bottom"><span>01</span><i /><span>SCROLL TO SAVOUR</span></div>
      <Wave to="#fff6f8" className="hero-wave" />
    </section>
  );

  const serviceStrip = (
    <div className="service-strip">
      {[[Package, 'Thoughtfully presented'], [Clock, 'Prepared for your occasion'], [Truck, 'Scheduled delivery'], [Gift, 'Made for giving']].map(([Icon, t]) => <span key={t}><Icon size={19} />{t}</span>)}
    </div>
  );

  const introSection = (
    <section className="intro" id="ritual">
      <p className="eyebrow">The merak philosophy</p>
      <h2>Not simply something sweet.<br /> <em>Something to remember.</em></h2>
      <p>That first quiet sip. A table full of familiar faces. A gift that says everything.<br />We imagine our creations around the moments that make a life feel full.</p>
      <div className="small-rule" />
    </section>
  );

  const giftingSection = (
    <section className="gifting" id="gifting">
      <div className="gift-photo"><img src={photo('photo-1569864358642-9d1684040f43')} alt="An assortment of delicate macarons" loading="lazy" /></div>
      <div className="gift-copy">
        <Gift size={30} strokeWidth={1} />
        <p className="eyebrow">The art of giving</p>
        <h2>A thoughtful gesture.<br /><em>A lasting impression.</em></h2>
        <p>Beautiful little creations, ready for the people who matter. Add a personal note at checkout and make the moment entirely theirs.</p>
        <Link className="button dark" to="/collection" onClick={() => { setCategory('Petite desserts'); setQuery(''); }}>Discover gifting <ArrowUpRight size={17} /></Link>
        <span className="gift-footnote">A personal message, with every selection.</span>
      </div>
      <svg className="gift-clip-defs" width="0" height="0" aria-hidden="true" focusable="false"><defs><clipPath id="gift-wave-clip" clipPathUnits="objectBoundingBox"><path d={GIFT_CLIP_PATH} /></clipPath></defs></svg>
    </section>
  );

  const homePage = (
    <>
      {heroSection}
      {serviceStrip}
      <Wave from="#fff6f8" to="#ffe1ea" />
      <section className="section home-featured" aria-labelledby="featured-heading">
        <div className="section-heading">
          <div><p className="eyebrow">A few favourites</p><h2 id="featured-heading">Made to be <em>remembered.</em></h2></div>
          <p>Small-batch cakes, delicate pastries and slow morning bakes.<br />Find your next little pleasure.</p>
        </div>
        <div className="products">{featured.map((p) => productCard(p))}</div>
        <div className="home-featured-more"><Link className="button dark" to="/collection">View the full collection <ArrowRight size={16} /></Link></div>
      </section>
      <Wave from="#ffe1ea" to="#fff6f8" flip />
      {reviewsSection}
      <Wave from="#fff6f8" to="#3a1d23" flip />
    </>
  );

  const collectionPage = (
    <>
      <div className="page-space" style={{ background: 'var(--blush)' }} />
      <section className="collection section" id="collection">
        <div className="section-heading">
          <div><p className="eyebrow">Crafted to be savoured</p><h2>The <em>collection.</em></h2></div>
          <p>From a morning ritual to a magnificent celebration.<br />Find your next little pleasure.</p>
        </div>
        <div className="catalog-tools">
          <div className="filters">{['All creations', ...new Set(products.map((p) => p.category))].map((c) => <button className={category === c ? 'active' : ''} key={c} onClick={() => setCategory(c)}>{c}</button>)}</div>
          <div className="search-sort">
            <label className="search"><Search size={16} /><input aria-label="Search the collection" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Find your favourite" /></label>
            <select aria-label="Sort collection" value={sort} onChange={(e) => setSort(e.target.value)}><option value="curated">Our selection</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select>
          </div>
        </div>
        <div className="products">{filtered.map((p) => productCard(p))}</div>
        {!filtered.length && <div className="empty"><Search /><h3>No creations found.</h3><button onClick={() => { setQuery(''); setCategory('All creations'); }}>Explore the full collection</button></div>}
      </section>
      <Wave from="#ffe1ea" to="#3a1d23" flip />
    </>
  );

  const philosophyPage = (
    <>
      <div className="page-space" style={{ background: 'var(--porcelain)' }} />
      {introSection}
      <Wave from="#fff6f8" to="#ffe1ea" />
      {faqSection}
      <Wave from="#ffe1ea" to="#3a1d23" flip />
    </>
  );

  const giftingPage = (
    <>
      <div className="page-space" style={{ background: 'var(--porcelain)' }} />
      <Wave from="#fff6f8" to="#ff8fab" />
      {giftingSection}
      <Wave from="#ff8fab" to="#3a1d23" flip />
    </>
  );

  const workPage = (
    <>
      <div className="page-space" style={{ background: 'var(--porcelain)' }} />
      <Wave from="#fff6f8" to="#ff8fab" />
      <BusinessContact />
      <Wave from="#ff8fab" to="#3a1d23" flip />
    </>
  );

  const pages = {
    '/': homePage,
    '/collection': collectionPage,
    '/philosophy': philosophyPage,
    '/gifting': giftingPage,
    '/work-with-me': workPage,
  };
  const activeRoute = PAGES[route] ? route : '/';
  const pageContent = pages[activeRoute];

  const softCover = prefersReducedMotion();

  const onRibbonClick = (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigate('/collection');
  };

  const onTriggerClick = (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (window.matchMedia('(min-width:651px)').matches && !canHover()) { setMega((m) => !m); return; }
    setNav(false);
    setMega(false);
    navigate('/collection');
  };

  const navLink = (to, text) => (
    <Link to={to} className={activeRoute === to ? 'is-active' : ''} aria-current={activeRoute === to ? 'page' : undefined} onMouseEnter={() => setMega(false)}>{text}</Link>
  );

  return (
    <RouterContext.Provider value={{ path: activeRoute, navigate }}>
      <div className="merak">
        <AnimatePresence>
          {loading && (
            <motion.div className="loader" exit={{ y: '-100%' }} transition={{ duration: .7, ease: [.76, 0, .24, 1] }}>
              <Logo /><p>A little art. A little indulgence.</p><div className="loading-line" />
            </motion.div>
          )}
        </AnimatePresence>

        <div className="ribbon" role="region" aria-label="Store offers">
          <AnimatePresence mode="wait" initial={false}>
            <motion.a key={ribbon} className="ribbon-item" href="/collection" onClick={onRibbonClick} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: .3, ease: [.22, 1, .36, 1] }}>
              <Sparkles size={12} /><span>{offers[ribbon].text}</span><strong>{offers[ribbon].action} <ArrowRight size={12} /></strong>
            </motion.a>
          </AnimatePresence>
        </div>

        <header ref={headerRef} onMouseLeave={() => setMega(false)} onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setMega(false); }}>
          <Logo href="/" tagline label="merak home" onClick={logoClick} />
          <nav className={nav ? 'nav open' : 'nav'} aria-label="Main">
            <a href="/collection" ref={triggerRef} className="nav-trigger" aria-expanded={mega} aria-controls="mega-menu" onMouseEnter={() => { if (canHover()) setMega(true); }} onFocus={() => { if (canHover()) setMega(true); }} onClick={onTriggerClick}>The collection <ChevronDown size={13} /></a>
            <div className="nav-cats" aria-label="Collection categories">
              {['All creations', ...categories].map((c) => <button key={c} onClick={() => goToCategory(c)}>{c}</button>)}
            </div>
            {navLink('/philosophy', 'Our philosophy')}
            {navLink('/gifting', 'The art of gifting')}
            {navLink('/work-with-me', 'Work with me')}
          </nav>
          <div className="header-actions">
            <Link className="icon" to="/collection" aria-label="Explore collection"><Search size={19} /></Link>
            <button className="icon bag-button" onClick={openBag} aria-label={`Open bag, ${count} items`}><ShoppingBag size={19} /><span className="bag-count">{count}</span></button>
            <button className="icon mobile-menu" onClick={() => setNav(!nav)} aria-label="Toggle navigation" aria-expanded={nav}>{nav ? <X /> : <Menu />}</button>
          </div>
          <AnimatePresence>
            {mega && (
              <motion.div id="mega-menu" className="mega" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .28, ease: [.22, 1, .36, 1] }}>
                <div className="mega-inner">
                  <div className="mega-cats">
                    <p className="eyebrow">Shop by creation</p>
                    {categories.map((c) => <button key={c} onClick={() => goToCategory(c)}>{c}</button>)}
                    <button className="mega-all" onClick={() => goToCategory('All creations')}>View the full collection <ArrowRight size={13} /></button>
                  </div>
                  <div className="mega-featured">
                    {featured.map((p) => (
                      <button className="mega-card" key={p.id} onClick={() => openProduct(p)}>
                        <div className="mega-card-image"><img src={photo(p.image, 600)} alt={p.name} /></div>
                        <h3>{p.name}</h3>
                        <p>{money(p.price)}</p>
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        <motion.main key={activeRoute} className="page" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5, ease: [.22, 1, .36, 1] }}>
          {pageContent}
        </motion.main>

        <footer>
          <div className="footer-top">
            <div><Logo href="/" label="merak home" onClick={logoClick} /><p>For moments worth savouring.</p></div>
            <div>
              <p className="eyebrow">Explore</p>
              <Link to="/collection">The collection</Link>
              <Link to="/gifting">Gifting</Link>
              <Link to="/philosophy">Our philosophy</Link>
              <Link to="/work-with-me">Work with me</Link>
            </div>
            <div>
              <p className="eyebrow">The creator</p>
              <Link to="/work-with-me">Need an ecommerce website?</Link>
              <p>Designed &amp; developed by Deep Prakash Agre</p>
              <div className="socials">
                <a href="https://github.com/DeepAgre" aria-label="GitHub" target="_blank" rel="noopener noreferrer"><Github /></a>
                <a href="https://www.linkedin.com/in/deep-agre-62328632a/" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"><Linkedin /></a>
                <a href="/Deep_Prakash_Agre_Resume.pdf" aria-label="View resume"><FileText /></a>
                <a href="mailto:deepagre1234@gmail.com" aria-label="Email Deep"><Mail /></a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} merak concept</span>
            <span>Fictional portfolio store · No real orders or payments</span>
            <a href="/Deep_Prakash_Agre_Resume.pdf">View resume <ArrowUpRight size={12} /></a>
          </div>
        </footer>

        <AnimatePresence>
          {cover && (
            <motion.div key="page-cover" className={`page-cover${softCover ? ' is-soft' : ''}`} role="status" aria-live="polite" initial={softCover ? { opacity: 0 } : { y: '100%' }} animate={softCover ? { opacity: cover.phase === 'in' ? 1 : 0 } : { y: cover.phase === 'in' ? '0%' : '-100%' }} transition={{ duration: softCover ? .28 : .55, ease: softCover ? 'linear' : [.76, 0, .24, 1] }} onAnimationComplete={onCoverDone}>
              <Logo />
              <p className="cover-label">{PAGES[cover.to]?.label || 'merak'}</p>
              <span className="loading-line" />
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {toast && <motion.div role="status" className="toast" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }}><Check size={17} />{toast}</motion.div>}
        </AnimatePresence>

        <AnimatePresence>
          {selected && (
            <Dialog label={selected.name} onClose={() => setSelected(null)}>
              <div className="product-detail">
                <img src={photo(selected.image)} alt={selected.name} />
                <div className="detail-copy">
                  <p className="eyebrow">{selected.category}</p>
                  <h2>{selected.name}</h2>
                  <p>{selected.description}</p>
                  <p className="allergens">Contains: {selected.allergens}</p>
                  <label>Choose your selection</label>
                  <div className="sizes">{selected.sizes.map((s, i) => <button className={size === i ? 'active' : ''} onClick={() => setSize(i)} key={s}>{s}</button>)}</div>
                  <div className="detail-price">{money(selected.price * (size + 1))}</div>
                  <button className="button dark" onClick={add}>Add to bag <ShoppingBag size={17} /></button>
                  <p className="detail-note"><Truck size={15} /> Complimentary delivery above ₹2,500</p>
                </div>
              </div>
            </Dialog>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {offer && !selected && !bag && !loading && !cover && (
            <Dialog label="Your merak welcome benefit" onClose={closeOffer}>
              <div className="offer-content">
                <Gift size={34} strokeWidth={1} />
                <p className="eyebrow">A little something, for you</p>
                <h2>Your first<br /><em>merak moment.</em></h2>
                <p>Enjoy 10% off your first selection.<br />A beautiful beginning, on us.</p>
                <div className="offer-code">MERAK10</div>
                <button className="button dark" onClick={() => { setDiscount(true); setCode('MERAK10'); closeOffer(); setToast('Welcome benefit applied to your bag.'); }}>Accept your welcome benefit <ArrowRight size={16} /></button>
                <small>Demo offer. Products only. One code per bag.</small>
                <button className="text-button" onClick={closeOffer}>Perhaps later</button>
              </div>
            </Dialog>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {bag && (
            <Dialog drawer label="Your shopping bag and checkout" onClose={() => setBag(false)}>
              <div className="drawer-content">
                <p className="eyebrow">Your merak moment</p>
                <h2>{['The bag.', 'Delivery details.', 'One last look.', 'Beautifully chosen.'][step]}</h2>
                {step < 3 && <div className="steps">{['Bag', 'Delivery', 'Review'].map((s, i) => <span className={step === i ? 'active' : ''} key={s}>{i + 1} / {s}</span>)}</div>}
                {step === 0 && (
                  <>
                    {!cart.length ? (
                      <div className="empty">
                        <ShoppingBag size={35} />
                        <h3>A little room for indulgence.</h3>
                        <p>Your bag is waiting for something lovely.</p>
                        <button className="button dark" onClick={() => { setBag(false); navigate('/collection'); }}>Explore the collection <ArrowRight size={17} /></button>
                      </div>
                    ) : (
                      <>
                        <p className="shipping-note"><Truck size={16} />{subtotal >= 2500 ? 'Your selection includes complimentary delivery.' : `${money(2500 - subtotal)} away from complimentary delivery.`}</p>
                        {cart.map((i) => (
                          <div className="bag-item" key={i.key}>
                            <img src={photo(i.image, 250)} alt={i.name} />
                            <div>
                              <h3>{i.name}</h3>
                              <p>{i.portion} · {money(i.price)}</p>
                              <div className="quantity">
                                <button aria-label={`Reduce ${i.name}`} onClick={() => setCart((c) => c.map((x) => (x.key === i.key ? { ...x, qty: x.qty - 1 } : x)).filter((x) => x.qty > 0))}><Minus size={13} /></button>
                                <span>{i.qty}</span>
                                <button aria-label={`Increase ${i.name}`} onClick={() => setCart((c) => c.map((x) => (x.key === i.key ? { ...x, qty: x.qty + 1 } : x)))}><Plus size={13} /></button>
                                <button className="remove" onClick={() => setCart((c) => c.filter((x) => x.key !== i.key))}>Remove</button>
                              </div>
                            </div>
                          </div>
                        ))}
                        <form className="promo" onSubmit={(e) => { e.preventDefault(); const ok = code.trim().toUpperCase() === 'MERAK10'; setDiscount(ok); setCodeError(ok ? 'Welcome benefit applied.' : 'Please enter MERAK10 for the welcome benefit.'); }}>
                          <input aria-label="Offer code" placeholder="Your invitation code" value={code} onChange={(e) => setCode(e.target.value)} />
                          <button>Apply</button>
                        </form>
                        <p role="status" className="code-feedback">{codeError}</p>
                        <div className="totals">
                          <p><span>Subtotal</span>{money(subtotal)}</p>
                          {discount && <p><span>Welcome benefit · 10%</span>−{money(saving)}</p>}
                          <p><span>Delivery</span>{shipping ? money(shipping) : 'Complimentary'}</p>
                          <strong><span>Total</span>{money(total)}</strong>
                        </div>
                        <button className="button dark full" onClick={() => setStep(1)}>Arrange delivery <ArrowRight size={17} /></button>
                        <small className="demo-note"><ShieldCheck size={14} /> Portfolio demo. No payment will be taken.</small>
                      </>
                    )}
                  </>
                )}
                {step === 1 && (
                  <form className="delivery-form" onSubmit={(e) => { e.preventDefault(); setStep(2); }}>
                    <p className="muted">Try the delivery experience with sample details. This information stays in this page and is never sent.</p>
                    {[['name', 'Full name', 'text'], ['email', 'Email address', 'email'], ['address', 'Delivery address', 'text'], ['city', 'City', 'text'], ['pin', 'Postal code', 'text']].map(([key, label, type]) => (
                      <label key={key}>{label}<input required type={type} value={delivery[key]} pattern={key === 'pin' ? '[0-9]{6}' : undefined} maxLength={key === 'pin' ? 6 : 160} onChange={(e) => setDelivery({ ...delivery, [key]: e.target.value })} /></label>
                    ))}
                    <div className="form-row">
                      <label>Delivery date<input required type="date" min={tomorrow()} value={delivery.date} onChange={(e) => setDelivery({ ...delivery, date: e.target.value })} /></label>
                      <label>Preferred window<select value={delivery.slot} onChange={(e) => setDelivery({ ...delivery, slot: e.target.value })}><option>10:00 – 13:00</option><option>13:00 – 17:00</option><option>17:00 – 20:00</option></select></label>
                    </div>
                    <label>A personal message, if you wish<textarea maxLength={240} value={delivery.note} onChange={(e) => setDelivery({ ...delivery, note: e.target.value })} placeholder="A little note for someone special…" /></label>
                    <button className="button dark full">Review your selection <ArrowRight size={17} /></button>
                    <button type="button" className="text-button" onClick={() => setStep(0)}>Back to bag</button>
                  </form>
                )}
                {step === 2 && (
                  <div className="review">
                    <p className="eyebrow">Your selection</p>
                    {cart.map((i) => <p className="review-line" key={i.key}><span>{i.qty} × {i.name}<small>{i.portion}</small></span>{money(i.price * i.qty)}</p>)}
                    <div className="address"><MapPin size={20} /><div><h3>{delivery.name}</h3><p>{delivery.address}, {delivery.city} {delivery.pin}</p><p>{delivery.email}</p><p>{delivery.date} · {delivery.slot}</p>{delivery.note && <p>Gift note: {delivery.note}</p>}</div></div>
                    <div className="totals"><p><span>Delivery</span>{shipping ? money(shipping) : 'Complimentary'}</p>{discount && <p><span>Welcome benefit</span>−{money(saving)}</p>}<strong><span>Total</span>{money(total)}</strong></div>
                    <p className="muted">This completes a simulated order. Nothing is sent to a bakery and no payment is collected.</p>
                    <button className="button dark full" onClick={() => { setStep(3); setCart([]); }}>Complete demo order <Check size={17} /></button>
                    <button className="text-button" onClick={() => setStep(1)}>Edit delivery details</button>
                  </div>
                )}
                {step === 3 && (
                  <div className="confirmation">
                    <span className="confirmation-icon"><Check size={32} /></span>
                    <h3>A moment, made yours.</h3>
                    <p>Your demonstration order is complete. Thank you for exploring the merak experience.</p>
                    <p className="muted">No real order was placed or payment taken. Your delivery details have not been sent.</p>
                    <button className="button dark" onClick={() => { setBag(false); setDelivery({ name: '', email: '', address: '', city: 'Mumbai', pin: '', date: tomorrow(), slot: '10:00 – 13:00', note: '' }); }}>Continue exploring <ArrowRight size={17} /></button>
                  </div>
                )}
              </div>
            </Dialog>
          )}
        </AnimatePresence>
      </div>
    </RouterContext.Provider>
  );
}
