import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import './merak.css';
import { RouterContext, readPath } from './lib/router-context';
import { prefersReducedMotion } from './lib/device';
import { offers } from './data/offers';
import { getCategories, getFeaturedProducts } from './data/products';
import { getPage } from './data/pages';
import useLoader from './hooks/useLoader';
import useWelcomeOffer from './hooks/useWelcomeOffer';
import useCart from './hooks/useCart';
import useCheckout from './hooks/useCheckout';
import useCollectionFilters from './hooks/useCollectionFilters';
import usePageMeta from './hooks/usePageMeta';
import useBodyScrollLock from './hooks/useBodyScrollLock';
import Ribbon from './components/Ribbon';
import Header from './components/Header';
import Footer from './components/Footer';
import Loader from './components/Loader';
import PageCover from './components/PageCover';
import Toast from './components/Toast';
import OfferDialog from './components/OfferDialog';
import BagDrawer from './components/BagDrawer';
import HomePage from './pages/Home';
import CollectionPage from './pages/Collection';
import ProductPage from './pages/Product';
import PhilosophyPage from './pages/Philosophy';
import GiftingPage from './pages/Gifting';
import WorkWithMePage from './pages/WorkWithMe';
import NotFoundPage from './pages/NotFound';

export default function App() {
  const loading = useLoader(1800);
  const [route, setRoute] = useState(readPath);
  const [cover, setCover] = useState(null);
  const [bag, setBag] = useState(false);
  const [nav, setNav] = useState(false);
  const [mega, setMega] = useState(false);
  const [toast, setToast] = useState('');
  const pendingRef = useRef(null);
  const coverRef = useRef(null);

  useEffect(() => { coverRef.current = cover; }, [cover]);

  const cart = useCart();
  const checkout = useCheckout();
  const filters = useCollectionFilters();
  const { offer, closeOffer } = useWelcomeOffer(loading);
  const categories = useMemo(() => getCategories(), []);
  const featured = useMemo(() => getFeaturedProducts(), []);
  const page = useMemo(() => getPage(route), [route]);
  const navPath = page.type === 'product' ? '/collection' : route;

  usePageMeta(page);
  useBodyScrollLock(bag || (offer && !loading) || Boolean(cover));

  useEffect(() => {
    const onPop = () => {
      const to = readPath();
      if (to === route) return;
      setMega(false); setNav(false); setBag(false);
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
    if (pending.category) { filters.setCategory(pending.category); filters.setQuery(''); }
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
      if (!bag && !cover) window.scrollTo({ top: 0, behavior: 'smooth' });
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

  const goToCategory = (category) => {
    setMega(false);
    setNav(false);
    if (route === '/collection') {
      filters.setCategory(category);
      filters.setQuery('');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    pendingRef.current = { ...(pendingRef.current || {}), category };
    navigate('/collection');
  };

  useEffect(() => { if (!toast) return undefined; const t = setTimeout(() => setToast(''), 3000); return () => clearTimeout(t); }, [toast]);

  const openBag = () => { checkout.setStep(0); setBag(true); };

  const acceptOffer = () => {
    cart.acceptBenefit();
    closeOffer();
    setToast('Welcome benefit applied to your bag.');
  };

  const addToBag = (product, sizeIndex) => {
    cart.addToCart(product, sizeIndex);
    setToast('A little pleasure, added to your bag.');
  };

  const softCover = prefersReducedMotion();
  const coverLabel = cover ? getPage(cover.to).label : '';

  const renderPage = () => {
    if (page.type === 'product') return <ProductPage key={page.product.slug} product={page.product} onAdd={addToBag} />;
    if (page.type === 'not-found') return <NotFoundPage />;
    switch (route) {
      case '/': return <HomePage loading={loading} />;
      case '/collection': return <CollectionPage filters={filters} />;
      case '/philosophy': return <PhilosophyPage />;
      case '/gifting': return <GiftingPage onShopCategory={(category) => { filters.setCategory(category); filters.setQuery(''); }} />;
      case '/work-with-me': return <WorkWithMePage />;
      default: return <NotFoundPage />;
    }
  };

  return (
    <RouterContext.Provider value={{ path: navPath, navigate }}>
      <div className="merak">
        <AnimatePresence>
          {loading && <Loader />}
        </AnimatePresence>

        <Ribbon offers={offers} />

        <Header navPath={navPath} categories={categories} featured={featured} count={cart.count} nav={nav} setNav={setNav} mega={mega} setMega={setMega} onOpenBag={openBag} goToCategory={goToCategory} />

        <motion.main key={route} className="page" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5, ease: [.22, 1, .36, 1] }}>
          {renderPage()}
        </motion.main>

        <Footer />

        <AnimatePresence>
          {cover && <PageCover key="page-cover" label={coverLabel} phase={cover.phase} softCover={softCover} onAnimationComplete={onCoverDone} />}
        </AnimatePresence>

        <AnimatePresence>
          {toast && <Toast message={toast} />}
        </AnimatePresence>

        <AnimatePresence>
          {offer && !bag && !loading && !cover && <OfferDialog onClose={closeOffer} onAccept={acceptOffer} />}
        </AnimatePresence>

        <AnimatePresence>
          {bag && <BagDrawer onClose={() => setBag(false)} cart={cart} checkout={checkout} />}
        </AnimatePresence>
      </div>
    </RouterContext.Provider>
  );
}
