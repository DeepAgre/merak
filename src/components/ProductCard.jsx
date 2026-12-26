import { Plus } from 'lucide-react';
import { Link } from '../lib/router';
import { photo } from '../lib/media';
import { money } from '../lib/format';
import ImageReveal from '../motion/ImageReveal';

export default function ProductCard({ product }) {
  return <Link className="product" to={`/collection/${product.slug}`}>
    <ImageReveal className="product-image"><img src={photo(product.image)} alt={product.name} loading="lazy" /><span className="tag">{product.tag}</span><span className="product-add"><Plus size={20} /></span></ImageReveal>
    <div className="product-meta"><span>{product.category}</span><span>{money(product.price)}</span></div><h3>{product.name}</h3><p>{product.note}</p>
  </Link>;
}
