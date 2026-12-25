import { ArrowUpRight, FileText, Github, Linkedin, Mail } from 'lucide-react';
import Logo from './Logo';
import { Link } from '../lib/router';
import { useRouter } from '../lib/router-context';

export default function Footer() {
  const { navigate } = useRouter();
  const logoClick = (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigate('/');
  };

  return (
    <footer>
      <div className="footer-top">
        <div><Logo href="/" label="merak home" onClick={logoClick} /><p>For moments worth savouring.</p></div>
        <div>
          <p className="eyebrow">Explore</p>
          <Link to="/collection">The collection</Link>
          <Link to="/gifting">Gifting</Link>
          <Link to="/philosophy">Our philosophy</Link>
          <Link to="/work-with-me">Work with me</Link>
        </div>
        <div>
          <p className="eyebrow">The creator</p>
          <Link to="/work-with-me">Need an ecommerce website?</Link>
          <p>Designed &amp; developed by Deep Prakash Agre</p>
          <div className="socials">
            <a href="https://github.com/DeepAgre" aria-label="GitHub" target="_blank" rel="noopener noreferrer"><Github /></a>
            <a href="https://www.linkedin.com/in/deep-agre-62328632a/" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"><Linkedin /></a>
            <a href="/Deep_Prakash_Agre_Resume.pdf" aria-label="View resume"><FileText /></a>
            <a href="mailto:deepagre1234@gmail.com" aria-label="Email Deep"><Mail /></a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} merak concept</span>
        <span>Fictional portfolio store · No real orders or payments</span>
        <a href="/Deep_Prakash_Agre_Resume.pdf">View resume <ArrowUpRight size={12} /></a>
      </div>
    </footer>
  );
}
