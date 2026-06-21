const BRANDS = ['Tonewell', 'Pigmenta', 'Coverall', 'Brushcraft', 'Hueform', 'Glazeline']

export default function Brands() {
  return (
    <section className="section-pad py-16 max-w-7xl mx-auto">
      <p className="text-center text-sm font-semibold text-charcoal/50 uppercase tracking-wide mb-8">
        Trusted ingredients from
      </p>
      <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
        {BRANDS.map((b) => (
          <span key={b} className="font-display font-semibold text-xl sm:text-2xl text-charcoal/30 hover:text-charcoal transition-colors">
            {b}
          </span>
        ))}
      </div>
    </section>
  )
}
