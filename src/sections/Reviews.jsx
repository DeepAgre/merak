import { Star } from 'lucide-react';
import { reviewRows, reviewTones } from '../data/reviews';

export default function Reviews() {
  return (
    <section className="reviews" id="reviews" aria-label="Customer reviews">
      <div className="reviews-head">
        <p className="eyebrow">Kind words</p>
        <h2>Our customers <em>love us.</em></h2>
        <p className="reviews-rating"><span className="review-stars" aria-hidden="true">{Array.from({ length: 5 }, (_, i) => <Star key={i} size={13} fill="currentColor" strokeWidth={0} />)}</span><strong>5.0 star</strong><span>Based on all customer reviews</span></p>
      </div>
      <div className="reviews-rows">
        {reviewRows.map((row, r) => (
          <div className={`reviews-track${r ? ' is-lower' : ''}`} key={r}>
            <div className="reviews-marquee">
              {[...row, ...row].map(([name, text], i) => (
                <article className="review-card" key={`${name}-${i}`} aria-hidden={i >= row.length || undefined}>
                  <span className={`review-avatar ${reviewTones[(i % row.length) % reviewTones.length]}`} aria-hidden="true">{name[0]}</span>
                  <div className="review-body">
                    <p className="review-meta"><strong>{name}</strong><span className="review-stars" role="img" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, k) => <Star key={k} size={12} fill="currentColor" strokeWidth={0} aria-hidden="true" />)}</span></p>
                    <p className="review-text">{text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="reviews-note">Sample reviews for this fictional storefront</p>
    </section>
  );
}
