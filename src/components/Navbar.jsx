import { useEffect, useState } from 'react';

const links = [
  { label: 'Concept', id: 'about' },
  { label: 'Cake studio', id: 'custom' },
  { label: 'Shop demo', id: 'menu' },
  { label: 'Creator', id: 'portfolio' },
];

export default function Navbar({ cartCount, onOpenCart }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return <header className={`fixed inset-x-0 top-0 z-[200] border-b border-white/10 transition-colors ${scrolled ? 'bg-[#111]/95 backdrop-blur-xl' : 'bg-[#111]/75 backdrop-blur-md'}`}>
    <div className="bg-[#E89EB8] px-4 py-2 text-center text-[10px] font-bold uppercase tracking-[0.25em] text-black">Fictional bakery • Portfolio ecommerce concept • No orders accepted</div>
    <nav className="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-6 py-4 sm:px-12">
      <button onClick={() => go('hero')} className="font-serif text-xl text-white sm:text-2xl" aria-label="Flourivelle home">Flourivelle <span className="italic text-[#E89EB8]">Bakehouse</span></button>
      <div className="hidden items-center gap-7 lg:flex">{links.map(link => <button key={link.id} onClick={() => go(link.id)} className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/70 hover:text-[#E89EB8]">{link.label}</button>)}</div>
      <div className="flex items-center gap-3">
        <button onClick={onOpenCart} className="rounded-full bg-white px-5 py-3 text-[10px] font-bold uppercase tracking-[0.2em] text-black">Bag ({cartCount})</button>
        <button onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open} className="rounded-full border border-white/30 px-4 py-3 text-xs text-white lg:hidden">Menu</button>
      </div>
    </nav>
    {open && <div className="border-t border-white/10 bg-[#111] px-6 py-6 lg:hidden">{links.map(link => <button key={link.id} onClick={() => go(link.id)} className="block w-full py-3 text-left font-serif text-2xl text-white">{link.label}</button>)}</div>}
  </header>;
}
