export default function Footer() {
  return <footer id="contact" className="bg-[#080808] px-6 pb-10 pt-24 text-white sm:px-12">
    <div className="mx-auto max-w-7xl">
      <div className="flex flex-col justify-between gap-10 border-b border-white/10 pb-16 md:flex-row">
        <div><p className="font-serif text-5xl sm:text-7xl">Flourivelle <span className="italic text-[#E89EB8]">Bakehouse.</span></p><p className="mt-5 max-w-md text-white/50">A fictional bakery storefront and ecommerce portfolio project by Deep Prakash Agre.</p></div>
        <div className="flex flex-col gap-4 text-sm"><a href="#about" className="hover:text-[#E89EB8]">The concept</a><a href="#menu" className="hover:text-[#E89EB8]">Explore the collection</a><a href="#portfolio" className="hover:text-[#E89EB8]">About the creator</a><a href="https://github.com/DeepAgre" target="_blank" rel="noopener noreferrer" className="hover:text-[#E89EB8]">GitHub ↗</a></div>
      </div>
      <div className="flex flex-col justify-between gap-3 pt-8 text-xs text-white/40 sm:flex-row"><p>© {new Date().getFullYear()} Flourivelle concept. Designed and developed by Deep Prakash Agre.</p><p>Demo only. No purchases or deliveries.</p></div>
    </div>
  </footer>;
}
