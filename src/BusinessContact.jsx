import { ArrowUpRight, Mail, Linkedin } from 'lucide-react';

export default function BusinessContact() {
  return (
    <section id="work-with-me" className="section business-contact" aria-labelledby="business-heading">
      <div>
        <p className="eyebrow">Your business, beautifully online</p>
        <h2 id="business-heading">Imagine this level of care.<br /><em>Built for your brand.</em></h2>
      </div>
      <div className="business-copy">
        <p>I’m Deep Prakash Agre, the designer and developer behind merak. I also build real ecommerce websites for businesses, shaped around your products, customers, and day-to-day operations.</p>
        <p>From a distinctive storefront to payment integration, product management, and order workflows, we can plan a solution that fits your business. Tell me what you sell and what you want to build.</p>
        <div className="business-actions">
          <a className="button dark" href="mailto:deepagre1234@gmail.com?subject=Ecommerce%20website%20enquiry"><Mail size={16} /> Discuss your website <ArrowUpRight size={16} /></a>
          <a className="business-link" href="https://www.linkedin.com/in/deep-agre-62328632a/" target="_blank" rel="noopener noreferrer"><Linkedin size={16} /> Connect on LinkedIn</a>
        </div>
        <a className="business-email" href="mailto:deepagre1234@gmail.com">deepagre1234@gmail.com</a>
      </div>
    </section>
  );
}
