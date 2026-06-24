import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Heart, ShoppingCart, Menu, X, PaintBucket } from 'lucide-react'

const LINKS = [
  { label: 'Collections', href: '/collections/paints'          },
  { label: 'Interior',    href: '/collections/interior-paints' },
  { label: 'Exterior',    href: '/collections/exterior-paints' },
  { label: 'Wood & Metal',href: '#'                            },
  { label: 'Reviews',     href: '/reviews'                     },
  { label: 'FAQ',         href: '/faq'                         },
  { label: 'Contact',     href: '/contact'                     },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-cream/90 backdrop-blur border-b-2 border-charcoal">
      <div className="section-pad flex items-center justify-between h-20">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <span className="grid place-items-center w-10 h-10 rounded-full bg-cherry border-2 border-charcoal shadow-chunky-sm">
            <PaintBucket size={20} className="text-cream" strokeWidth={2.5} />
          </span>
          <span className="font-display font-700 text-2xl tracking-tight">Huelo</span>
        </Link>

        {/* Desktop links */}
        <nav className="hidden lg:flex items-center gap-9">
          {LINKS.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className="font-medium text-charcoal/80 hover:text-cherry transition-colors relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cherry group-hover:w-full transition-all" />
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-3">
          <button aria-label="Search" className="w-10 h-10 grid place-items-center rounded-full hover:bg-charcoal/5 transition-colors">
            <Search size={20} />
          </button>
          <button aria-label="Wishlist" className="w-10 h-10 grid place-items-center rounded-full hover:bg-charcoal/5 transition-colors">
            <Heart size={20} />
          </button>
          <button aria-label="Cart" className="relative w-10 h-10 grid place-items-center rounded-full hover:bg-charcoal/5 transition-colors">
            <ShoppingCart size={20} />
            <span className="absolute -top-1 -right-1 w-5 h-5 text-[11px] grid place-items-center rounded-full bg-teal text-cream border-2 border-cream font-semibold">3</span>
          </button>
          <Link to="/collections/paints" className="ml-2 px-5 py-2.5 rounded-full bg-charcoal text-cream font-semibold text-sm hover:bg-cherry transition-colors shadow-chunky-sm">
            Shop Now
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          aria-label="Toggle menu"
          className="md:hidden w-10 h-10 grid place-items-center"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t-2 border-charcoal bg-cream section-pad py-6 flex flex-col gap-5">
          {LINKS.map((link) => (
            <Link key={link.label} to={link.href} className="font-medium text-lg" onClick={() => setOpen(false)}>
              {link.label}
            </Link>
          ))}
          <div className="flex items-center gap-4 pt-2">
            <Search size={20} />
            <Heart size={20} />
            <ShoppingCart size={20} />
          </div>
          <Link to="/collections/paints" onClick={() => setOpen(false)} className="px-5 py-3 rounded-full bg-charcoal text-cream font-semibold text-sm text-center shadow-chunky-sm">
            Shop Now
          </Link>
        </div>
      )}
    </header>
  )
}
