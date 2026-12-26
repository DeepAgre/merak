import { Plus } from 'lucide-react';
import { Link } from '../lib/router';
import { photo, photoSrcSet } from '../lib/media';
import { money } from '../lib/format';
import ImageReveal from '../motion/ImageReveal';

export default function ProductCard({ product, priority = false }) {
  return <Link className="product" to={`/collection/${product.slug}`}>
    <ImageReveal className="product-image"><img src={photo(product.image, 720)} srcSet={photoSrcSet(product.image)} sizes="(max-width: 650px) 44vw, (max-width: 1000px) 45vw, 23vw" alt={product.name} width="720" height="900" loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} decoding="async" /><span className="tag">{product.tag}</span><span className="product-add"><Plus size={20} /></span></ImageReveal>
    <div className="product-meta"><span>{product.category}</span><span>{money(product.price)}</span></div><h3>{product.name}</h3><p>{product.note}</p>
  </Link>;
}
