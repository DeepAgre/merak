import { ChevronDown } from 'lucide-react';
import { getFaqs } from '../data/faqs';

export default function Faq() {
  return (
    <section className="section faq">
      <div><p className="eyebrow">A few considered details</p><h2>Before your<br /> <em>first bite.</em></h2></div>
      <div>
        {getFaqs().map(([q, a]) => (
          <details key={q}><summary>{q}<ChevronDown size={17} /></summary><p>{a}</p></details>
        ))}
      </div>
    </section>
  );
}
