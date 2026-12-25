import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { Link } from '../lib/router';
import { photo } from '../lib/media';
import { money } from '../lib/format';

const MotionLink = motion.create(Link);

export default function ProductCard({ product }) {
  return (
    <MotionLink className="product" to={`/collection/${product.slug}`} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .6 }}>
      <div className="product-image"><img src={photo(product.image)} alt={product.name} loading="lazy" /><span className="tag">{product.tag}</span><span className="product-add"><Plus size={20} /></span></div>
      <div className="product-meta"><span>{product.category}</span><span>{money(product.price)}</span></div>
      <h3>{product.name}</h3>
      <p>{product.note}</p>
    </MotionLink>
  );
}
