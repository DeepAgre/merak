import { ArrowRight } from 'lucide-react';
import Wave from '../components/Wave';
import { Link } from '../lib/router';

export default function NotFound() {
  return (
    <>
      <div className="page-space" style={{ background: 'var(--porcelain)' }} />
      <Wave from="#fff6f8" to="#ffe1ea" />
      <section className="section not-found">
        <p className="eyebrow">Error 404</p>
        <h1>This page has <em>crumbled.</em></h1>
        <p>The address you followed does not exist. The collection is still warm.</p>
        <Link className="button dark" to="/collection">Explore the collection <ArrowRight size={16} /></Link>
      </section>
      <Wave from="#ffe1ea" to="#3a1d23" flip />
    </>
  );
}
