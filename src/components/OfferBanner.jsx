import { ArrowRight } from 'lucide-react'

export default function OfferBanner() {
  return (
    <section className="section-pad py-6">
      <div className="relative max-w-7xl mx-auto rounded-[2.5rem] bg-charcoal text-cream overflow-hidden border-2 border-charcoal">
        <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-cherry/30 blur-2xl" />
        <div className="absolute -bottom-20 -left-10 w-72 h-72 rounded-full bg-teal/30 blur-2xl" />

        <div className="relative grid md:grid-cols-2 items-center gap-8 px-8 py-14 sm:px-14 sm:py-16">
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-marigold text-charcoal text-sm font-bold mb-5">
              Limited · This Weekend Only
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              Buy 2 gallons,<br /> get the 3rd free
            </h2>
            <p className="mt-4 text-cream/70 max-w-sm">
              Mix and match any interior or exterior shade. Offer applies automatically at checkout.
            </p>
            <a href="#products" className="mt-7 inline-flex items-center gap-2 px-7 py-4 rounded-full bg-cream text-charcoal font-semibold hover:bg-marigold transition-colors">
              Claim the Offer <ArrowRight size={18} />
            </a>
          </div>

          <div className="flex justify-center md:justify-end gap-4">
            {['bg-cherry', 'bg-marigold', 'bg-teal'].map((c, i) => (
              <div
                key={c}
                className={`w-16 sm:w-20 h-40 sm:h-52 rounded-t-full ${c} border-2 border-cream/30 ${i === 1 ? '-translate-y-5' : ''}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
