import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { mountMotion, scrollToTop } from './motion/runtime';
import { ScrollTrigger } from './motion/gsap';
import { RouterContext, readPath } from './lib/router-context';

import { getOffers } from './data/offers';
import { getCategories, getFeaturedProducts } from './data/products';
import { getPage } from './data/pages';
import { loadContent } from './lib/contentApi';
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
import HomePage from './pages/Home';
import CollectionPage from './pages/Collection';
import ProductPage from './pages/Product';
import PhilosophyPage from './pages/Philosophy';
import GiftingPage from './pages/Gifting';
import WorkWithMePage from './pages/WorkWithMe';
import NotFoundPage from './pages/NotFound';

const DialogLayer = lazy(() => import('./components/DialogLayer'));

export default function App() {
  const { loading, ready, complete } = useLoader();
  const [route, setRoute] = useState(readPath);
  const [cover, setCover] = useState(null);
  const [bag, setBag] = useState(false);
  const [nav, setNav] = useState(false);
  const [mega, setMega] = useState(false);
  const [toast, setToast] = useState('');
  const [dialogLayerLoaded, setDialogLayerLoaded] = useState(false);
  const [, refreshContent] = useState(0);
  const pendingRef = useRef(null);
  const coverRef = useRef(null);
  const transitionFrame = useRef(null);
  const queuedPop = useRef(null);
  useEffect(() => mountMotion(), []);
  useEffect(() => {
    const controller = new AbortController();
    loadContent(controller.signal).then(loaded => { if (loaded && !controller.signal.aborted) refreshContent(version => version + 1); });
    return () => controller.abort();
  }, []);
  useEffect(() => () => cancelAnimationFrame(transitionFrame.current), []);

  useEffect(() => { coverRef.current = cover; }, [cover]);

  const cart = useCart();
  const checkout = useCheckout();
  const filters = useCollectionFilters();
  const { offer, closeOffer } = useWelcomeOffer(loading, setDialogLayerLoaded);
  const showOffer = Boolean(offer && !bag && !loading && !cover);
  const categories = getCategories();
  const featured = getFeaturedProducts();
  const page = getPage(route);
  const navPath = page.type === 'product' ? '/collection' : route;

  usePageMeta(page);
  useBodyScrollLock(loading || Boolean(cover) || nav || bag || showOffer);

  useEffect(() => {
    const onPop = () => {
      const to = readPath();
      setMega(false); setNav(false); setBag(false);
      if (coverRef.current) { queuedPop.current = to; return; }
      if (to === route) return;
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
  };

  const navigate = (to) => {
    const target = to === '/' ? '/' : `/${String(to).replace(/^\/+|\/+$/g, '')}`;
    setMega(false);
    setNav(false);
    if (target === route) {
      if (!bag && !cover) scrollToTop(false);
      return;
    }
    if (cover) return;
    setCover({ to: target, phase: 'in', push: true });
  };

  const onCoverDone = () => {
    if (!cover) return;
    if (cover.phase === 'in') {
      const to = queuedPop.current || cover.to;
      const push = queuedPop.current ? false : cover.push;
      queuedPop.current = null;
      flushSync(() => commitRoute(to, push));
      transitionFrame.current = requestAnimationFrame(() => {
        scrollToTop();
        ScrollTrigger.refresh();
        document.querySelector('main')?.focus({ preventScroll: true });
        setCover(current => current ? { ...current, phase: 'out' } : null);
      });
    } else if (queuedPop.current) {
      const to = queuedPop.current;
      queuedPop.current = null;
      setCover({ to, push: false, phase: 'in' });
    } else setCover(null);
  };
  const goToCategory = (category) => {
    setMega(false);
    setNav(false);
    if (route === '/collection') {
      filters.setCategory(category);
      filters.setQuery('');
      scrollToTop(false);
      return;
    }
    pendingRef.current = { ...(pendingRef.current || {}), category };
    navigate('/collection');
  };

  useEffect(() => { if (!toast) return undefined; const t = setTimeout(() => setToast(''), 3000); return () => clearTimeout(t); }, [toast]);

  const openBag = () => { checkout.setStep(0); setDialogLayerLoaded(true); setBag(true); };

  const acceptOffer = () => {
    cart.acceptBenefit();
    closeOffer();
    setToast('Welcome benefit applied to your bag.');
  };

  const addToBag = (product, sizeIndex) => {
    cart.addToCart(product, sizeIndex);
    setToast('A little pleasure, added to your bag.');
  };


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
        {loading && <Loader ready={ready} onComplete={complete} />}

        <Ribbon offers={getOffers()} />

        <Header navPath={navPath} categories={categories} featured={featured} count={cart.count} nav={nav} setNav={setNav} mega={mega} setMega={setMega} onOpenBag={openBag} goToCategory={goToCategory} />

        <main key={route} className="page" tabIndex={-1}>
          {renderPage()}
        </main>

        <Footer />

          {cover && <PageCover key="page-cover" label={coverLabel} phase={cover.phase} onAnimationComplete={onCoverDone} />}

        {toast && <Toast message={toast} />}

        {dialogLayerLoaded && <Suspense fallback={null}><DialogLayer showOffer={showOffer} bag={bag} closeOffer={closeOffer} acceptOffer={acceptOffer} closeBag={() => setBag(false)} cart={cart} checkout={checkout} /></Suspense>}
      </div>
    </RouterContext.Provider>
  );
}
