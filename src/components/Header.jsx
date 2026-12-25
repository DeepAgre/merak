import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Menu, Search, ShoppingBag, X } from 'lucide-react';
import Logo from './Logo';
import { Link } from '../lib/router';
import { useRouter } from '../lib/router-context';
import { canHover } from '../lib/device';
import { photo } from '../lib/media';
import { money } from '../lib/format';

export default function Header({ navPath, categories, featured, count, nav, setNav, mega, setMega, onOpenBag, goToCategory }) {
  const { navigate } = useRouter();
  const headerRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    if (!mega) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') { setMega(false); triggerRef.current?.focus(); } };
    const onClick = (e) => { if (!headerRef.current?.contains(e.target)) setMega(false); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onClick);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onClick); };
  }, [mega, setMega]);

  const logoClick = (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setNav(false);
    setMega(false);
    navigate('/');
  };

  const onTriggerClick = (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (window.matchMedia('(min-width:651px)').matches && !canHover()) { setMega((m) => !m); return; }
    setNav(false);
    setMega(false);
    navigate('/collection');
  };

  const pickCategory = (category) => {
    setMega(false);
    setNav(false);
    goToCategory(category);
  };

  const navLink = (to, text) => (
    <Link to={to} className={navPath === to ? 'is-active' : ''} aria-current={navPath === to ? 'page' : undefined} onMouseEnter={() => setMega(false)}>{text}</Link>
  );

  return (
    <header ref={headerRef} onMouseLeave={() => setMega(false)} onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setMega(false); }}>
      <Logo href="/" tagline label="merak home" onClick={logoClick} />
      <nav className={nav ? 'nav open' : 'nav'} aria-label="Main">
        <a href="/collection" ref={triggerRef} className="nav-trigger" aria-expanded={mega} aria-controls="mega-menu" onMouseEnter={() => { if (canHover()) setMega(true); }} onFocus={() => { if (canHover()) setMega(true); }} onClick={onTriggerClick}>The collection <ChevronDown size={13} /></a>
        <div className="nav-cats" aria-label="Collection categories">
          {['All creations', ...categories].map((c) => <button key={c} onClick={() => pickCategory(c)}>{c}</button>)}
        </div>
        {navLink('/philosophy', 'Our philosophy')}
        {navLink('/gifting', 'The art of gifting')}
        {navLink('/work-with-me', 'Work with me')}
      </nav>
      <div className="header-actions">
        <Link className="icon" to="/collection" aria-label="Explore collection"><Search size={19} /></Link>
        <button className="icon bag-button" onClick={onOpenBag} aria-label={`Open bag, ${count} items`}><ShoppingBag size={19} /><span className="bag-count">{count}</span></button>
        <button className="icon mobile-menu" onClick={() => setNav(!nav)} aria-label="Toggle navigation" aria-expanded={nav}>{nav ? <X /> : <Menu />}</button>
      </div>
      <AnimatePresence>
        {mega && (
          <motion.div id="mega-menu" className="mega" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .28, ease: [.22, 1, .36, 1] }}>
            <div className="mega-inner">
              <div className="mega-cats">
                <p className="eyebrow">Shop by creation</p>
                {categories.map((c) => <button key={c} onClick={() => pickCategory(c)}>{c}</button>)}
                <button className="mega-all" onClick={() => pickCategory('All creations')}>View the full collection <ArrowRight size={13} /></button>
              </div>
              <div className="mega-featured">
                {featured.map((p) => (
                  <Link className="mega-card" key={p.id} to={`/collection/${p.slug}`} onClick={() => setMega(false)}>
                    <div className="mega-card-image"><img src={photo(p.image, 600)} alt={p.name} /></div>
                    <h3>{p.name}</h3>
                    <p>{money(p.price)}</p>
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
