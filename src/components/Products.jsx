import { Star, Plus } from 'lucide-react'

const PRODUCTS = [
  {
    name: 'Marigold Dusk',
    type: 'Interior Matte · 1 Gal',
    price: 42,
    old: 54,
    rating: 4.9,
    swatch: 'bg-marigold',
    img: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=600&auto=format&fit=crop',
  },
  {
    name: 'Cherry Ember',
    type: 'Exterior Satin · 1 Gal',
    price: 48,
    old: null,
    rating: 4.8,
    swatch: 'bg-cherry',
    img: 'https://images.unsplash.com/photo-1505873242700-f289a29e1e0f?q=80&w=600&auto=format&fit=crop',
  },
  {
    name: 'Teal Harbor',
    type: 'Interior Eggshell · 1 Gal',
    price: 45,
    old: 52,
    rating: 5.0,
    swatch: 'bg-teal',
    img: 'https://images.unsplash.com/photo-1567016526105-22da7c13161a?q=80&w=600&auto=format&fit=crop',
  },
  {
    name: 'Plum Velvet',
    type: 'Wood & Metal Gloss · 1 Qt',
    price: 28,
    old: null,
    rating: 4.7,
    swatch: 'bg-plum',
    img: 'https://images.unsplash.com/photo-1581244277943-fe4a9c777189?q=80&w=600&auto=format&fit=crop',
  },
]

export default function Products() {
  return (
    <section id="products" className="section-pad py-20 max-w-7xl mx-auto">
      <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
        <div>
          <p className="text-sm font-semibold text-teal mb-2 uppercase tracking-wide">Fresh batch</p>
          <h2 className="text-3xl sm:text-4xl font-bold">Trending this week</h2>
        </div>
        <a href="#" className="font-semibold underline decoration-2 decoration-marigold underline-offset-4 hover:text-cherry">
          View all colors
        </a>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
        {PRODUCTS.map((p) => (
          <div key={p.name} className="group rounded-3xl border-2 border-charcoal bg-white overflow-hidden shadow-chunky-sm hover:shadow-chunky hover:-translate-y-1.5 transition-all">
            <div className="relative h-48 overflow-hidden border-b-2 border-charcoal">
              <img src={p.img} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              {p.old && (
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-cherry text-cream text-xs font-bold border-2 border-charcoal">
                  SALE
                </span>
              )}
              <button
                aria-label={`Add ${p.name} to cart`}
                className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-charcoal text-cream grid place-items-center hover:bg-cherry transition-colors"
              >
                <Plus size={18} />
              </button>
            </div>
            <div className="p-5">
              <div className="flex items-center gap-2 mb-2">
                <span className={`w-4 h-4 rounded-full ${p.swatch} border-2 border-charcoal`} />
                <p className="text-xs text-charcoal/60">{p.type}</p>
              </div>
              <h3 className="font-display font-bold text-lg">{p.name}</h3>
              <div className="flex items-center gap-1 mt-1 mb-3">
                <Star size={14} className="text-marigold" fill="currentColor" />
                <span className="text-sm font-medium">{p.rating}</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-bold font-display">${p.price}</span>
                {p.old && <span className="text-sm text-charcoal/40 line-through">${p.old}</span>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
