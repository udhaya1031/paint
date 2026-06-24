import { Star, Quote, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const REVIEWS = [
  {
    name: 'Asha Reddy',
    role: 'Repainted a 3BHK',
    text: "The color match was exact down to the swatch I sent in. Coverage was so good we used half the gallons we budgeted for.",
    color: 'bg-cherry',
  },
  {
    name: 'Daniel Okafor',
    role: 'Storefront refresh',
    text: 'Delivery in two days flat and the satin finish on the exterior coat has held up through a full monsoon already.',
    color: 'bg-teal',
  },
  {
    name: 'Meera Iyer',
    role: 'DIY accent wall',
    text: "First time painting myself, and the how-to guides plus the low-VOC formula made it painless. Smells barely there.",
    color: 'bg-marigold',
  },
]

export default function Reviews() {
  return (
    <section className="section-pad py-20 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <p className="text-sm font-semibold text-plum mb-2 uppercase tracking-wide">Customer stories</p>
        <h2 className="text-3xl sm:text-4xl font-bold">Loved by 40,000+ painters</h2>
      </div>

      <div className="grid md:grid-cols-3 gap-7">
        {REVIEWS.map((r) => (
          <div key={r.name} className="relative rounded-3xl border-2 border-charcoal bg-white p-7 shadow-chunky-sm">
            <Quote size={28} className="text-marigold mb-4" fill="currentColor" />
            <div className="flex gap-1 mb-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={15} className="text-marigold" fill="currentColor" />
              ))}
            </div>
            <p className="text-charcoal/80 leading-relaxed mb-6">{r.text}</p>
            <div className="flex items-center gap-3">
              <span className={`w-10 h-10 rounded-full ${r.color} border-2 border-charcoal grid place-items-center text-cream font-display font-bold`}>
                {r.name.charAt(0)}
              </span>
              <div>
                <p className="font-semibold leading-tight">{r.name}</p>
                <p className="text-xs text-charcoal/60">{r.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-10">
        <Link
          to="/reviews"
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-charcoal text-cream font-semibold border-2 border-charcoal shadow-chunky-sm hover:bg-cherry hover:border-cherry transition-all"
        >
          See all 40,000+ reviews <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  )
}
