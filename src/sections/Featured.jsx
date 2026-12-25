import { ArrowRight } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { Link } from '../lib/router';
import { getFeaturedProducts } from '../data/products';

export default function Featured() {
  const featured = getFeaturedProducts();

  return (
    <section className="section home-featured" aria-labelledby="featured-heading">
      <div className="section-heading">
        <div><p className="eyebrow">A few favourites</p><h2 id="featured-heading">Made to be <em>remembered.</em></h2></div>
        <p>Small-batch cakes, delicate pastries and slow morning bakes.<br />Find your next little pleasure.</p>
      </div>
      <div className="products">{featured.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      <div className="home-featured-more"><Link className="button dark" to="/collection">View the full collection <ArrowRight size={16} /></Link></div>
    </section>
  );
}
