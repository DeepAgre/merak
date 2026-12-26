import { useEffect, useState } from 'react';

export default function useWelcomeOffer(loading, onShow) {
  const [offer, setOffer] = useState(false);

  useEffect(() => {
    if (loading || offer) return undefined;
    const onScroll = () => {
      if (window.scrollY < 80) return;
      window.removeEventListener('scroll', onScroll);
      if (sessionStorage.getItem('merak-offer')) return;
      sessionStorage.setItem('merak-offer', 'seen');
      onShow(true);
      setOffer(true);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    const t = setTimeout(onScroll, 600);
    return () => { window.removeEventListener('scroll', onScroll); clearTimeout(t); };
  }, [loading, offer, onShow]);

  const closeOffer = () => {
    setOffer(false);
    sessionStorage.setItem('merak-offer', 'seen');
  };

  return { offer, closeOffer };
}
