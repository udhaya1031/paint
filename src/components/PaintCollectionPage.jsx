import { useState, useMemo, useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  Search, SlidersHorizontal, X, Star, Heart, ShoppingCart,
  ChevronDown, ChevronUp, CheckCircle2, ArrowRight, Sparkles,
  Filter, Grid3x3, List, Package, Zap, Tag, LayoutGrid,
} from 'lucide-react'

/* ─────────────────────────────────────────────
   FULL PRODUCT CATALOGUE
───────────────────────────────────────────── */
const ALL_PRODUCTS = [
  // ── Interior ──
  {
    id: 1, name: 'Marigold Dusk', brand: 'Huelo Signature',
    category: 'Interior', finish: 'Matte',
    swatch: '#F2B705', price: 42, originalPrice: 52,
    rating: 4.9, reviews: 312, stock: 'In Stock',
    tag: 'Sale', featured: true,
    img: 'https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?q=80&w=600&auto=format&fit=crop',
    description: 'Warm golden yellow with rich matte coverage.',
  },
  {
    id: 2, name: 'Teal Harbor', brand: 'Huelo Signature',
    category: 'Interior', finish: 'Satin',
    swatch: '#177E89', price: 45, originalPrice: null,
    rating: 5.0, reviews: 427, stock: 'In Stock',
    tag: 'Top Rated', featured: true,
    img: 'https://images.unsplash.com/photo-1567016526105-22da7c13161a?q=80&w=600&auto=format&fit=crop',
    description: 'Deep teal with luminous satin finish.',
  },
  {
    id: 3, name: 'Midnight Navy', brand: 'Huelo Signature',
    category: 'Interior', finish: 'Eggshell',
    swatch: '#1B2A4A', price: 46, originalPrice: null,
    rating: 4.9, reviews: 356, stock: 'In Stock',
    tag: 'Best Seller', featured: true,
    img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=600&auto=format&fit=crop',
    description: 'Dramatic navy with easy-clean eggshell finish.',
  },
  {
    id: 4, name: 'Ivory Cloud', brand: 'Artisan Select',
    category: 'Interior', finish: 'Flat',
    swatch: '#F5F0E8', price: 38, originalPrice: null,
    rating: 4.5, reviews: 189, stock: 'In Stock',
    tag: null, featured: false,
    img: 'https://images.unsplash.com/photo-1588854337221-4cf9fa96059c?q=80&w=600&auto=format&fit=crop',
    description: 'Soft off-white with ultra-flat finish.',
  },
  {
    id: 5, name: 'Lavender Breeze', brand: 'Artisan Select',
    category: 'Interior', finish: 'Eggshell',
    swatch: '#C3A9D4', price: 41, originalPrice: null,
    rating: 4.7, reviews: 201, stock: 'Low Stock',
    tag: 'New', featured: false,
    img: 'https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=600&auto=format&fit=crop',
    description: 'Soft lavender with gentle eggshell finish.',
  },
  {
    id: 6, name: 'Sage Mist', brand: 'EcoShield',
    category: 'Interior', finish: 'Matte',
    swatch: '#9CC5A1', price: 39, originalPrice: null,
    rating: 4.6, reviews: 143, stock: 'In Stock',
    tag: null, featured: false,
    img: 'https://images.unsplash.com/photo-1567016376408-0226e4d0c1ea?q=80&w=600&auto=format&fit=crop',
    description: 'Earthy sage green with zero-VOC matte formula.',
  },
  {
    id: 7, name: 'Dusty Rose', brand: 'Huelo Signature',
    category: 'Interior', finish: 'Eggshell',
    swatch: '#D4A0A0', price: 43, originalPrice: null,
    rating: 4.8, reviews: 178, stock: 'In Stock',
    tag: 'New', featured: false,
    img: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=600&auto=format&fit=crop',
    description: 'Elegant blush rose with sophisticated eggshell finish.',
  },
  {
    id: 8, name: 'Ocean Depths', brand: 'Artisan Select',
    category: 'Interior', finish: 'Satin',
    swatch: '#0066CC', price: 44, originalPrice: null,
    rating: 4.8, reviews: 289, stock: 'In Stock',
    tag: 'Sale', featured: false,
    img: 'https://images.unsplash.com/photo-1560184897-ae75f418493e?q=80&w=600&auto=format&fit=crop',
    description: 'Vibrant cobalt blue with energising satin sheen.',
  },

  // ── Exterior ──
  {
    id: 9, name: 'Cherry Ember', brand: 'WeatherGuard Pro',
    category: 'Exterior', finish: 'Satin',
    swatch: '#E5484D', price: 48, originalPrice: null,
    rating: 4.8, reviews: 198, stock: 'In Stock',
    tag: 'New', featured: true,
    img: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=600&auto=format&fit=crop',
    description: 'Bold cherry red, UV-stabilised for outdoor use.',
  },
  {
    id: 10, name: 'Sunset Terracotta', brand: 'WeatherGuard Pro',
    category: 'Exterior', finish: 'Flat',
    swatch: '#C9663C', price: 52, originalPrice: 60,
    rating: 4.8, reviews: 267, stock: 'In Stock',
    tag: 'Sale', featured: true,
    img: 'https://images.unsplash.com/photo-1464207687429-7505649dae38?q=80&w=600&auto=format&fit=crop',
    description: 'Warm Mediterranean terracotta, crack-resistant formula.',
  },
  {
    id: 11, name: 'Slate Storm', brand: 'WeatherGuard Pro',
    category: 'Exterior', finish: 'Semi-Gloss',
    swatch: '#5C6B7A', price: 56, originalPrice: null,
    rating: 4.8, reviews: 156, stock: 'In Stock',
    tag: 'Popular', featured: false,
    img: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=600&auto=format&fit=crop',
    description: 'Moody blue-grey steel, all-weather protection.',
  },
  {
    id: 12, name: 'Forest Canopy', brand: 'EcoShield',
    category: 'Exterior', finish: 'Gloss',
    swatch: '#2D5016', price: 52, originalPrice: 62,
    rating: 4.7, reviews: 112, stock: 'Low Stock',
    tag: 'Sale', featured: false,
    img: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=600&auto=format&fit=crop',
    description: 'Deep hunter green with rich high-gloss sheen.',
  },
  {
    id: 13, name: 'Concrete Grey', brand: 'WeatherGuard Pro',
    category: 'Exterior', finish: 'Flat',
    swatch: '#8B8B8B', price: 49, originalPrice: null,
    rating: 4.6, reviews: 98, stock: 'In Stock',
    tag: null, featured: false,
    img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=600&auto=format&fit=crop',
    description: 'Industrial mid-grey, urban exterior formula.',
  },
  {
    id: 14, name: 'Ocean Blue', brand: 'Artisan Select',
    category: 'Exterior', finish: 'Satin',
    swatch: '#004E8C', price: 50, originalPrice: null,
    rating: 4.7, reviews: 134, stock: 'In Stock',
    tag: null, featured: false,
    img: 'https://images.unsplash.com/photo-1499916078039-922301b0eb9b?q=80&w=600&auto=format&fit=crop',
    description: 'Deep ocean blue with UV-resistant satin finish.',
  },

  // ── Wood & Metal ──
  {
    id: 15, name: 'Copper Spice', brand: 'Huelo Signature',
    category: 'Wood & Metal', finish: 'Semi-Gloss',
    swatch: '#B87333', price: 54, originalPrice: null,
    rating: 4.9, reviews: 247, stock: 'In Stock',
    tag: 'Best Seller', featured: true,
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=600&auto=format&fit=crop',
    description: 'Rich copper tone with self-levelling formula.',
  },
  {
    id: 16, name: 'Ebony Gloss', brand: 'Artisan Select',
    category: 'Wood & Metal', finish: 'Gloss',
    swatch: '#1C1C1C', price: 58, originalPrice: null,
    rating: 4.7, reviews: 88, stock: 'In Stock',
    tag: null, featured: false,
    img: 'https://images.unsplash.com/photo-1495433324511-bf8e92934d90?q=80&w=600&auto=format&fit=crop',
    description: 'Jet black high-gloss for furniture and fixtures.',
  },
  {
    id: 17, name: 'Antique White', brand: 'Artisan Select',
    category: 'Wood & Metal', finish: 'Satin',
    swatch: '#EDE8DC', price: 46, originalPrice: null,
    rating: 4.6, reviews: 104, stock: 'In Stock',
    tag: null, featured: false,
    img: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?q=80&w=600&auto=format&fit=crop',
    description: 'Warm antique white for furniture and trim.',
  },
  {
    id: 18, name: 'Rust Guard Red', brand: 'WeatherGuard Pro',
    category: 'Wood & Metal', finish: 'Semi-Gloss',
    swatch: '#8B2500', price: 62, originalPrice: null,
    rating: 4.8, reviews: 76, stock: 'In Stock',
    tag: 'New', featured: false,
    img: 'https://images.unsplash.com/photo-1462927114214-6956d2fddd4e?q=80&w=600&auto=format&fit=crop',
    description: 'Anti-rust formula for metal surfaces.',
  },

  // ── Primer ──
  {
    id: 19, name: 'Ultra Bond Primer', brand: 'EcoShield',
    category: 'Primer', finish: 'Water-Based',
    swatch: '#F0EDE5', price: 32, originalPrice: null,
    rating: 4.8, reviews: 312, stock: 'In Stock',
    tag: 'Best Seller', featured: false,
    img: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=600&auto=format&fit=crop',
    description: 'Professional-grade bonding primer for all surfaces.',
  },
  {
    id: 20, name: 'Stain Shield Pro', brand: 'WeatherGuard Pro',
    category: 'Primer', finish: 'Oil-Based',
    swatch: '#E8E0D0', price: 36, originalPrice: null,
    rating: 4.9, reviews: 198, stock: 'In Stock',
    tag: 'Top Rated', featured: false,
    img: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?q=80&w=600&auto=format&fit=crop',
    description: 'Heavy-duty stain-blocking oil-based primer.',
  },
  {
    id: 21, name: 'Quick Dry White', brand: 'EcoShield',
    category: 'Primer', finish: 'Water-Based',
    swatch: '#FAF8F4', price: 30, originalPrice: null,
    rating: 4.5, reviews: 142, stock: 'In Stock',
    tag: null, featured: false,
    img: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?q=80&w=600&auto=format&fit=crop',
    description: '30-minute dry time, ready to topcoat fast.',
  },
]

