import { motion } from 'framer-motion';
import cake from '../assets/chococake.jpeg';

export default function AboutProject() {
  return (
    <section id="about" className="relative bg-[#0a0a0a] px-6 py-28 text-white sm:px-12">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-24">
        <motion.div initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative">
          <img src={cake} alt="Chocolate cake in the Flourivelle concept collection" className="aspect-[4/5] w-full rounded-[2.5rem] object-cover" />
          <div className="absolute -bottom-5 right-4 rounded-2xl border border-white/10 bg-[#171717] px-6 py-5 font-serif text-xl italic shadow-xl sm:right-[-2rem]">A storefront made to explore.</div>
        </motion.div>
        <div>
          <p className="mb-6 text-[11px] font-bold uppercase tracking-[0.5em] text-[#E89EB8]">The concept</p>
          <h2 className="font-serif text-6xl leading-[0.95] tracking-tight sm:text-7xl">A bakery world, <span className="italic text-[#E89EB8]">designed in detail.</span></h2>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/60">Flourivelle is a fictional bakery identity created to showcase a complete ecommerce experience. Explore the product collection, sort the menu, customize a cake concept, and try the shopping bag.</p>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/60">This is a portfolio demonstration by Deep Prakash Agre. Products and prices are samples; no orders are accepted.</p>
          <div className="mt-10 grid gap-5 border-t border-white/10 pt-8 sm:grid-cols-3">
            {['Visual identity', 'Product discovery', 'Cart interaction'].map((feature, index) => <div key={feature}><span className="font-serif text-3xl text-[#E89EB8]">0{index + 1}</span><p className="mt-2 text-xs font-bold uppercase tracking-[0.2em] text-white/60">{feature}</p></div>)}
          </div>
          <a href="https://github.com/DeepAgre/bakers-treat-web" target="_blank" rel="noopener noreferrer" className="mt-10 inline-flex rounded-full border border-[#E89EB8] px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] text-[#E89EB8] transition-colors hover:bg-[#E89EB8] hover:text-black">View the code ↗</a>
        </div>
      </div>
    </section>
  );
}
