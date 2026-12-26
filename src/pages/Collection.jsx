import { Search } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import Wave from '../components/Wave';
import { getCategories, getProducts } from '../data/products';

export default function Collection({ filters }) {
  const { category, setCategory, query, setQuery, sort, setSort } = filters;
  const products = getProducts();
  const categories = getCategories();
  const filtered = products
    .filter((p) => (category === 'All creations' || p.category === category) && `${p.name} ${p.note}`.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => (sort === 'low' ? a.price - b.price : sort === 'high' ? b.price - a.price : (a.sort_order ?? a.id) - (b.sort_order ?? b.id)));

  return (
    <>
      <div className="page-space" style={{ background: 'var(--blush)' }} />
      <section className="collection section" id="collection">
        <div className="section-heading">
          <div><p className="eyebrow">Crafted to be savoured</p><h1>The <em>collection.</em></h1></div>
          <p>From a morning ritual to a magnificent celebration.<br />Find your next little pleasure.</p>
        </div>
        <div className="catalog-tools">
          <div className="filters">{['All creations', ...categories].map((c) => <button className={category === c ? 'active' : ''} key={c} onClick={() => setCategory(c)}>{c}</button>)}</div>
          <div className="search-sort">
            <label className="search"><Search size={16} /><input aria-label="Search the collection" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Find your favourite" /></label>
            <select aria-label="Sort collection" value={sort} onChange={(e) => setSort(e.target.value)}><option value="curated">Our selection</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select>
          </div>
        </div>
        <div className="products">{filtered.map((p, index) => <ProductCard key={p.id} product={p} priority={index === 0} />)}</div>
        {!filtered.length && <div className="empty"><Search /><h3>No creations found.</h3><button onClick={() => { setQuery(''); setCategory('All creations'); }}>Explore the full collection</button></div>}
      </section>
      <Wave from="#ffe1ea" to="#3a1d23" flip />
    </>
  );
}