const CATEGORIES  = ['All', 'Interior', 'Exterior', 'Wood & Metal', 'Primer']
const BRANDS      = ['Huelo Signature', 'Artisan Select', 'WeatherGuard Pro', 'EcoShield']
const FINISHES    = ['Matte', 'Flat', 'Eggshell', 'Satin', 'Semi-Gloss', 'Gloss', 'Water-Based', 'Oil-Based']
const SORT_OPTIONS = [
  { label: 'Featured',       value: 'featured'    },
  { label: 'Best Rated',     value: 'rating'      },
  { label: 'Most Reviewed',  value: 'reviews'     },
  { label: 'Price: Low–High',value: 'price-asc'   },
  { label: 'Price: High–Low',value: 'price-desc'  },
  { label: 'Newest',         value: 'newest'      },
]

const TAG_COLORS = {
  'Sale':        'bg-cherry text-cream',
  'New':         'bg-teal text-cream',
  'Best Seller': 'bg-charcoal text-cream',
  'Top Rated':   'bg-marigold text-charcoal',
  'Popular':     'bg-plum text-cream',
}

const STOCK_STYLES = {
  'In Stock':  'text-teal',
  'Low Stock': 'text-marigold',
  'Out of Stock': 'text-cherry',
}

/* ─────────────────────────────────────────────
   STAR COMPONENT
───────────────────────────────────────────── */
function Stars({ rating, size = 13 }) {
  return (
    <span className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={size}
          className={i < Math.round(rating) ? 'text-marigold' : 'text-charcoal/20'}
          fill="currentColor" />
      ))}
    </span>
  )
}

