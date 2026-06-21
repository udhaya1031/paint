import { ArrowRight, Star } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative section-pad pt-14 pb-24 md:pt-20 md:pb-32 overflow-hidden">
      {/* floating paint blobs */}
      <div className="absolute -top-10 -left-10 w-40 h-40 rounded-full bg-marigold/40 blur-2xl animate-float" />
      <div className="absolute top-1/3 right-0 w-56 h-56 rounded-full bg-teal/30 blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />

      <div className="relative grid lg:grid-cols-2 gap-14 items-center max-w-7xl mx-auto">
        {/* Left copy */}
        <div>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-marigold/30 border-2 border-charcoal text-sm font-semibold mb-6">
            <Star size={14} fill="currentColor" /> Mixed fresh, every order
          </span>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[0.95] tracking-tight">
            Color that's
            <span className="block relative w-fit">
              poured right
              <svg className="absolute -bottom-2 left-0 w-full" height="14" viewBox="0 0 300 14" preserveAspectRatio="none">
                <path d="M0 8 Q75 0 150 8 T300 8" stroke="#E5484D" strokeWidth="6" fill="none" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p className="mt-7 text-lg text-charcoal/70 max-w-md leading-relaxed">
            Huelo blends small-batch interior and exterior paint to your exact shade,
            tested for true coverage and shipped in three days flat.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a href="#products" className="group inline-flex items-center gap-2 px-7 py-4 rounded-full bg-cherry text-cream font-semibold shadow-chunky hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
              Browse Colors
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#categories" className="px-7 py-4 rounded-full border-2 border-charcoal font-semibold hover:bg-charcoal hover:text-cream transition-colors">
              Find My Shade
            </a>
          </div>

          <div className="mt-12 flex items-center gap-8">
            <div>
              <p className="text-3xl font-display font-bold">120+</p>
              <p className="text-sm text-charcoal/60">Curated shades</p>
            </div>
            <div className="w-px h-10 bg-charcoal/20" />
            <div>
              <p className="text-3xl font-display font-bold">40k</p>
              <p className="text-sm text-charcoal/60">Walls transformed</p>
            </div>
            <div className="w-px h-10 bg-charcoal/20" />
            <div>
              <p className="text-3xl font-display font-bold">4.9★</p>
              <p className="text-sm text-charcoal/60">Avg. rating</p>
            </div>
          </div>
        </div>

        {/* Right visual: paint can stack signature */}
        <div className="relative h-[420px] sm:h-[500px] flex items-center justify-center">
          <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-plum/15" />
          <img
            src="https://images.unsplash.com/photo-1562259949-e8e7689d7828?q=80&w=900&auto=format&fit=crop"
            alt="Paint cans with vivid color swatches arranged on a table"
            className="relative w-[280px] sm:w-[380px] rounded-[2rem] object-cover h-[360px] sm:h-[460px] border-4 border-charcoal shadow-chunky rotate-2"
          />
          <div className="absolute top-4 -left-2 sm:left-2 bg-marigold border-2 border-charcoal rounded-2xl px-4 py-3 shadow-chunky-sm -rotate-6 animate-drip">
            <p className="text-xs font-semibold">Best Seller</p>
            <p className="font-display font-bold text-sm">Marigold Dusk</p>
          </div>
          <div className="absolute bottom-6 -right-2 sm:right-0 bg-cream border-2 border-charcoal rounded-2xl px-4 py-3 shadow-chunky-sm rotate-3">
            <p className="text-xs text-charcoal/60">Coverage</p>
            <p className="font-display font-bold text-sm">400 sq.ft / gal</p>
          </div>
        </div>
      </div>
    </section>
  )
}
