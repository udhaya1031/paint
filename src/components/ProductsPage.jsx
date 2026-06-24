import { useState, useMemo, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  Search, SlidersHorizontal, X, Star, Plus, Heart,
  ShoppingCart, ChevronLeft, ChevronRight, ArrowUpDown,
  Droplets, CheckCircle2, Sparkles, Filter, Grid3X3, List,
} from 'lucide-react'

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */
const ALL_PRODUCTS = [
  { id: 1,  name: 'Marigold Dusk',      category: 'Interior',    finish: 'Matte',    size: '1 Gal', price: 42, oldPrice: 54,  rating: 4.9, reviews: 312, swatch: '#F2B705', tag: 'SALE', badge: 'Best Seller', img: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=600&auto=format&fit=crop' },
  { id: 2,  name: 'Cherry Ember',       category: 'Exterior',    finish: 'Satin',    size: '1 Gal', price: 48, oldPrice: null, rating: 4.8, reviews: 198, swatch: '#E5484D', tag: null,   badge: 'New',         img: 'https://images.unsplash.com/photo-1505873242700-f289a29e1e0f?q=80&w=600&auto=format&fit=crop' },
  { id: 3,  name: 'Teal Harbor',        category: 'Interior',    finish: 'Eggshell', size: '1 Gal', price: 45, oldPrice: 52,  rating: 5.0, reviews: 427, swatch: '#177E89', tag: 'SALE', badge: 'Top Rated',   img: 'https://images.unsplash.com/photo-1567016526105-22da7c13161a?q=80&w=600&auto=format&fit=crop' },
  { id: 4,  name: 'Plum Velvet',        category: 'Wood & Metal', finish: 'Gloss',   size: '1 Qt',  price: 28, oldPrice: null, rating: 4.7, reviews: 141, swatch: '#6A4C93', tag: null,   badge: null,          img: 'https://images.unsplash.com/photo-1581244277943-fe4a9c777189?q=80&w=600&auto=format&fit=crop' },
  { id: 5,  name: 'Sage Mist',          category: 'Interior',    finish: 'Matte',    size: '1 Gal', price: 39, oldPrice: null, rating: 4.6, reviews: 87,  swatch: '#9CC5A1', tag: null,   badge: null,          img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?q=80&w=600&auto=format&fit=crop' },
  { id: 6,  name: 'Sunset Terracotta',  category: 'Exterior',    finish: 'Eggshell', size: '5 Gal', price: 129,oldPrice: 159, rating: 4.8, reviews: 203, swatch: '#C9663C', tag: 'SALE', badge: 'Popular',     img: 'https://images.unsplash.com/photo-1464207687429-7505649dae38?q=80&w=600&auto=format&fit=crop' },
  { id: 7,  name: 'Midnight Navy',      category: 'Interior',    finish: 'Satin',    size: '1 Gal', price: 46, oldPrice: null, rating: 4.9, reviews: 356, swatch: '#1B2A4A', tag: null,   badge: 'Best Seller', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop' },
  { id: 8,  name: 'Ivory Cloud',        category: 'Interior',    finish: 'Matte',    size: '1 Gal', price: 38, oldPrice: null, rating: 4.5, reviews: 64,  swatch: '#F5F0E8', tag: null,   badge: null,          img: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=600&auto=format&fit=crop' },
  { id: 9,  name: 'Forest Canopy',      category: 'Exterior',    finish: 'Gloss',    size: '1 Gal', price: 52, oldPrice: 64,  rating: 4.7, reviews: 119, swatch: '#2D5016', tag: 'SALE', badge: null,          img: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=600&auto=format&fit=crop' },
  { id: 10, name: 'Dusty Rose',         category: 'Interior',    finish: 'Eggshell', size: '1 Qt',  price: 24, oldPrice: null, rating: 4.6, reviews: 92,  swatch: '#D4A0A0', tag: null,   badge: 'New',         img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=600&auto=format&fit=crop' },
  { id: 11, name: 'Slate Storm',        category: 'Exterior',    finish: 'Satin',    size: '5 Gal', price: 118,oldPrice: null, rating: 4.8, reviews: 176, swatch: '#5C6B7A', tag: null,   badge: 'Popular',     img: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=600&auto=format&fit=crop' },
  { id: 12, name: 'Copper Spice',       category: 'Wood & Metal', finish: 'Gloss',   size: '1 Qt',  price: 31, oldPrice: 38,  rating: 4.9, reviews: 247, swatch: '#B87333', tag: 'SALE', badge: 'Best Seller', img: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?q=80&w=600&auto=format&fit=crop' },
  { id: 13, name: 'Lavender Breeze',    category: 'Interior',    finish: 'Matte',    size: '1 Gal', price: 41, oldPrice: null, rating: 4.7, reviews: 133, swatch: '#C3A9D4', tag: null,   badge: 'New',         img: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=600&auto=format&fit=crop' },
  { id: 14, name: 'Ocean Depths',       category: 'Interior',    finish: 'Satin',    size: '1 Gal', price: 44, oldPrice: 55,  rating: 4.8, reviews: 289, swatch: '#0066CC', tag: 'SALE', badge: null,          img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop' },
  { id: 15, name: 'Amber Harvest',      category: 'Wood & Metal', finish: 'Satin',   size: '1 Qt',  price: 29, oldPrice: null, rating: 4.5, reviews: 78,  swatch: '#FF8C00', tag: null,   badge: null,          img: 'https://images.unsplash.com/photo-1579783483458-83d02161294e?q=80&w=600&auto=format&fit=crop' },
  { id: 16, name: 'Concrete Grey',      category: 'Exterior',    finish: 'Matte',    size: '5 Gal', price: 99, oldPrice: 120, rating: 4.6, reviews: 154, swatch: '#8B8B8B', tag: 'SALE', badge: null,          img: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=600&auto=format&fit=crop' },
]

const CATEGORIES = ['All', 'Interior', 'Exterior', 'Wood & Metal']
const FINISHES   = ['All Finishes', 'Matte', 'Satin', 'Eggshell', 'Gloss']
const SORT_OPTS  = [
  { label: 'Featured',       value: 'featured' },
  { label: 'Price: Low–High',value: 'price-asc' },
  { label: 'Price: High–Low',value: 'price-desc' },
  { label: 'Top Rated',      value: 'rating' },
  { label: 'Most Reviewed',  value: 'reviews' },
]

const ITEMS_PER_PAGE = 8

/* ─────────────────────────────────────────────
   HERO BANNER
───────────────────────────────────────────── */
function ProductsHero() {
  return (
    <div className="relative overflow-hidden bg-charcoal text-cream py-16 md:py-24 section-pad">
      {/* background blobs */}
      <div className="pointer-events-none absolute -top-20 -left-20 w-80 h-80 rounded-full bg-cherry/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-10 right-0 w-72 h-72 rounded-full bg-teal/20 blur-3xl" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-48 rounded-full bg-marigold/10 blur-3xl" />

      <div className="relative max-w-7xl mx-auto">
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-marigold/20 border border-marigold/40 text-marigold text-xs font-semibold uppercase tracking-wider">
            <Sparkles size={12} /> 120+ Shades Available
          </span>
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold leading-tight mb-4">
          Find Your Perfect{' '}
          <span className="relative inline-block">
            <span className="text-marigold">Color</span>
            <svg className="absolute -bottom-1 left-0 w-full" height="10" viewBox="0 0 200 10" preserveAspectRatio="none">
              <path d="M0 6 Q50 0 100 6 T200 6" stroke="#F2B705" strokeWidth="4" fill="none" strokeLinecap="round" />
            </svg>
          </span>
        </h1>
        <p className="text-cream/70 max-w-xl text-lg leading-relaxed mb-8">
          Small-batch paint mixed to order — true coverage, vivid shades, and free samples with every first purchase.
        </p>
        {/* quick stats */}
        <div className="flex flex-wrap gap-6">
          {[
            { icon: Droplets,    label: '120+ Colors'       },
            { icon: CheckCircle2, label: 'Free Shade Samples'},
            { icon: Star,         label: '4.9★ Avg Rating'  },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2 text-sm text-cream/80">
              <Icon size={16} className="text-marigold" />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────────
   PRODUCT CARD
───────────────────────────────────────────── */
function ProductCard({ p, viewMode }) {
  const [wished, setWished] = useState(false)
  const [added, setAdded]   = useState(false)

  const handleAdd = () => {
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  if (viewMode === 'list') {
    return (
      <div className="group flex gap-5 rounded-2xl border-2 border-charcoal bg-white overflow-hidden shadow-chunky-sm hover:shadow-chunky hover:-translate-y-0.5 transition-all duration-200">
        <div className="relative w-36 sm:w-48 shrink-0 overflow-hidden">
          <img src={p.img} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          {p.tag && (
            <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-cherry text-cream text-[10px] font-bold border border-charcoal">
              {p.tag}
            </span>
          )}
        </div>
        <div className="flex-1 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-4 h-4 rounded-full border-2 border-charcoal shadow-sm shrink-0" style={{ backgroundColor: p.swatch }} />
                  <span className="text-xs text-charcoal/60 font-medium">{p.category} · {p.finish} · {p.size}</span>
                </div>
                <h3 className="font-display font-bold text-lg text-charcoal">{p.name}</h3>
              </div>
              {p.badge && (
                <span className="shrink-0 px-2.5 py-1 rounded-full bg-marigold/20 border border-marigold/40 text-[11px] font-semibold text-charcoal">
                  {p.badge}
                </span>
              )}
            </div>
            <div className="flex items-center gap-1 mt-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={12} className={i < Math.floor(p.rating) ? 'text-marigold' : 'text-charcoal/20'} fill="currentColor" />
              ))}
              <span className="text-xs text-charcoal/60 ml-1">({p.reviews})</span>
            </div>
          </div>
          <div className="flex items-center justify-between mt-4 flex-wrap gap-3">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-display font-bold">${p.price}</span>
              {p.oldPrice && <span className="text-sm text-charcoal/40 line-through">${p.oldPrice}</span>}
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => setWished(w => !w)} aria-label="Wishlist"
                className={`w-9 h-9 rounded-full border-2 border-charcoal grid place-items-center transition-all ${wished ? 'bg-cherry text-cream' : 'bg-white hover:bg-cherry/10'}`}>
                <Heart size={15} fill={wished ? 'currentColor' : 'none'} />
              </button>
              <button onClick={handleAdd} aria-label="Add to cart"
                className={`flex items-center gap-2 px-4 py-2 rounded-full border-2 border-charcoal font-semibold text-sm transition-all duration-200 ${added ? 'bg-teal text-cream' : 'bg-charcoal text-cream hover:bg-cherry'}`}>
                {added ? <><CheckCircle2 size={15} /> Added!</> : <><Plus size={15} /> Add to Cart</>}
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // grid card
  return (
    <div className="group rounded-3xl border-2 border-charcoal bg-white overflow-hidden shadow-chunky-sm hover:shadow-chunky hover:-translate-y-2 transition-all duration-200">
      <Link to={`/product/${p.id}`} className="block relative h-52 overflow-hidden border-b-2 border-charcoal">
        <img src={p.img} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
        {/* top badges row */}
        <div className="absolute top-3 left-3 flex gap-1.5 flex-wrap">
          {p.tag && (
            <span className="px-2.5 py-0.5 rounded-full bg-cherry text-cream text-[10px] font-bold border border-charcoal">
              {p.tag}
            </span>
          )}
          {p.badge && (
            <span className="px-2.5 py-0.5 rounded-full bg-marigold border border-charcoal text-[10px] font-bold text-charcoal">
              {p.badge}
            </span>
          )}
        </div>
        {/* wishlist */}
        <button onClick={(e) => { e.preventDefault(); setWished(w => !w) }} aria-label="Wishlist"
          className={`absolute top-3 right-3 w-8 h-8 rounded-full border-2 border-charcoal grid place-items-center transition-all duration-200 ${wished ? 'bg-cherry text-cream' : 'bg-white/90 hover:bg-cherry/20'}`}>
          <Heart size={14} fill={wished ? 'currentColor' : 'none'} />
        </button>
        {/* add to cart */}
        <button onClick={(e) => { e.preventDefault(); handleAdd() }} aria-label="Add to cart"
          className={`absolute bottom-3 right-3 w-10 h-10 rounded-full border-2 border-charcoal grid place-items-center transition-all duration-200 ${added ? 'bg-teal text-cream scale-110' : 'bg-charcoal text-cream hover:bg-cherry'}`}>
          {added ? <CheckCircle2 size={16} /> : <Plus size={18} />}
        </button>
      </Link>

      <div className="p-5">
        <div className="flex items-center gap-2 mb-1.5">
          <span className="w-4 h-4 rounded-full border-2 border-charcoal shadow-sm" style={{ backgroundColor: p.swatch }} />
          <p className="text-xs text-charcoal/55 font-medium">{p.category} · {p.finish}</p>
        </div>
        <Link to={`/product/${p.id}`}>
          <h3 className="font-display font-bold text-lg leading-tight hover:text-cherry transition-colors">{p.name}</h3>
        </Link>
        <p className="text-xs text-charcoal/50 mb-2">{p.size}</p>

        {/* stars */}
        <div className="flex items-center gap-1 mb-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} size={12} className={i < Math.floor(p.rating) ? 'text-marigold' : 'text-charcoal/20'} fill="currentColor" />
          ))}
          <span className="text-xs text-charcoal/60 ml-0.5">{p.rating} ({p.reviews})</span>
        </div>

        <div className="flex items-baseline justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold font-display">${p.price}</span>
            {p.oldPrice && <span className="text-sm text-charcoal/40 line-through">${p.oldPrice}</span>}
          </div>
          <Link to={`/product/${p.id}`} className="text-xs text-cherry font-semibold hover:underline">View Details</Link>
        </div>
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────────
   PAGINATION
───────────────────────────────────────────── */
function Pagination({ page, total, perPage, onChange }) {
  const totalPages = Math.ceil(total / perPage)
  if (totalPages <= 1) return null

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

  return (
    <div className="flex items-center justify-center gap-2 mt-12 flex-wrap">
      <button
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        className="w-10 h-10 rounded-full border-2 border-charcoal grid place-items-center disabled:opacity-30 hover:bg-charcoal hover:text-cream transition-all disabled:cursor-not-allowed"
        aria-label="Previous page"
      >
        <ChevronLeft size={18} />
      </button>

      {pages.map(p => (
        <button
          key={p}
          onClick={() => onChange(p)}
          className={`w-10 h-10 rounded-full border-2 border-charcoal font-semibold text-sm transition-all ${
            p === page
              ? 'bg-charcoal text-cream shadow-chunky-sm scale-110'
              : 'hover:bg-charcoal/10'
          }`}
          aria-label={`Page ${p}`}
          aria-current={p === page ? 'page' : undefined}
        >
          {p}
        </button>
      ))}

      <button
        onClick={() => onChange(page + 1)}
        disabled={page === totalPages}
        className="w-10 h-10 rounded-full border-2 border-charcoal grid place-items-center disabled:opacity-30 hover:bg-charcoal hover:text-cream transition-all disabled:cursor-not-allowed"
        aria-label="Next page"
      >
        <ChevronRight size={18} />
      </button>
    </div>
  )
}

/* ─────────────────────────────────────────────
   MAIN PAGE
───────────────────────────────────────────── */
export default function ProductsPage() {
  const [search,    setSearch]   = useState('')
  const [category,  setCategory] = useState('All')
  const [finish,    setFinish]   = useState('All Finishes')
  const [sort,      setSort]     = useState('featured')
  const [page,      setPage]     = useState(1)
  const [viewMode,  setViewMode] = useState('grid')
  const [showFilters, setShowFilters] = useState(false)
  const [maxPrice,  setMaxPrice] = useState(200)

  // reset page whenever filters change
  useEffect(() => { setPage(1) }, [search, category, finish, sort, maxPrice])

  const filtered = useMemo(() => {
    let list = ALL_PRODUCTS

    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.finish.toLowerCase().includes(q))
    }

    if (category !== 'All') list = list.filter(p => p.category === category)
    if (finish !== 'All Finishes') list = list.filter(p => p.finish === finish)
    list = list.filter(p => p.price <= maxPrice)

    switch (sort) {
      case 'price-asc':  list = [...list].sort((a, b) => a.price - b.price); break
      case 'price-desc': list = [...list].sort((a, b) => b.price - a.price); break
      case 'rating':     list = [...list].sort((a, b) => b.rating - a.rating); break
      case 'reviews':    list = [...list].sort((a, b) => b.reviews - a.reviews); break
      default: break
    }

    return list
  }, [search, category, finish, sort, maxPrice])

  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)

  const clearFilters = () => {
    setSearch(''); setCategory('All'); setFinish('All Finishes'); setSort('featured'); setMaxPrice(200)
  }

  const hasActiveFilters = category !== 'All' || finish !== 'All Finishes' || maxPrice < 200 || search.trim()

  return (
    <div className="min-h-screen bg-cream">
      <ProductsHero />

      {/* Toolbar */}
      <div className="sticky top-20 z-30 bg-cream/95 backdrop-blur border-b-2 border-charcoal/10 shadow-sm">
        <div className="section-pad max-w-7xl mx-auto py-3 flex flex-wrap items-center gap-3">

          {/* search */}
          <div className="relative flex-1 min-w-52">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-charcoal/40" />
            <input
              id="product-search"
              type="search"
              placeholder="Search colors, finishes…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-full border-2 border-charcoal/20 bg-white text-sm focus:outline-none focus:border-charcoal transition-colors placeholder:text-charcoal/40"
            />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-charcoal/40 hover:text-charcoal">
                <X size={14} />
              </button>
            )}
          </div>

          {/* category tabs (desktop) */}
          <div className="hidden sm:flex items-center gap-1.5">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-semibold border-2 transition-all whitespace-nowrap ${
                  category === cat
                    ? 'bg-charcoal text-cream border-charcoal shadow-chunky-sm'
                    : 'bg-white border-charcoal/20 hover:border-charcoal'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* sort */}
          <div className="relative">
            <ArrowUpDown size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal/50 pointer-events-none" />
            <select
              id="product-sort"
              value={sort}
              onChange={e => setSort(e.target.value)}
              className="pl-8 pr-8 py-2.5 rounded-full border-2 border-charcoal/20 bg-white text-sm font-medium focus:outline-none focus:border-charcoal appearance-none cursor-pointer"
            >
              {SORT_OPTS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>

          {/* filters toggle */}
          <button
            onClick={() => setShowFilters(f => !f)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-full border-2 text-sm font-semibold transition-all ${
              showFilters || hasActiveFilters ? 'bg-cherry text-cream border-cherry' : 'bg-white border-charcoal/20 hover:border-charcoal'
            }`}
          >
            <Filter size={15} />
            Filters
            {hasActiveFilters && <span className="w-5 h-5 rounded-full bg-cream text-cherry text-[10px] grid place-items-center font-bold">{[category !== 'All', finish !== 'All Finishes', maxPrice < 200, !!search.trim()].filter(Boolean).length}</span>}
          </button>

          {/* view mode */}
          <div className="flex items-center border-2 border-charcoal/20 rounded-full overflow-hidden bg-white">
            <button onClick={() => setViewMode('grid')} aria-label="Grid view"
              className={`px-3 py-2.5 transition-colors ${viewMode === 'grid' ? 'bg-charcoal text-cream' : 'hover:bg-charcoal/5'}`}>
              <Grid3X3 size={16} />
            </button>
            <button onClick={() => setViewMode('list')} aria-label="List view"
              className={`px-3 py-2.5 transition-colors ${viewMode === 'list' ? 'bg-charcoal text-cream' : 'hover:bg-charcoal/5'}`}>
              <List size={16} />
            </button>
          </div>
        </div>

        {/* Expanded filter panel */}
        {showFilters && (
          <div className="section-pad max-w-7xl mx-auto pb-4 border-t border-charcoal/10 flex flex-wrap gap-6 items-end">
            {/* category mobile */}
            <div className="sm:hidden flex flex-col gap-1.5 w-full">
              <label className="text-xs font-semibold text-charcoal/60 uppercase tracking-wide">Category</label>
              <div className="flex gap-1.5 flex-wrap">
                {CATEGORIES.map(cat => (
                  <button key={cat} onClick={() => setCategory(cat)}
                    className={`px-3 py-1.5 rounded-full text-sm font-semibold border-2 transition-all ${category === cat ? 'bg-charcoal text-cream border-charcoal' : 'bg-white border-charcoal/20'}`}>
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* finish */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-charcoal/60 uppercase tracking-wide">Finish</label>
              <div className="flex gap-1.5 flex-wrap">
                {FINISHES.map(f => (
                  <button key={f} onClick={() => setFinish(f)}
                    className={`px-3 py-1.5 rounded-full text-sm font-semibold border-2 transition-all ${finish === f ? 'bg-teal text-cream border-teal' : 'bg-white border-charcoal/20 hover:border-teal'}`}>
                    {f}
                  </button>
                ))}
              </div>
            </div>

            {/* price range */}
            <div className="flex flex-col gap-1.5 min-w-48">
              <label className="text-xs font-semibold text-charcoal/60 uppercase tracking-wide">
                Max Price: <span className="text-charcoal font-bold">${maxPrice}</span>
              </label>
              <input
                type="range" min={20} max={200} step={5} value={maxPrice}
                onChange={e => setMaxPrice(Number(e.target.value))}
                className="w-full accent-cherry"
              />
              <div className="flex justify-between text-xs text-charcoal/40">
                <span>$20</span><span>$200</span>
              </div>
            </div>

            {hasActiveFilters && (
              <button onClick={clearFilters}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-charcoal/5 border-2 border-charcoal/20 text-sm font-semibold hover:bg-cherry hover:text-cream hover:border-cherry transition-all">
                <X size={14} /> Clear all
              </button>
            )}
          </div>
        )}
      </div>

      {/* Results count */}
      <div className="section-pad max-w-7xl mx-auto pt-8 pb-4 flex items-center justify-between flex-wrap gap-3">
        <p className="text-sm text-charcoal/60">
          Showing <strong className="text-charcoal">{filtered.length}</strong> products
          {category !== 'All' && <> in <strong className="text-cherry">{category}</strong></>}
          {search && <> matching <strong className="text-cherry">"{search}"</strong></>}
        </p>
        {hasActiveFilters && (
          <button onClick={clearFilters} className="text-sm text-charcoal/50 hover:text-cherry flex items-center gap-1 transition-colors">
            <X size={13} /> Reset filters
          </button>
        )}
      </div>

      {/* Product Grid / List */}
      <div className="section-pad max-w-7xl mx-auto pb-16">
        {paginated.length === 0 ? (
          <div className="text-center py-24">
            <div className="w-20 h-20 rounded-full bg-charcoal/5 grid place-items-center mx-auto mb-5">
              <Search size={32} className="text-charcoal/30" />
            </div>
            <h3 className="text-2xl font-display font-bold mb-2">No products found</h3>
            <p className="text-charcoal/50 mb-6">Try adjusting your search or filters.</p>
            <button onClick={clearFilters}
              className="px-6 py-3 rounded-full bg-cherry text-cream font-semibold shadow-chunky-sm hover:translate-y-0.5 hover:shadow-none transition-all">
              Clear Filters
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {paginated.map(p => <ProductCard key={p.id} p={p} viewMode="grid" />)}
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {paginated.map(p => <ProductCard key={p.id} p={p} viewMode="list" />)}
          </div>
        )}

        <Pagination
          page={page}
          total={filtered.length}
          perPage={ITEMS_PER_PAGE}
          onChange={p => { setPage(p); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
        />
      </div>

      {/* CTA Strip */}
      <div className="bg-marigold border-y-2 border-charcoal">
        <div className="section-pad max-w-7xl mx-auto py-10 flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="font-display font-bold text-2xl sm:text-3xl text-charcoal">Can't decide? Get free samples.</p>
            <p className="text-charcoal/70 mt-1">Order up to 5 shades, shipped within 24 hours.</p>
          </div>
          <button className="px-7 py-3.5 rounded-full bg-charcoal text-cream font-semibold shadow-chunky hover:translate-y-0.5 hover:shadow-chunky-sm transition-all">
            Order Free Samples
          </button>
        </div>
      </div>
    </div>
  )
}