/* ─────────────────────────────────────────────
   PRODUCT CARD — GRID VIEW
───────────────────────────────────────────── */
function ProductCard({ product }) {
  const [liked,  setLiked]  = useState(false)
  const [added,  setAdded]  = useState(false)
  const [imgErr, setImgErr] = useState(false)

  const handleAdd = () => {
    setAdded(true)
    setTimeout(() => setAdded(false), 1600)
  }

  return (
    <article className="group relative flex flex-col rounded-3xl border-2 border-charcoal bg-white overflow-hidden shadow-chunky-sm hover:shadow-chunky hover:-translate-y-1.5 transition-all duration-300">
      {/* Image */}
      <div className="relative h-52 overflow-hidden border-b-2 border-charcoal bg-charcoal/5">
        {imgErr ? (
          <div className="w-full h-full flex items-center justify-center" style={{ backgroundColor: product.swatch }}>
            <span className="text-white/60 text-4xl font-display font-bold">{product.name[0]}</span>
          </div>
        ) : (
          <img
            src={product.img}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={() => setImgErr(true)}
          />
        )}

        {/* Swatch overlay */}
        <div className="absolute bottom-3 left-3 flex items-center gap-2">
          <span
            className="w-7 h-7 rounded-full border-2 border-white shadow-chunky-sm"
            style={{ backgroundColor: product.swatch }}
            title={product.name}
          />
          {product.tag && (
            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border border-white/30 ${TAG_COLORS[product.tag] || 'bg-charcoal text-cream'}`}>
              {product.tag}
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          onClick={() => setLiked(l => !l)}
          aria-label="Add to wishlist"
          className={`absolute top-3 right-3 w-9 h-9 rounded-full border-2 border-charcoal grid place-items-center transition-all duration-200 shadow-chunky-sm ${liked ? 'bg-cherry text-cream border-cherry' : 'bg-white/90 hover:bg-cherry/10'}`}
        >
          <Heart size={14} fill={liked ? 'currentColor' : 'none'} />
        </button>

        {/* Sale badge */}
        {product.originalPrice && (
          <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-cherry text-cream text-[10px] font-bold border border-cream/30">
            -{Math.round((1 - product.price / product.originalPrice) * 100)}%
          </div>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        {/* Category + Brand */}
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-bold uppercase tracking-widest text-charcoal/40">{product.category}</span>
          <span className="text-[10px] font-semibold text-charcoal/50 truncate">{product.brand}</span>
        </div>

        {/* Name */}
        <h3 className="font-display font-bold text-base leading-snug">{product.name}</h3>

        {/* Finish */}
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-charcoal/60 bg-charcoal/5 rounded-full px-3 py-1 w-fit">
          <span className="w-2 h-2 rounded-full bg-charcoal/40" />
          {product.finish}
        </span>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <Stars rating={product.rating} />
          <span className="text-xs font-bold text-charcoal">{product.rating.toFixed(1)}</span>
          <span className="text-xs text-charcoal/40">({product.reviews.toLocaleString()})</span>
        </div>

        {/* Stock */}
        <span className={`text-xs font-semibold flex items-center gap-1.5 ${STOCK_STYLES[product.stock] || 'text-charcoal'}`}>
          <span className={`w-2 h-2 rounded-full ${product.stock === 'In Stock' ? 'bg-teal' : product.stock === 'Low Stock' ? 'bg-marigold' : 'bg-cherry'}`} />
          {product.stock}
        </span>

        {/* Price + Add to Cart */}
        <div className="mt-auto pt-3 border-t border-charcoal/10 flex items-center justify-between gap-3">
          <div>
            <span className="font-display font-bold text-xl text-charcoal">₹{product.price * 100}</span>
            {product.originalPrice && (
              <span className="ml-2 text-sm text-charcoal/40 line-through">₹{product.originalPrice * 100}</span>
            )}
            <p className="text-[10px] text-charcoal/40 mt-0.5">per litre</p>
          </div>
          <button
            id={`add-to-cart-${product.id}`}
            onClick={handleAdd}
            className={`flex items-center gap-1.5 px-4 py-2.5 rounded-full border-2 text-sm font-bold transition-all duration-200 shrink-0 ${
              added
                ? 'bg-teal text-cream border-teal shadow-chunky-sm'
                : 'bg-charcoal text-cream border-charcoal hover:bg-cherry hover:border-cherry shadow-chunky-sm hover:shadow-chunky'
            }`}
          >
            {added
              ? <><CheckCircle2 size={14} /> Added!</>
              : <><ShoppingCart size={14} /> Add</>
            }
          </button>
        </div>
      </div>
    </article>
  )
}

/* ─────────────────────────────────────────────
   PRODUCT ROW — LIST VIEW
───────────────────────────────────────────── */
function ProductRow({ product }) {
  const [liked, setLiked]   = useState(false)
  const [added, setAdded]   = useState(false)
  const [imgErr, setImgErr] = useState(false)

  const handleAdd = () => {
    setAdded(true)
    setTimeout(() => setAdded(false), 1600)
  }

  return (
    <article className="group flex items-center gap-5 rounded-2xl border-2 border-charcoal bg-white p-4 shadow-chunky-sm hover:shadow-chunky hover:-translate-y-0.5 transition-all duration-200">
      {/* Image */}
      <div className="relative w-24 h-24 shrink-0 rounded-xl border-2 border-charcoal overflow-hidden bg-charcoal/5">
        {imgErr ? (
          <div className="w-full h-full flex items-center justify-center" style={{ backgroundColor: product.swatch }}>
            <span className="text-white/70 text-2xl font-display font-bold">{product.name[0]}</span>
          </div>
        ) : (
          <img src={product.img} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" onError={() => setImgErr(true)} />
        )}
        {product.tag && (
          <span className={`absolute top-1 left-1 px-1.5 py-0.5 rounded text-[9px] font-bold ${TAG_COLORS[product.tag] || 'bg-charcoal text-cream'}`}>{product.tag}</span>
        )}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0 grid gap-1">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-widest text-charcoal/40">{product.category}</span>
          <span className="w-1 h-1 rounded-full bg-charcoal/20" />
          <span className="text-[10px] text-charcoal/40">{product.brand}</span>
        </div>
        <h3 className="font-display font-bold text-base truncate">{product.name}</h3>
        <p className="text-xs text-charcoal/55 truncate">{product.description}</p>
        <div className="flex items-center gap-3 flex-wrap">
          <Stars rating={product.rating} size={11} />
          <span className="text-xs font-bold text-charcoal">{product.rating.toFixed(1)}</span>
          <span className="text-xs text-charcoal/40">({product.reviews})</span>
          <span className="px-2.5 py-0.5 rounded-full border border-charcoal/20 text-[10px] font-semibold text-charcoal/60">{product.finish}</span>
          <span className={`text-xs font-semibold flex items-center gap-1 ${STOCK_STYLES[product.stock] || ''}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${product.stock === 'In Stock' ? 'bg-teal' : 'bg-marigold'}`} />
            {product.stock}
          </span>
        </div>
      </div>

      {/* Swatch */}
      <div className="shrink-0 flex flex-col items-center gap-1.5">
        <span className="w-10 h-10 rounded-full border-2 border-charcoal shadow-chunky-sm" style={{ backgroundColor: product.swatch }} />
      </div>

      {/* Price + actions */}
      <div className="shrink-0 flex flex-col items-end gap-2">
        <div className="text-right">
          <p className="font-display font-bold text-lg">₹{product.price * 100}</p>
          {product.originalPrice && <p className="text-xs text-charcoal/40 line-through">₹{product.originalPrice * 100}</p>}
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setLiked(l => !l)} className={`w-8 h-8 rounded-full border-2 grid place-items-center transition-all ${liked ? 'bg-cherry text-cream border-cherry' : 'border-charcoal/30 hover:border-cherry/60'}`}>
            <Heart size={12} fill={liked ? 'currentColor' : 'none'} />
          </button>
          <button
            onClick={handleAdd}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full border-2 text-xs font-bold transition-all ${added ? 'bg-teal text-cream border-teal' : 'bg-charcoal text-cream border-charcoal hover:bg-cherry hover:border-cherry'}`}
          >
            {added ? <><CheckCircle2 size={12} /> Added</> : <><ShoppingCart size={12} /> Add to Cart</>}
          </button>
        </div>
      </div>
    </article>
  )
}

/* ─────────────────────────────────────────────
   FILTER ACCORDION SECTION
───────────────────────────────────────────── */
function FilterSection({ title, children }) {
  const [open, setOpen] = useState(true)
  return (
    <div className="border-b border-charcoal/10 pb-5 mb-5">
      <button
        onClick={() => setOpen(o => !o)}
        className="flex items-center justify-between w-full mb-4 group"
      >
        <span className="text-sm font-bold uppercase tracking-widest text-charcoal/60 group-hover:text-charcoal transition-colors">{title}</span>
        {open ? <ChevronUp size={14} className="text-charcoal/40" /> : <ChevronDown size={14} className="text-charcoal/40" />}
      </button>
      {open && children}
    </div>
  )
}

/* ─────────────────────────────────────────────
   FILTER SIDEBAR
───────────────────────────────────────────── */
function FilterSidebar({ filters, setFilters, onClose }) {
  const toggle = (key, val) =>
    setFilters(f => ({
      ...f,
      [key]: f[key].includes(val) ? f[key].filter(v => v !== val) : [...f[key], val],
    }))

  const clearAll = () =>
    setFilters({ brands: [], finishes: [], minPrice: 0, maxPrice: 200, inStockOnly: false })

  const activeCount = filters.brands.length + filters.finishes.length + (filters.inStockOnly ? 1 : 0)

  const SWATCH_MAP = {
    'Huelo Signature':  '#E5484D',
    'Artisan Select':   '#177E89',
    'WeatherGuard Pro': '#1B2A4A',
    'EcoShield':        '#9CC5A1',
  }

  return (
    <aside className="w-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={18} className="text-charcoal" />
          <span className="font-display font-bold text-lg">Filters</span>
          {activeCount > 0 && (
            <span className="w-5 h-5 rounded-full bg-cherry text-cream text-[10px] font-bold grid place-items-center">{activeCount}</span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {activeCount > 0 && (
            <button onClick={clearAll} className="text-xs font-semibold text-cherry hover:underline">Clear all</button>
          )}
          {onClose && (
            <button onClick={onClose} className="md:hidden w-8 h-8 rounded-full border-2 border-charcoal grid place-items-center hover:bg-charcoal hover:text-cream transition-all">
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Brand */}
      <FilterSection title="Brand">
        <div className="grid gap-2">
          {BRANDS.map(b => (
            <label key={b} className="flex items-center gap-3 cursor-pointer group">
              <div className={`w-5 h-5 rounded border-2 border-charcoal flex items-center justify-center transition-all ${filters.brands.includes(b) ? 'bg-charcoal' : 'group-hover:border-charcoal/60'}`}>
                {filters.brands.includes(b) && <CheckCircle2 size={12} className="text-cream" />}
              </div>
              <span className="w-4 h-4 rounded-full border border-charcoal/30 shrink-0" style={{ backgroundColor: SWATCH_MAP[b] }} />
              <span className="text-sm font-medium text-charcoal/80 group-hover:text-charcoal">{b}</span>
            </label>
          ))}
        </div>
      </FilterSection>

      {/* Finish */}
      <FilterSection title="Finish">
        <div className="flex flex-wrap gap-2">
          {FINISHES.map(f => (
            <button
              key={f}
              onClick={() => toggle('finishes', f)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border-2 transition-all ${
                filters.finishes.includes(f)
                  ? 'bg-charcoal text-cream border-charcoal'
                  : 'border-charcoal/20 text-charcoal/70 hover:border-charcoal'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </FilterSection>

      {/* Price Range */}
      <FilterSection title="Price Range">
        <div className="grid gap-3">
          <div className="flex items-center justify-between text-sm">
            <span className="font-bold">₹{filters.minPrice * 100}</span>
            <span className="text-charcoal/50">to</span>
            <span className="font-bold">₹{filters.maxPrice * 100}</span>
          </div>
          <input
            type="range"
            min={20} max={70} step={1}
            value={filters.maxPrice}
            onChange={e => setFilters(f => ({ ...f, maxPrice: Number(e.target.value) }))}
            className="w-full accent-charcoal cursor-pointer"
          />
          <div className="flex gap-2 mt-1">
            {[30, 50, 70].map(p => (
              <button
                key={p}
                onClick={() => setFilters(f => ({ ...f, maxPrice: p }))}
                className={`flex-1 py-1.5 rounded-full text-xs font-semibold border-2 transition-all ${filters.maxPrice === p ? 'bg-charcoal text-cream border-charcoal' : 'border-charcoal/20 hover:border-charcoal'}`}
              >
                ≤₹{p * 100}
              </button>
            ))}
          </div>
        </div>
      </FilterSection>

      {/* Availability */}
      <div className="mb-5">
        <label className="flex items-center gap-3 cursor-pointer group">
          <div
            onClick={() => setFilters(f => ({ ...f, inStockOnly: !f.inStockOnly }))}
            className={`w-10 h-6 rounded-full border-2 border-charcoal relative transition-all cursor-pointer ${filters.inStockOnly ? 'bg-teal border-teal' : 'bg-charcoal/10'}`}
          >
            <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white border border-charcoal/20 shadow transition-all duration-200 ${filters.inStockOnly ? 'left-4' : 'left-0.5'}`} />
          </div>
          <span className="text-sm font-medium text-charcoal/80">In Stock Only</span>
        </label>
      </div>

      {/* Colour Families */}
      <FilterSection title="Colour Family">
        <div className="grid grid-cols-6 gap-2">
          {[
            { color: '#E5484D', name: 'Reds'    },
            { color: '#F2B705', name: 'Yellows' },
            { color: '#177E89', name: 'Teals'   },
            { color: '#1B2A4A', name: 'Blues'   },
            { color: '#9CC5A1', name: 'Greens'  },
            { color: '#6A4C93', name: 'Purples' },
            { color: '#C9663C', name: 'Oranges' },
            { color: '#8B8B8B', name: 'Greys'   },
            { color: '#F5F0E8', name: 'Whites'  },
            { color: '#201D1A', name: 'Blacks'  },
            { color: '#C3A9D4', name: 'Lilacs'  },
            { color: '#D4A0A0', name: 'Pinks'   },
          ].map(({ color, name }) => (
            <button
              key={name}
              title={name}
              className="w-8 h-8 rounded-full border-2 border-charcoal hover:scale-125 transition-transform shadow-chunky-sm"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </FilterSection>
    </aside>
  )
}

/* ─────────────────────────────────────────────
   ACTIVE FILTER CHIPS
───────────────────────────────────────────── */
function ActiveFilters({ category, filters, setFilters, setCategory }) {
  const chips = [
    ...(category !== 'All' ? [{ label: category, onRemove: () => setCategory('All') }] : []),
    ...filters.brands.map(b => ({ label: b, onRemove: () => setFilters(f => ({ ...f, brands: f.brands.filter(x => x !== b) })) })),
    ...filters.finishes.map(fn => ({ label: fn, onRemove: () => setFilters(f => ({ ...f, finishes: f.finishes.filter(x => x !== fn) })) })),
    ...(filters.inStockOnly ? [{ label: 'In Stock Only', onRemove: () => setFilters(f => ({ ...f, inStockOnly: false })) }] : []),
    ...(filters.maxPrice < 70 ? [{ label: `≤ ₹${filters.maxPrice * 100}`, onRemove: () => setFilters(f => ({ ...f, maxPrice: 70 })) }] : []),
  ]
  if (!chips.length) return null
  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {chips.map(({ label, onRemove }) => (
        <span key={label} className="flex items-center gap-1.5 pl-3 pr-2 py-1.5 rounded-full bg-charcoal text-cream text-xs font-semibold border-2 border-charcoal">
          {label}
          <button onClick={onRemove} className="w-4 h-4 rounded-full bg-cream/20 hover:bg-cherry flex items-center justify-center">
            <X size={9} />
          </button>
        </span>
      ))}
    </div>
  )
}

/* ─────────────────────────────────────────────
   MAIN PAGE
───────────────────────────────────────────── */
export default function PaintCollectionPage() {
  const [search,   setSearch]   = useState('')
  const [category, setCategory] = useState('All')
  const [sort,     setSort]     = useState('featured')
  const [view,     setView]     = useState('grid')  // 'grid' | 'list'
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const [filters,  setFilters]  = useState({ brands: [], finishes: [], minPrice: 0, maxPrice: 70, inStockOnly: false })
  const searchRef = useRef(null)

  const results = useMemo(() => {
    let list = ALL_PRODUCTS

    // Search
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.finish.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      )
    }

    // Category
    if (category !== 'All') list = list.filter(p => p.category === category)

    // Brands
    if (filters.brands.length) list = list.filter(p => filters.brands.includes(p.brand))

    // Finishes
    if (filters.finishes.length) list = list.filter(p => filters.finishes.includes(p.finish))

    // Price
    list = list.filter(p => p.price >= filters.minPrice && p.price <= filters.maxPrice)

    // Stock
    if (filters.inStockOnly) list = list.filter(p => p.stock !== 'Out of Stock')

    // Sort
    switch (sort) {
      case 'rating':     list = [...list].sort((a, b) => b.rating - a.rating); break
      case 'reviews':    list = [...list].sort((a, b) => b.reviews - a.reviews); break
      case 'price-asc':  list = [...list].sort((a, b) => a.price - b.price); break
      case 'price-desc': list = [...list].sort((a, b) => b.price - a.price); break
      case 'newest':     list = [...list].sort((a, b) => (b.tag === 'New' ? 1 : 0) - (a.tag === 'New' ? 1 : 0)); break
      case 'featured':
      default:           list = [...list].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
    }

    return list
  }, [search, category, sort, filters])

  return (
    <div className="min-h-screen bg-cream overflow-x-hidden">

      {/* ── PAGE HERO ── */}
      <section className="relative overflow-hidden bg-charcoal text-cream py-14 md:py-20 section-pad">
        <div className="pointer-events-none absolute -top-32 -left-32 w-96 h-96 rounded-full bg-cherry/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 right-0 w-80 h-80 rounded-full bg-teal/20 blur-3xl" />
        <div className="pointer-events-none absolute top-0 right-20 w-1.5 h-20 bg-marigold/60 rounded-b-full" />
        <div className="pointer-events-none absolute top-0 right-36 w-1 h-14 bg-cherry/50 rounded-b-full" />
        <div className="pointer-events-none absolute top-0 right-52 w-1.5 h-24 bg-teal/40 rounded-b-full" />

        <div className="relative max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-cream/40 text-sm mb-6">
            <Link to="/" className="hover:text-cream transition-colors">Home</Link>
            <span>/</span>
            <span className="text-cream">Collections</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-marigold/20 border border-marigold/40 text-marigold text-xs font-bold uppercase tracking-wider">
                  <Sparkles size={11} /> Premium Paint Store
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal/20 border border-teal/40 text-teal text-xs font-bold uppercase tracking-wider">
                  <Zap size={11} /> Next-Day Delivery
                </span>
              </div>
              <h1 className="font-display font-bold text-5xl sm:text-6xl leading-[1.05] mb-4">
                Paint{' '}
                <span className="relative inline-block">
                  <span className="text-marigold">Collections</span>
                  <svg className="absolute -bottom-2 left-0 w-full" height="10" viewBox="0 0 300 10" preserveAspectRatio="none">
                    <path d="M0 7 Q75 2 150 7 T300 7" stroke="#F2B705" strokeWidth="3.5" fill="none" strokeLinecap="round" />
                  </svg>
                </span>
              </h1>
              <p className="text-cream/60 max-w-xl leading-relaxed">
                {ALL_PRODUCTS.length} premium paints, handcrafted for every surface and vision. Filter by colour, brand, finish, and budget.
              </p>
            </div>

            {/* Quick stats */}
            <div className="flex gap-5 shrink-0">
              {[
                { value: '150+', label: 'Shades' },
                { value: '4.9★', label: 'Avg Rating' },
                { value: 'Free',  label: 'Samples' },
              ].map(({ value, label }) => (
                <div key={label} className="text-center">
                  <p className="font-display font-bold text-2xl text-marigold">{value}</p>
                  <p className="text-cream/50 text-xs mt-0.5">{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Search bar */}
          <div className="mt-8 relative max-w-2xl">
            <Search size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-cream/40 pointer-events-none" />
            <input
              ref={searchRef}
              id="paint-search"
              type="text"
              placeholder="Search by name, colour, finish or brand…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-12 pr-12 py-4 rounded-2xl bg-white/10 border-2 border-cream/20 text-cream placeholder-cream/40 text-sm font-medium focus:outline-none focus:border-marigold/60 focus:bg-white/15 transition-all backdrop-blur-sm"
            />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white/20 grid place-items-center hover:bg-cream/30 transition-colors">
                <X size={12} className="text-cream" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ── CATEGORY TABS ── */}
      <div className="sticky top-20 z-30 bg-cream/95 backdrop-blur border-b-2 border-charcoal/10 shadow-sm">
        <div className="section-pad max-w-7xl mx-auto py-3 flex items-center gap-2 overflow-x-auto">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`flex items-center gap-2 px-5 py-2 rounded-full border-2 text-sm font-semibold whitespace-nowrap transition-all shrink-0 ${
                category === cat
                  ? 'bg-charcoal text-cream border-charcoal shadow-chunky-sm'
                  : 'border-charcoal/20 bg-white hover:border-charcoal hover:shadow-chunky-sm'
              }`}
            >
              {cat === 'All' && <LayoutGrid size={14} />}
              {cat}
              {cat === 'All'
                ? <span className="ml-0.5 text-[10px] opacity-70">({ALL_PRODUCTS.length})</span>
                : <span className="ml-0.5 text-[10px] opacity-60">({ALL_PRODUCTS.filter(p => p.category === cat).length})</span>
              }
            </button>
          ))}
        </div>
      </div>

      {/* ── MAIN CONTENT ── */}
      <div className="section-pad max-w-7xl mx-auto py-10">
        <div className="flex gap-8 items-start">

          {/* ── FILTER SIDEBAR — desktop ── */}
          <div className="hidden lg:block w-64 shrink-0 sticky top-36">
            <div className="rounded-3xl border-2 border-charcoal bg-white shadow-chunky p-6">
              <FilterSidebar filters={filters} setFilters={setFilters} />
            </div>
          </div>

          {/* ── RIGHT PANEL ── */}
          <div className="flex-1 min-w-0">

            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div className="flex items-center gap-3">
                {/* Mobile filter toggle */}
                <button
                  onClick={() => setMobileFiltersOpen(true)}
                  className="lg:hidden flex items-center gap-2 px-4 py-2.5 rounded-full border-2 border-charcoal bg-white text-sm font-semibold hover:bg-charcoal hover:text-cream transition-all shadow-chunky-sm"
                >
                  <Filter size={14} /> Filters
                  {(filters.brands.length + filters.finishes.length + (filters.inStockOnly ? 1 : 0)) > 0 && (
                    <span className="w-5 h-5 rounded-full bg-cherry text-cream text-[10px] font-bold grid place-items-center">
                      {filters.brands.length + filters.finishes.length + (filters.inStockOnly ? 1 : 0)}
                    </span>
                  )}
                </button>

                <p className="text-sm text-charcoal/60">
                  <strong className="text-charcoal">{results.length}</strong> products
                  {search && <> for "<strong>{search}</strong>"</>}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {/* Sort */}
                <div className="relative">
                  <Tag size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal/40 pointer-events-none" />
                  <select
                    id="sort-select"
                    value={sort}
                    onChange={e => setSort(e.target.value)}
                    className="pl-8 pr-7 py-2.5 rounded-full border-2 border-charcoal/20 bg-white text-sm font-semibold focus:outline-none focus:border-charcoal appearance-none cursor-pointer"
                  >
                    {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                  <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal/40 pointer-events-none" />
                </div>

                {/* View toggle */}
                <div className="flex rounded-full border-2 border-charcoal/20 bg-white overflow-hidden">
                  <button
                    onClick={() => setView('grid')}
                    className={`w-9 h-9 grid place-items-center transition-all ${view === 'grid' ? 'bg-charcoal text-cream' : 'hover:bg-charcoal/5'}`}
                    aria-label="Grid view"
                  >
                    <Grid3x3 size={14} />
                  </button>
                  <button
                    onClick={() => setView('list')}
                    className={`w-9 h-9 grid place-items-center transition-all ${view === 'list' ? 'bg-charcoal text-cream' : 'hover:bg-charcoal/5'}`}
                    aria-label="List view"
                  >
                    <List size={14} />
                  </button>
                </div>
              </div>
            </div>

            {/* Active filter chips */}
            <ActiveFilters
              category={category} filters={filters}
              setFilters={setFilters} setCategory={setCategory}
            />

            {/* Grid / List */}
            {results.length > 0 ? (
              view === 'grid' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {results.map(p => <ProductCard key={p.id} product={p} />)}
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  {results.map(p => <ProductRow key={p.id} product={p} />)}
                </div>
              )
            ) : (
              <div className="py-24 text-center rounded-3xl border-2 border-dashed border-charcoal/20">
                <Package size={48} className="mx-auto text-charcoal/20 mb-4" />
                <p className="font-display font-bold text-xl text-charcoal/40 mb-2">No products found</p>
                <p className="text-sm text-charcoal/30 mb-6">Try adjusting your search or filters</p>
                <button
                  onClick={() => { setSearch(''); setCategory('All'); setFilters({ brands: [], finishes: [], minPrice: 0, maxPrice: 70, inStockOnly: false }) }}
                  className="px-6 py-3 rounded-full bg-charcoal text-cream font-semibold text-sm hover:bg-cherry transition-all shadow-chunky-sm"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── MOBILE FILTER DRAWER ── */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-charcoal/60 backdrop-blur-sm" onClick={() => setMobileFiltersOpen(false)} />
          {/* Panel */}
          <div className="absolute right-0 top-0 bottom-0 w-80 max-w-full bg-cream border-l-2 border-charcoal overflow-y-auto">
            <div className="p-6">
              <FilterSidebar
                filters={filters}
                setFilters={setFilters}
                onClose={() => setMobileFiltersOpen(false)}
              />
            </div>
            <div className="sticky bottom-0 p-4 bg-cream border-t-2 border-charcoal/10">
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full py-3.5 rounded-full bg-charcoal text-cream font-bold border-2 border-charcoal shadow-chunky hover:bg-cherry hover:border-cherry transition-all"
              >
                Show {results.length} results
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── CTA BANNER ── */}
      <section className="bg-marigold border-y-2 border-charcoal">
        <div className="section-pad max-w-7xl mx-auto py-14 flex flex-wrap items-center justify-between gap-8">
          <div>
            <p className="font-display font-bold text-3xl sm:text-4xl text-charcoal leading-tight">
              Not sure which shade to choose?
            </p>
            <p className="text-charcoal/70 mt-2">Order up to 5 free samples — delivered in 24 hours, no strings attached.</p>
            <div className="flex flex-wrap gap-4 mt-5">
              {['Expert Colour Advice', 'Free Coverage Calculator', '30-Day Returns'].map(item => (
                <span key={item} className="flex items-center gap-1.5 text-sm font-semibold text-charcoal/80">
                  <CheckCircle2 size={15} className="text-charcoal" /> {item}
                </span>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <button className="px-7 py-3.5 rounded-full bg-charcoal text-cream font-semibold shadow-chunky hover:translate-y-0.5 hover:shadow-chunky-sm transition-all border-2 border-charcoal">
              Order Free Samples
            </button>
            <Link to="/contact" className="px-7 py-3.5 rounded-full bg-transparent text-charcoal font-semibold border-2 border-charcoal hover:bg-charcoal hover:text-cream transition-all flex items-center gap-2">
              Talk to an Expert <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
