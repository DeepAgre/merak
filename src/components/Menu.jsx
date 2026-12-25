import { useMemo, useState } from 'react';
import cake from '../assets/cake-gallery.jpeg';
import chocolate from '../assets/chococake.jpeg';
import fruit from '../assets/fruit.jpeg';

const products = [
  { id: 'cocoa-cloud', name: 'Cocoa Cloud Cake', category: 'Cakes', description: 'Dark chocolate layers with a soft cocoa finish.', img: chocolate, variants: [{ size: 'Slice', price: 320 }, { size: 'Whole cake', price: 1800 }] },
  { id: 'berry-velvet', name: 'Berry Velvet', category: 'Cakes', description: 'A celebration cake with berry tones and cream.', img: cake, variants: [{ size: 'Slice', price: 340 }, { size: 'Whole cake', price: 1950 }] },
  { id: 'layered-gateau', name: 'Layered Gateau', category: 'Cakes', description: 'A rich, elegant cake for the table.', img: cake, variants: [{ size: 'Slice', price: 300 }, { size: 'Whole cake', price: 1750 }] },
  { id: 'fruit-garden', name: 'Fruit Garden Tart', category: 'Tarts', description: 'Seasonal fruit inspiration in a crisp pastry shell.', img: fruit, variants: [{ size: 'Individual', price: 290 }, { size: 'Sharing', price: 1150 }] },
];

export default function Menu({ onProductSelect }) {
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('featured');
  const shown = useMemo(() => {
    const result = products.filter(product => category === 'All' || product.category === category);
    if (sort === 'low') result.sort((a, b) => a.variants[0].price - b.variants[0].price);
    if (sort === 'high') result.sort((a, b) => b.variants[0].price - a.variants[0].price);
    return result;
  }, [category, sort]);

  return <section id="menu" className="bg-[#0a0a0a] px-6 py-28 text-white sm:px-12">
    <div className="mx-auto max-w-7xl">
      <p className="text-[11px] font-bold uppercase tracking-[0.5em] text-[#E89EB8]">Sample collection</p>
      <div className="mt-5 flex flex-col justify-between gap-8 border-b border-white/10 pb-10 md:flex-row md:items-end"><div><h2 className="font-serif text-6xl sm:text-8xl">Explore <span className="italic text-[#E89EB8]">Flourivelle.</span></h2><p className="mt-5 text-white/50">Imagined products and prices for an interactive storefront demo.</p></div><select aria-label="Sort products" value={sort} onChange={event => setSort(event.target.value)} className="rounded-xl border border-white/20 bg-[#171717] px-5 py-3 text-sm"><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></div>
      <div className="my-9 flex gap-3">{['All', 'Cakes', 'Tarts'].map(item => <button key={item} onClick={() => setCategory(item)} className={`rounded-full border px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] ${item === category ? 'border-[#E89EB8] bg-[#E89EB8] text-black' : 'border-white/20 text-white/70'}`}>{item}</button>)}</div>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{shown.map(product => <button key={product.id} onClick={() => onProductSelect(product)} className="group text-left"><div className="aspect-[4/5] overflow-hidden rounded-[2rem] bg-[#171717]"><img src={product.img} alt={product.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" /></div><p className="mt-5 text-[10px] font-bold uppercase tracking-[0.3em] text-[#E89EB8]">{product.category}</p><h3 className="mt-2 font-serif text-2xl">{product.name}</h3><p className="mt-2 text-sm text-white/50">{product.description}</p><p className="mt-4 text-sm font-bold text-[#E89EB8]">From ₹{product.variants[0].price} <span className="float-right text-white/60">View options ↗</span></p></button>)}</div>
    </div>
  </section>;
}
