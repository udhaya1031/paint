import { PaintBucket, Instagram, Twitter, Facebook, Mail } from 'lucide-react'

const COLUMNS = [
  {
    title: 'Shop',
    links: ['Interior Paint', 'Exterior Paint', 'Wood & Metal', 'Tools & Brushes', 'Gift Cards'],
  },
  {
    title: 'Help',
    links: ['Color Matching', 'Shipping & Returns', 'Coverage Calculator', 'Track Order', 'Contact Us'],
  },
  {
    title: 'Company',
    links: ['Our Story', 'Sustainability', 'Careers', 'Press'],
  },
]

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream">
      <div className="section-pad py-16 max-w-7xl mx-auto grid lg:grid-cols-[1.3fr_2fr] gap-12">
        <div>
          <a href="#" className="flex items-center gap-2 mb-5">
            <span className="grid place-items-center w-9 h-9 rounded-full bg-cherry">
              <PaintBucket size={18} className="text-cream" />
            </span>
            <span className="font-display font-bold text-2xl">Huelo</span>
          </a>
          <p className="text-cream/60 max-w-xs leading-relaxed">
            Small-batch paint, color-matched and mixed to order. Free shade samples with every first purchase.
          </p>
          <div className="flex items-center gap-3 mt-6">
            {[Instagram, Twitter, Facebook, Mail].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="w-9 h-9 rounded-full border border-cream/30 grid place-items-center hover:bg-cherry hover:border-cherry transition-colors"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-8">
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="font-display font-semibold mb-4">{col.title}</p>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-cream/60 hover:text-marigold transition-colors text-sm">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-cream/15">
        <div className="section-pad py-6 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-cream/50">
          <p>© {new Date().getFullYear()} Huelo Paints. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-cream">Privacy</a>
            <a href="#" className="hover:text-cream">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
