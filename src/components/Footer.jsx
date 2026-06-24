import { Link } from 'react-router-dom'
import { PaintBucket, Instagram, Twitter, Facebook, Mail } from 'lucide-react'

const COLUMNS = [
  {
    title: 'Shop',
    links: [
      { label: 'Interior Paint',  href: '/collections/interior-paints' },
      { label: 'Exterior Paint',  href: '/collections/exterior-paints' },
      { label: 'Wood & Metal',    href: '/collections/paints'          },
      { label: 'Tools & Brushes', href: '#'                            },
      { label: 'Gift Cards',      href: '#'                            },
    ],
  },
  {
    title: 'Help',
    links: [
      { label: 'FAQ',                href: '/faq'     },
      { label: 'Colour Matching',    href: '/contact' },
      { label: 'Shipping & Returns', href: '/contact' },
      { label: 'Coverage Calculator',href: '#'        },
      { label: 'Contact Us',         href: '/contact' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Our Story',      href: '#' },
      { label: 'Sustainability', href: '#' },
      { label: 'Reviews',        href: '/reviews' },
      { label: 'Careers',        href: '#' },
      { label: 'Press',          href: '#' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream">
      <div className="section-pad py-16 max-w-7xl mx-auto grid lg:grid-cols-[1.3fr_2fr] gap-12">
        <div>
          <Link to="/" className="flex items-center gap-2 mb-5">
            <span className="grid place-items-center w-9 h-9 rounded-full bg-cherry">
              <PaintBucket size={18} className="text-cream" />
            </span>
            <span className="font-display font-bold text-2xl">Huelo</span>
          </Link>
          <p className="text-cream/60 max-w-xs leading-relaxed">
            Small-batch paint, color-matched and mixed to order. Free shade samples with every first purchase.
          </p>
          <div className="flex items-center gap-3 mt-6">
            {[Instagram, Twitter, Facebook, Mail].map((Icon, i) => (
              <a
                key={i}
                href={i === 3 ? '/contact' : '#'}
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
                  <li key={link.label}>
                    <Link to={link.href} className="text-cream/60 hover:text-marigold transition-colors text-sm">
                      {link.label}
                    </Link>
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
            <Link to="/contact" className="hover:text-cream">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
