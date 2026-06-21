const CATEGORIES = [
  { name: 'Interior Walls', color: 'bg-cherry', count: '34 shades' },
  { name: 'Exterior Coats', color: 'bg-teal', count: '21 shades' },
  { name: 'Wood & Metal', color: 'bg-marigold', count: '18 shades' },
  { name: 'Waterproofing', color: 'bg-plum', count: '12 finishes' },
  { name: 'Primers', color: 'bg-sage', count: '9 types' },
  { name: 'Brushes & Tools', color: 'bg-charcoal', count: '40 items' },
]

export default function Categories() {
  return (
    <section id="categories" className="section-pad py-20 max-w-7xl mx-auto">
      <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
        <div>
          <p className="text-sm font-semibold text-cherry mb-2 uppercase tracking-wide">Shop by category</p>
          <h2 className="text-3xl sm:text-4xl font-bold">Pick your project</h2>
        </div>
        <p className="text-charcoal/60 max-w-xs">Every can is shade-matched in-house before it ships, so what you see is exactly what dries.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
        {CATEGORIES.map((cat) => (
          <a
            href="#products"
            key={cat.name}
            className="group relative rounded-2xl border-2 border-charcoal bg-white p-5 flex flex-col justify-between h-40 overflow-hidden hover:-translate-y-1.5 transition-transform shadow-chunky-sm"
          >
            <span className={`absolute -bottom-6 -right-6 w-20 h-20 rounded-full ${cat.color} opacity-90 group-hover:scale-125 transition-transform`} />
            <span className={`w-8 h-8 rounded-full ${cat.color} border-2 border-charcoal relative z-10`} />
            <div className="relative z-10">
              <p className="font-display font-semibold leading-tight">{cat.name}</p>
              <p className="text-xs text-charcoal/60 mt-1">{cat.count}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
