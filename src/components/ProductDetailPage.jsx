import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import {
  Star, Heart, ShoppingCart, Plus, Minus, CheckCircle2,
  ArrowLeft, Truck, ShieldCheck, RefreshCw, Sparkles,
  Droplets, ChevronRight, ThumbsUp, Quote, Share2,
  ZoomIn, Package, Ruler, Clock, Wind,
} from 'lucide-react'
import { ALL_PRODUCTS } from '../data/products'

/* ─────────────────────────────────────────────
   STAR RATING DISPLAY
───────────────────────────────────────────── */
function StarRow({ rating, size = 16, className = '' }) {
  return (
    <span className={`flex items-center gap-0.5 ${className}`}>
      {Array.from({ length: 5 }).map((_, i) => {
        const filled = i < Math.floor(rating)
        const half   = !filled && i < rating
        return (
          <Star
            key={i}
            size={size}
            className={filled || half ? 'text-marigold' : 'text-charcoal/20'}
            fill={filled ? 'currentColor' : half ? 'url(#half)' : 'none'}
          />
        )
      })}
    </span>
  )
}

/* ─────────────────────────────────────────────
   RATING BREAKDOWN
───────────────────────────────────────────── */
function RatingBreakdown({ reviewList, rating }) {
  const dist = [5, 4, 3, 2, 1].map(s => ({
    star: s,
    count: reviewList.filter(r => r.rating === s).length,
  }))
  const total = reviewList.length

  return (
    <div className="flex flex-col sm:flex-row gap-8 items-start">
      {/* big number */}
      <div className="text-center shrink-0">
        <p className="font-display font-bold text-7xl text-charcoal leading-none">{rating.toFixed(1)}</p>
        <StarRow rating={rating} size={18} className="justify-center mt-2" />
        <p className="text-sm text-charcoal/50 mt-1">{total} reviews</p>
      </div>

      {/* bars */}
      <div className="flex-1 space-y-2 w-full">
        {dist.map(({ star, count }) => {
          const pct = total ? Math.round((count / total) * 100) : 0
          return (
            <div key={star} className="flex items-center gap-3">
              <span className="text-sm font-semibold w-4 text-right text-charcoal/70">{star}</span>
              <Star size={13} className="text-marigold shrink-0" fill="currentColor" />
              <div className="flex-1 h-2.5 rounded-full bg-charcoal/10 overflow-hidden">
                <div
                  className="h-full rounded-full bg-marigold transition-all duration-700"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className="text-xs text-charcoal/50 w-8 shrink-0">{pct}%</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────────
   REVIEW CARD
───────────────────────────────────────────── */
function ReviewCard({ review }) {
  const [helpedMe, setHelpedMe] = useState(false)

  return (
    <div className="rounded-3xl border-2 border-charcoal bg-white p-7 shadow-chunky-sm hover:shadow-chunky transition-all duration-200">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex items-center gap-3">
          <span
            className="w-11 h-11 rounded-full border-2 border-charcoal grid place-items-center font-display font-bold text-cream text-lg shrink-0"
            style={{ backgroundColor: review.avatarColor }}
          >
            {review.avatar}
          </span>
          <div>
            <p className="font-semibold leading-tight">{review.author}</p>
            <p className="text-xs text-charcoal/50">{review.date}</p>
          </div>
        </div>
        <div className="flex gap-0.5 shrink-0">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} size={14}
              className={i < review.rating ? 'text-marigold' : 'text-charcoal/20'}
              fill={i < review.rating ? 'currentColor' : 'none'}
            />
          ))}
        </div>
      </div>

      <Quote size={22} className="text-marigold mb-3" fill="currentColor" />
      <h4 className="font-display font-bold text-base mb-2">{review.title}</h4>
      <p className="text-charcoal/70 text-sm leading-relaxed mb-5">{review.body}</p>

      <button
        onClick={() => setHelpedMe(h => !h)}
        className={`flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full border-2 transition-all ${
          helpedMe
            ? 'bg-teal text-cream border-teal'
            : 'border-charcoal/20 hover:border-charcoal text-charcoal/60 hover:text-charcoal'
        }`}
      >
        <ThumbsUp size={12} fill={helpedMe ? 'currentColor' : 'none'} />
        Helpful ({review.helpful + (helpedMe ? 1 : 0)})
      </button>
    </div>
  )
}

/* ─────────────────────────────────────────────
   RELATED PRODUCT MINI-CARD
───────────────────────────────────────────── */
function RelatedCard({ product }) {
  const [wished, setWished] = useState(false)
  return (
    <Link
      to={`/product/${product.id}`}
      className="group block rounded-3xl border-2 border-charcoal bg-white overflow-hidden shadow-chunky-sm hover:shadow-chunky hover:-translate-y-1.5 transition-all duration-200"
    >
      <div className="relative h-44 overflow-hidden border-b-2 border-charcoal">
        <img src={product.img} alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
        {product.tag && (
          <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-cherry text-cream text-[10px] font-bold border border-charcoal">
            {product.tag}
          </span>
        )}
        {product.badge && (
          <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-marigold text-charcoal text-[10px] font-bold border border-charcoal">
            {product.badge}
          </span>
        )}
        <button
          onClick={e => { e.preventDefault(); setWished(w => !w) }}
          className={`absolute bottom-2 right-2 w-8 h-8 rounded-full border-2 border-charcoal grid place-items-center transition-all ${wished ? 'bg-cherry text-cream' : 'bg-white/90 hover:bg-cherry/20'}`}
        >
          <Heart size={13} fill={wished ? 'currentColor' : 'none'} />
        </button>
      </div>
      <div className="p-4">
        <div className="flex items-center gap-2 mb-1">
          <span className="w-3.5 h-3.5 rounded-full border-2 border-charcoal" style={{ backgroundColor: product.swatch }} />
          <span className="text-xs text-charcoal/55 font-medium">{product.category} · {product.finish}</span>
        </div>
        <h3 className="font-display font-bold leading-tight">{product.name}</h3>
        <div className="flex items-center justify-between mt-2">
          <StarRow rating={product.rating} size={11} />
          <span className="font-bold text-base">${product.price}</span>
        </div>
      </div>
    </Link>
  )
}

/* ─────────────────────────────────────────────
   BREADCRUMB
───────────────────────────────────────────── */
function Breadcrumb({ product }) {
  return (
    <nav aria-label="Breadcrumb" className="section-pad max-w-7xl mx-auto py-5 flex items-center gap-2 text-sm text-charcoal/55 flex-wrap">
      <Link to="/" className="hover:text-cherry transition-colors font-medium">Home</Link>
      <ChevronRight size={14} className="shrink-0" />
      <Link to="/collections/paints" className="hover:text-cherry transition-colors font-medium">Collections</Link>
      <ChevronRight size={14} className="shrink-0" />
      <span className="text-charcoal/40 font-medium">{product.category}</span>
      <ChevronRight size={14} className="shrink-0" />
      <span className="text-charcoal font-semibold truncate">{product.name}</span>
    </nav>
  )
}

/* ─────────────────────────────────────────────
   IMAGE GALLERY
───────────────────────────────────────────── */
function ImageGallery({ gallery, name, swatch }) {
  const [active, setActive] = useState(0)
  const [zoomed, setZoomed] = useState(false)

  return (
    <div className="flex flex-col gap-4">
      {/* Main image */}
      <div
        className="relative rounded-3xl border-2 border-charcoal overflow-hidden shadow-chunky cursor-zoom-in group"
        onClick={() => setZoomed(true)}
      >
        <img
          key={active}
          src={gallery[active]}
          alt={`${name} view ${active + 1}`}
          className="w-full h-80 md:h-[480px] object-cover group-hover:scale-105 transition-transform duration-700"
        />
        {/* swatch pill overlay */}
        <div className="absolute bottom-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/90 border-2 border-charcoal shadow-chunky-sm backdrop-blur">
          <span className="w-4 h-4 rounded-full border-2 border-charcoal" style={{ backgroundColor: swatch }} />
          <span className="text-xs font-semibold">{name}</span>
        </div>
        <button
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 border-2 border-charcoal grid place-items-center shadow-chunky-sm hover:bg-marigold transition-colors"
          aria-label="Zoom image"
        >
          <ZoomIn size={15} />
        </button>
      </div>

      {/* Thumbnails */}
      <div className="grid grid-cols-4 gap-3">
        {gallery.map((src, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`rounded-2xl border-2 overflow-hidden transition-all duration-200 ${
              i === active
                ? 'border-charcoal shadow-chunky-sm scale-105'
                : 'border-charcoal/20 hover:border-charcoal opacity-60 hover:opacity-100'
            }`}
          >
            <img src={src} alt={`Thumbnail ${i + 1}`} className="w-full h-20 object-cover" />
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {zoomed && (
        <div
          className="fixed inset-0 z-[9999] bg-charcoal/90 flex items-center justify-center p-4 cursor-zoom-out"
          onClick={() => setZoomed(false)}
        >
          <img
            src={gallery[active]}
            alt={name}
            className="max-w-full max-h-[90vh] rounded-2xl border-4 border-white shadow-2xl object-contain"
          />
        </div>
      )}
    </div>
  )
}

/* ─────────────────────────────────────────────
   SPEC ROW
───────────────────────────────────────────── */
function SpecRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-4 py-4 border-b border-charcoal/10 last:border-0">
      <div className="w-9 h-9 rounded-xl bg-charcoal/5 border border-charcoal/10 grid place-items-center shrink-0">
        <Icon size={16} className="text-charcoal/60" />
      </div>
      <div className="flex-1 flex items-center justify-between">
        <span className="text-sm text-charcoal/55 font-medium">{label}</span>
        <span className="text-sm font-bold text-charcoal">{value}</span>
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────────
   FINISH BADGE
───────────────────────────────────────────── */
const FINISH_GLOSS = {
  Matte: 5, Flat: 2, Eggshell: 18, Satin: 30, 'Semi-Gloss': 55, Gloss: 78,
}

function FinishMeter({ finish }) {
  const pct = FINISH_GLOSS[finish] ?? 20
  return (
    <div>
      <div className="flex justify-between text-xs font-semibold text-charcoal/50 mb-1.5">
        <span>Flat</span><span>Eggshell</span><span>Satin</span><span>Gloss</span>
      </div>
      <div className="relative h-3 rounded-full bg-charcoal/10 overflow-hidden border border-charcoal/15">
        <div
          className="absolute left-0 top-0 h-full rounded-full bg-gradient-to-r from-charcoal/40 to-charcoal transition-all duration-700"
          style={{ width: `${pct}%` }}
        />
      </div>
      <p className="text-xs text-charcoal/50 mt-1 text-right">{finish} finish · ~{pct}% gloss</p>
    </div>
  )
}

/* ─────────────────────────────────────────────
   COVERAGE CARD
───────────────────────────────────────────── */
function CoverageCard({ coverage, coats }) {
  return (
    <div className="rounded-2xl border-2 border-charcoal bg-charcoal text-cream p-5 shadow-chunky-sm">
      <div className="flex items-center gap-2 mb-3">
        <Ruler size={18} className="text-marigold" />
        <span className="font-display font-bold">Coverage</span>
      </div>
      <p className="text-3xl font-display font-bold text-marigold">{coverage}</p>
      <p className="text-cream/60 text-sm mt-1">{coats} coat{coats.includes('–') ? 's' : ''} recommended</p>
    </div>
  )
}

/* ─────────────────────────────────────────────
   ADD TO CART PANEL
───────────────────────────────────────────── */
function PurchasePanel({ product }) {
  const [qty, setQty]               = useState(1)
  const [selectedSize, setSize]     = useState(product.sizes.find(s => s.label === product.size) || product.sizes[2])
  const [selectedFinish, setFinish] = useState(product.finish)
  const [selectedVariant, setVariant] = useState(product.colorVariants[0])
  const [wished, setWished]         = useState(false)
  const [cartState, setCartState]   = useState('idle')  // idle | adding | added

  const unitPrice  = selectedSize.price
  const totalPrice = (unitPrice * qty).toFixed(2)
  const discount   = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : null

  const handleAddToCart = () => {
    setCartState('adding')
    setTimeout(() => {
      setCartState('added')
      setTimeout(() => setCartState('idle'), 2200)
    }, 600)
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div>
        <div className="flex flex-wrap items-center gap-2 mb-3">
          {product.badge && (
            <span className="px-3 py-1 rounded-full bg-marigold border-2 border-charcoal text-charcoal text-xs font-bold shadow-chunky-sm">
              {product.badge}
            </span>
          )}
          {product.tag && (
            <span className="px-3 py-1 rounded-full bg-cherry border-2 border-charcoal text-cream text-xs font-bold shadow-chunky-sm">
              {product.tag} {discount && `· ${discount}% OFF`}
            </span>
          )}
          {!product.inStock && (
            <span className="px-3 py-1 rounded-full bg-charcoal/10 border-2 border-charcoal text-charcoal text-xs font-bold">
              OUT OF STOCK
            </span>
          )}
        </div>

        <h1 className="font-display font-bold text-4xl sm:text-5xl leading-tight">{product.name}</h1>

        <div className="flex items-center gap-3 mt-3 flex-wrap">
          <StarRow rating={product.rating} size={16} />
          <span className="font-bold text-charcoal">{product.rating.toFixed(1)}</span>
          <span className="text-charcoal/40">·</span>
          <span className="text-sm text-charcoal/60">{product.reviews} verified reviews</span>
        </div>
      </div>

      {/* Price */}
      <div className="flex items-baseline gap-3 pb-6 border-b-2 border-charcoal/10">
        <span className="font-display font-bold text-4xl text-charcoal">${totalPrice}</span>
        {product.oldPrice && (
          <span className="text-xl text-charcoal/40 line-through">${(product.oldPrice * qty).toFixed(2)}</span>
        )}
        {product.oldPrice && (
          <span className="px-2 py-0.5 rounded-full bg-cherry/10 border border-cherry/30 text-cherry text-sm font-bold">
            Save ${((product.oldPrice - unitPrice) * qty).toFixed(2)}
          </span>
        )}
      </div>

      {/* Color variant */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs font-bold uppercase tracking-widest text-charcoal/50">Colour</p>
          <span className="text-sm font-semibold text-charcoal">{selectedVariant.name}</span>
        </div>
        <div className="flex flex-wrap gap-3">
          {product.colorVariants.map(v => (
            <button
              key={v.name}
              onClick={() => setVariant(v)}
              title={v.name}
              className={`w-10 h-10 rounded-full border-4 transition-all duration-200 ${
                selectedVariant.name === v.name
                  ? 'border-charcoal scale-110 shadow-chunky-sm'
                  : 'border-white hover:border-charcoal/40 hover:scale-105'
              }`}
              style={{ backgroundColor: v.hex }}
            />
          ))}
        </div>
      </div>

      {/* Finish */}
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-charcoal/50 mb-3">Finish</p>
        <div className="flex flex-wrap gap-2">
          {product.finishOptions.map(f => (
            <button
              key={f}
              onClick={() => setFinish(f)}
              className={`px-4 py-2 rounded-full border-2 text-sm font-semibold transition-all ${
                selectedFinish === f
                  ? 'bg-charcoal text-cream border-charcoal shadow-chunky-sm'
                  : 'bg-white border-charcoal/20 hover:border-charcoal'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="mt-4">
          <FinishMeter finish={selectedFinish} />
        </div>
      </div>

      {/* Size */}
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-charcoal/50 mb-3">Size</p>
        <div className="grid grid-cols-2 gap-2">
          {product.sizes.map(s => (
            <button
              key={s.label}
              onClick={() => setSize(s)}
              className={`flex items-center justify-between px-4 py-3 rounded-2xl border-2 text-sm font-semibold transition-all ${
                selectedSize.label === s.label
                  ? 'bg-charcoal text-cream border-charcoal shadow-chunky-sm'
                  : 'bg-white border-charcoal/20 hover:border-charcoal'
              }`}
            >
              <span>{s.label}</span>
              <span className={selectedSize.label === s.label ? 'text-marigold' : 'text-charcoal/50'}>${s.price}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Quantity */}
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-charcoal/50 mb-3">Quantity</p>
        <div className="flex items-center gap-4">
          <div className="flex items-center border-2 border-charcoal rounded-full overflow-hidden shadow-chunky-sm">
            <button
              onClick={() => setQty(q => Math.max(1, q - 1))}
              className="w-11 h-11 grid place-items-center hover:bg-charcoal hover:text-cream transition-colors"
              aria-label="Decrease"
            >
              <Minus size={16} />
            </button>
            <span className="w-10 text-center font-display font-bold text-lg">{qty}</span>
            <button
              onClick={() => setQty(q => Math.min(20, q + 1))}
              className="w-11 h-11 grid place-items-center hover:bg-charcoal hover:text-cream transition-colors"
              aria-label="Increase"
            >
              <Plus size={16} />
            </button>
          </div>
          <p className="text-sm text-charcoal/50">
            Covers ~{qty * parseInt(product.coverage)} sq ft total
          </p>
        </div>
      </div>

      {/* CTA buttons */}
      <div className="flex flex-col gap-3 pt-2">
        <button
          onClick={handleAddToCart}
          disabled={!product.inStock || cartState === 'adding'}
          className={`w-full flex items-center justify-center gap-3 py-4 rounded-full border-2 border-charcoal font-display font-bold text-base shadow-chunky hover:translate-y-0.5 hover:shadow-chunky-sm transition-all duration-200 ${
            cartState === 'added'
              ? 'bg-teal text-cream border-teal'
              : cartState === 'adding'
              ? 'bg-charcoal/60 text-cream cursor-wait'
              : !product.inStock
              ? 'bg-charcoal/20 text-charcoal/40 cursor-not-allowed shadow-none hover:translate-y-0'
              : 'bg-charcoal text-cream hover:bg-cherry'
          }`}
        >
          {cartState === 'added' ? (
            <><CheckCircle2 size={20} /> Added to Cart!</>
          ) : cartState === 'adding' ? (
            <><span className="w-5 h-5 rounded-full border-2 border-cream border-t-transparent animate-spin" />Adding…</>
          ) : (
            <><ShoppingCart size={20} /> {product.inStock ? 'Add to Cart' : 'Out of Stock'}</>
          )}
        </button>

        <div className="flex gap-3">
          <button
            onClick={() => setWished(w => !w)}
            className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-full border-2 border-charcoal font-semibold text-sm transition-all ${
              wished ? 'bg-cherry text-cream border-cherry shadow-chunky-sm' : 'bg-white hover:bg-cherry/10'
            }`}
          >
            <Heart size={16} fill={wished ? 'currentColor' : 'none'} />
            {wished ? 'Saved' : 'Wishlist'}
          </button>
          <button className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-full border-2 border-charcoal bg-white font-semibold text-sm hover:bg-charcoal/5 transition-all">
            <Share2 size={16} />
            Share
          </button>
        </div>
      </div>

      {/* Trust badges */}
      <div className="grid grid-cols-3 gap-3 pt-2">
        {[
          { icon: Truck,       label: 'Next-Day', sub: 'Delivery'   },
          { icon: ShieldCheck, label: '10-Year',  sub: 'Warranty'   },
          { icon: RefreshCw,   label: '30-Day',   sub: 'Returns'    },
        ].map(({ icon: Icon, label, sub }) => (
          <div key={label} className="flex flex-col items-center gap-1 rounded-2xl border-2 border-charcoal/10 bg-charcoal/3 p-3 text-center">
            <Icon size={18} className="text-teal" />
            <p className="font-bold text-xs">{label}</p>
            <p className="text-[10px] text-charcoal/50">{sub}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────────
   FEATURES LIST
───────────────────────────────────────────── */
function FeatureList({ features }) {
  return (
    <div className="flex flex-wrap gap-2">
      {features.map(f => (
        <span key={f} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border-2 border-charcoal bg-white text-sm font-semibold shadow-chunky-sm">
          <CheckCircle2 size={13} className="text-teal" /> {f}
        </span>
      ))}
    </div>
  )
}

/* ─────────────────────────────────────────────
   TECHNICAL SPECS PANEL
───────────────────────────────────────────── */
function SpecsPanel({ product }) {
  const [tab, setTab] = useState('details')
  const tabs = ['details', 'specs', 'how-to']

  return (
    <div className="rounded-3xl border-2 border-charcoal overflow-hidden shadow-chunky">
      {/* Tab nav */}
      <div className="flex border-b-2 border-charcoal">
        {tabs.map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 py-4 text-sm font-bold capitalize transition-colors ${
              tab === t
                ? 'bg-charcoal text-cream'
                : 'bg-white hover:bg-charcoal/5 text-charcoal'
            }`}
          >
            {t === 'how-to' ? 'How to Use' : t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      <div className="bg-white p-7">
        {tab === 'details' && (
          <div className="space-y-5">
            <p className="text-charcoal/75 leading-relaxed text-[15px]">{product.description}</p>
            <div className="mt-6">
              <p className="text-xs font-bold uppercase tracking-widest text-charcoal/50 mb-4">Key Features</p>
              <FeatureList features={product.features} />
            </div>
          </div>
        )}

        {tab === 'specs' && (
          <div>
            <div className="mb-6">
              <p className="text-xs font-bold uppercase tracking-widest text-charcoal/50 mb-4">Finish Profile</p>
              <FinishMeter finish={product.finish} />
            </div>
            <SpecRow icon={Package}     label="Category"       value={product.category} />
            <SpecRow icon={Droplets}    label="Finish"         value={product.finish} />
            <SpecRow icon={Ruler}       label="Coverage"       value={product.coverage} />
            <SpecRow icon={Clock}       label="Dry Time"       value={product.dryTime} />
            <SpecRow icon={RefreshCw}   label="Recoat Time"    value={product.recoatTime} />
            <SpecRow icon={Wind}        label="VOC Level"      value={product.voc} />
            <SpecRow icon={Sparkles}    label="Sheen"          value={product.sheen} />
            <SpecRow icon={CheckCircle2} label="Coats Needed"  value={product.coats} />
          </div>
        )}

        {tab === 'how-to' && (
          <ol className="space-y-5">
            {[
              { step: '1', title: 'Prepare the surface', body: 'Clean the wall thoroughly — remove dirt, grease, and loose paint. Fill any holes with filler and allow to dry. Sand smooth.' },
              { step: '2', title: 'Apply primer (if needed)', body: 'On new plaster, bare wood, or heavily stained surfaces, apply one coat of Huelo Universal Primer. Allow to dry fully.' },
              { step: '3', title: 'Stir the paint', body: 'Stir gently before use. Do not shake. For best results, open the tin 15 minutes before painting to allow the paint to reach room temperature.' },
              { step: '4', title: 'Apply first coat', body: `Work in sections using a quality roller or brush. Apply evenly with light pressure. Allow to dry for ${product.dryTime} before second coat.` },
              { step: '5', title: 'Apply second coat', body: `After ${product.recoatTime} recoat time, apply a second coat for full depth and coverage. Allow 24 hours before washing or heavy use.` },
              { step: '6', title: 'Clean up', body: 'Clean brushes and rollers with warm soapy water immediately after use. Seal remaining paint tightly and store upright in a cool, dry place.' },
            ].map(({ step, title, body }) => (
              <li key={step} className="flex gap-4">
                <span className="w-8 h-8 rounded-full bg-charcoal text-cream font-display font-bold grid place-items-center text-sm shrink-0">
                  {step}
                </span>
                <div>
                  <p className="font-bold mb-1">{title}</p>
                  <p className="text-sm text-charcoal/65 leading-relaxed">{body}</p>
                </div>
              </li>
            ))}
          </ol>
        )}
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────────
   MAIN PAGE
───────────────────────────────────────────── */
export default function ProductDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const product = ALL_PRODUCTS.find(p => p.id === parseInt(id))

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [id])

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-6 section-pad">
        <div className="w-24 h-24 rounded-full bg-charcoal/5 grid place-items-center">
          <Package size={40} className="text-charcoal/30" />
        </div>
        <h2 className="font-display font-bold text-3xl">Product not found</h2>
        <p className="text-charcoal/50">The paint you are looking for does not exist in our catalogue.</p>
        <Link to="/collections/paints"
          className="px-7 py-3 rounded-full bg-cherry text-cream font-semibold border-2 border-charcoal shadow-chunky-sm hover:translate-y-0.5 hover:shadow-none transition-all">
          Browse Collections
        </Link>
      </div>
    )
  }

  const related = product.relatedIds
    .map(rid => ALL_PRODUCTS.find(p => p.id === rid))
    .filter(Boolean)
    .slice(0, 4)

  const ratingDist = {
    5: product.reviewList.filter(r => r.rating === 5).length,
    4: product.reviewList.filter(r => r.rating === 4).length,
  }

  return (
    <div className="bg-cream min-h-screen">
      {/* Breadcrumb */}
      <Breadcrumb product={product} />

      {/* Back button */}
      <div className="section-pad max-w-7xl mx-auto pb-4">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm font-semibold text-charcoal/60 hover:text-charcoal transition-colors"
        >
          <ArrowLeft size={16} /> Back
        </button>
      </div>

      {/* ── Main Grid ─────────────────────────── */}
      <div className="section-pad max-w-7xl mx-auto pb-12">
        <div className="grid lg:grid-cols-2 gap-12 xl:gap-16">
          {/* Left — Gallery */}
          <div className="flex flex-col gap-8">
            <ImageGallery gallery={product.gallery} name={product.name} swatch={product.swatch} />

            {/* Coverage card */}
            <CoverageCard coverage={product.coverage} coats={product.coats} />

            {/* Feature chips */}
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-charcoal/50 mb-3">Key Features</p>
              <FeatureList features={product.features} />
            </div>
          </div>

          {/* Right — Purchase panel */}
          <div className="lg:sticky lg:top-24 h-fit">
            <PurchasePanel product={product} />
          </div>
        </div>
      </div>

      {/* ── Tabs: Details / Specs / How-to ─── */}
      <div className="section-pad max-w-7xl mx-auto pb-16">
        <SpecsPanel product={product} />
      </div>

      {/* ── Reviews ───────────────────────────── */}
      <div className="bg-charcoal/[0.03] border-y-2 border-charcoal/10">
        <div className="section-pad max-w-7xl mx-auto py-16">
          {/* Reviews header */}
          <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-charcoal/50 mb-2">Customer Reviews</p>
              <h2 className="font-display font-bold text-4xl">
                What painters say
              </h2>
            </div>
            <button className="flex items-center gap-2 px-6 py-3 rounded-full bg-charcoal text-cream border-2 border-charcoal font-semibold text-sm shadow-chunky-sm hover:bg-cherry hover:border-cherry transition-all">
              <Star size={15} fill="currentColor" className="text-marigold" />
              Write a Review
            </button>
          </div>

          {/* Rating overview */}
          <div className="rounded-3xl border-2 border-charcoal bg-white p-8 shadow-chunky-sm mb-10">
            <RatingBreakdown reviewList={product.reviewList} rating={product.rating} />
          </div>

          {/* Review cards */}
          <div className="grid sm:grid-cols-2 gap-6">
            {product.reviewList.map(r => (
              <ReviewCard key={r.id} review={r} />
            ))}
          </div>

          {product.reviews > product.reviewList.length && (
            <div className="text-center mt-10">
              <button className="px-8 py-3.5 rounded-full border-2 border-charcoal bg-white font-semibold shadow-chunky-sm hover:bg-charcoal hover:text-cream transition-all">
                Load more reviews ({product.reviews - product.reviewList.length} remaining)
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ── Related Products ───────────────────── */}
      {related.length > 0 && (
        <div className="section-pad max-w-7xl mx-auto py-16">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-charcoal/50 mb-2">You Might Also Like</p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl">Related Paints</h2>
            </div>
            <Link
              to="/collections/paints"
              className="flex items-center gap-2 text-sm font-semibold text-cherry hover:underline whitespace-nowrap"
            >
              View all <ChevronRight size={15} />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map(p => <RelatedCard key={p.id} product={p} />)}
          </div>
        </div>
      )}

      {/* ── Sample CTA strip ─────────────────── */}
      <div className="bg-marigold border-y-2 border-charcoal">
        <div className="section-pad max-w-7xl mx-auto py-12 flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="font-display font-bold text-3xl text-charcoal">Not 100% sure? Order a sample.</p>
            <p className="text-charcoal/70 mt-1">8 oz samples ship next day — see the true colour on your wall before you commit.</p>
          </div>
          <button className="px-7 py-3.5 rounded-full bg-charcoal text-cream font-semibold border-2 border-charcoal shadow-chunky hover:translate-y-0.5 hover:shadow-chunky-sm transition-all">
            Order a Sample — $6
          </button>
        </div>
      </div>
    </div>
  )
}
