import { useState } from 'react';
import { ArrowRight, ShoppingBag, Truck } from 'lucide-react';
import Wave from '../components/Wave';
import { Link } from '../lib/router';
import { photo, photoSrcSet } from '../lib/media';
import { money } from '../lib/format';

export default function Product({ product, onAdd }) {
  const [size, setSize] = useState(0);

  return (
    <>
      <div className="page-space" style={{ background: 'var(--blush)' }} />
      <section className="section product-page" id="product">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/collection">The collection</Link>
          <span aria-hidden="true">/</span>
          <span>{product.category}</span>
        </nav>
        <div className="product-detail">
          <img src={photo(product.image, 960)} srcSet={photoSrcSet(product.image)} sizes="(max-width: 650px) 90vw, 50vw" alt={product.name} width="960" height="1200" fetchPriority="high" />
          <div className="detail-copy">
            <p className="eyebrow">{product.category}</p>
            <h1>{product.name}</h1>
            <p>{product.description}</p>
            <p className="allergens">Contains: {product.allergens}</p>
            <span className="sizes-label">Choose your selection</span>
            <div className="sizes">{product.sizes.map((s, i) => <button className={size === i ? 'active' : ''} onClick={() => setSize(i)} key={s}>{s}</button>)}</div>
            <div className="detail-price">{money(product.price * (size + 1))}</div>
            <button className="button dark" onClick={() => onAdd(product, size)}>Add to bag <ShoppingBag size={17} /></button>
            <p className="detail-note"><Truck size={15} /> Complimentary delivery above ₹2,500</p>
          </div>
        </div>
        <div className="product-page-more">
          <Link className="button dark" to="/collection">Back to the collection <ArrowRight size={16} /></Link>
        </div>
      </section>
      <Wave from="#ffe1ea" to="#3a1d23" flip />
    </>
  );
}
