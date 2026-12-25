import { ArrowUpRight, Mail, Linkedin, Github, FileText, Check } from 'lucide-react';

const services = [
  'Ecommerce storefronts',
  'Business and portfolio websites',
  'Payments, products and orders',
  'Design, build and launch',
];

const links = [
  { label: 'Email', value: 'deepagre1234@gmail.com', href: 'mailto:deepagre1234@gmail.com', icon: Mail },
  { label: 'LinkedIn', value: 'Connect with Deep Prakash Agre', href: 'https://www.linkedin.com/in/deep-agre-62328632a/', icon: Linkedin },
  { label: 'GitHub', value: 'github.com/DeepAgre', href: 'https://github.com/DeepAgre', icon: Github },
  { label: 'Resume', value: 'View my resume', href: '/Deep_Prakash_Agre_Resume.pdf', icon: FileText },
];

export default function BusinessContact() {
  return (
    <section id="work-with-me" className="business-contact" aria-labelledby="business-heading">
      <div className="business-inner">
        <div className="business-lead">
          <p className="eyebrow">Work with the maker</p>
          <h2 id="business-heading">Need a website like this?<br /><em>I can build yours.</em></h2>
          <p>I’m Deep Prakash Agre, the designer and developer behind merak. I build ecommerce stores and business websites that look premium, load fast and turn visitors into buyers.</p>
          <ul className="business-services">
            {services.map((service) => (
              <li key={service}><Check size={18} />{service}</li>
            ))}
          </ul>
          <a className="button dark" href="mailto:deepagre1234@gmail.com?subject=Website%20project%20enquiry">Start a project <ArrowUpRight size={17} /></a>
        </div>
        <div className="business-card">
          <p className="eyebrow">Let’s connect</p>
          <h3>Tell me what you sell.<br />I’ll bring the storefront.</h3>
          <div className="business-links">
            {links.map(({ label, value, href, icon: Icon }) => {
              const external = href.startsWith('https://');
              return (
                <a className="business-link" key={label} href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                  <span className="business-icon"><Icon size={19} /></span>
                  <span><small>{label}</small><strong>{value}</strong></span>
                  <ArrowUpRight size={17} />
                </a>
              );
            })}
          </div>
          <p className="business-meta">Based in India · Working with clients worldwide · Replies within 24 hours</p>
        </div>
      </div>
    </section>
  );
}
