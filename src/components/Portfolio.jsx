const links = [
  { label: 'GitHub', href: 'https://github.com/DeepAgre', detail: 'Explore my projects and source code' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/deep-agre-62328632a/', detail: 'Connect with me professionally' },
  { label: 'Resume', href: '/Deep_Prakash_Agre_Resume.pdf', detail: 'View my software development resume' },
  { label: 'Email', href: 'mailto:deepagre1234@gmail.com', detail: 'deepagre1234@gmail.com' },
  { label: 'Phone', href: 'tel:+919321434351', detail: '+91 93214 34351' },
  { label: 'This project', href: 'https://github.com/DeepAgre/bakers-treat-web', detail: 'See how this storefront was built' },
];

export default function Portfolio() {
  return <section id="portfolio" className="bg-[#121012] px-6 py-24 text-white sm:px-12">
    <div className="mx-auto max-w-7xl">
      <p className="text-[11px] font-bold uppercase tracking-[0.5em] text-[#E89EB8]">Behind the experience</p>
      <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:items-end">
        <h2 className="font-serif text-5xl leading-tight sm:text-7xl">Designed & developed by <span className="italic text-[#E89EB8]">Deep Prakash Agre.</span></h2>
        <p className="max-w-xl text-lg leading-relaxed text-white/60">I build thoughtful, interactive web experiences. Flourivelle brings together brand design, an expressive React interface, product browsing, and a demo shopping flow.</p>
      </div>
      <div className="mt-14 grid gap-4 sm:grid-cols-2">
        {links.map(link => <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="group rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition-colors hover:border-[#E89EB8]"><span className="font-serif text-3xl">{link.label} <span className="text-[#E89EB8]">↗</span></span><p className="mt-3 text-sm text-white/50">{link.detail}</p></a>)}
      </div>
    </div>
  </section>;
}
