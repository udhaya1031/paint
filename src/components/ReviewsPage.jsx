import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  Star, Quote, ThumbsUp, Filter, ChevronDown,
  ArrowRight, Sparkles, CheckCircle2, Camera,
  Award, TrendingUp, Users, Heart, X,
  ChevronLeft, ChevronRight, ZoomIn,
} from 'lucide-react'

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */
const STATS = [
  { value: '40,000+', label: 'Happy Painters',   icon: Users  },
  { value: '4.9★',    label: 'Average Rating',   icon: Star   },
  { value: '98%',     label: 'Would Recommend',  icon: Heart  },
  { value: '120+',    label: 'Shades Reviewed',  icon: Sparkles },
]

const ALL_REVIEWS = [
  {
    id: 1,
    author: 'Asha Reddy',
    location: 'Mumbai',
    avatar: 'A',
    avatarBg: '#E5484D',
    rating: 5,
    date: 'April 2026',
    product: 'Teal Harbor',
    productId: 3,
    category: 'Interior',
    title: 'Completely transformed our living room',
    body: 'The colour match was exact down to the swatch I sent in. Coverage was so good we used half the gallons we budgeted for. One coat covered the old beige completely — honestly shocked. The matte finish hides every imperfection and the room feels so much bigger and calmer.',
    helpful: 142,
    verified: true,
    featured: true,
    tag: 'Best Seller',
  },
  {
    id: 2,
    author: 'Daniel Okafor',
    location: 'Bengaluru',
    avatar: 'D',
    avatarBg: '#177E89',
    rating: 5,
    date: 'March 2026',
    product: 'Slate Storm',
    productId: 11,
    category: 'Exterior',
    title: 'Survived a full monsoon — still perfect',
    body: 'Delivery in two days flat and the satin finish on the exterior coat has held up through a full monsoon season already. Not a single crack or peel. The grey-blue reads as dark steel in overcast light and almost blue in sunshine. Neighbours keep asking what brand we used.',
    helpful: 98,
    verified: true,
    featured: true,
    tag: null,
  },
  {
    id: 3,
    author: 'Meera Iyer',
    location: 'Chennai',
    avatar: 'M',
    avatarBg: '#F2B705',
    rating: 5,
    date: 'March 2026',
    product: 'Lavender Breeze',
    productId: 13,
    category: 'Interior',
    title: 'First-time painter — made it look easy',
    body: 'First time painting myself and the how-to guides plus the low-VOC formula made it painless. Smells barely there. The lavender is so soft and calming in our bedroom — my partner cried when she saw it. Will never use another brand.',
    helpful: 87,
    verified: true,
    featured: false,
    tag: 'New',
  },
  {
    id: 4,
    author: 'Karan Mehta',
    location: 'Delhi',
    avatar: 'K',
    avatarBg: '#6A4C93',
    rating: 5,
    date: 'February 2026',
    product: 'Midnight Navy',
    productId: 7,
    category: 'Interior',
    title: 'The most dramatic room transformation',
    body: 'Our home library went from boring magnolia to jaw-dropping navy in one weekend. Two coats, zero runs, the satin finish catches the light from the reading lamps and makes the whole room feel like a boutique hotel. Everyone who visits stops and stares.',
    helpful: 211,
    verified: true,
    featured: true,
    tag: 'Best Seller',
  },
  {
    id: 5,
    author: 'Priya Sharma',
    location: 'Pune',
    avatar: 'P',
    avatarBg: '#C9663C',
    rating: 4,
    date: 'February 2026',
    product: 'Marigold Dusk',
    productId: 1,
    category: 'Interior',
    title: 'Gorgeous warmth, took two coats near windows',
    body: 'The golden tone is exactly as the swatch promised — rich and warm without being garish. Near bright windows I needed a second coat for full evenness but the result is stunning. Our kitchen feels like a Parisian bistro now. Great customer service too when I had a question.',
    helpful: 63,
    verified: true,
    featured: false,
    tag: 'Sale',
  },
  {
    id: 6,
    author: 'Ritu Malhotra',
    location: 'Jaipur',
    avatar: 'R',
    avatarBg: '#177E89',
    rating: 5,
    date: 'January 2026',
    product: 'Sunset Terracotta',
    productId: 6,
    category: 'Exterior',
    title: 'Our bungalow is now the talk of the street',
    body: 'Painted the entire exterior of our 3-bedroom bungalow in Sunset Terracotta and the results are incredible. Rich, warm, and totally authentic to the Mediterranean inspiration. The 5-gallon packs were great value and the coverage is exceptional. Six months on and not a single sign of fading.',
    helpful: 176,
    verified: true,
    featured: true,
    tag: 'Popular',
  },
  {
    id: 7,
    author: 'Vikram Nair',
    location: 'Kochi',
    avatar: 'V',
    avatarBg: '#B87333',
    rating: 5,
    date: 'January 2026',
    product: 'Copper Spice',
    productId: 12,
    category: 'Wood & Metal',
    title: 'My furniture flipping business is booming',
    body: 'I restore and resell vintage furniture and Copper Spice has become my absolute secret weapon. The self-levelling formula gives a spray-quality finish from a brush — every buyer asks if it has been professionally spray-painted. Ordered 8 quarts this month alone.',
    helpful: 134,
    verified: true,
    featured: false,
    tag: 'Best Seller',
  },
  {
    id: 8,
    author: 'Anjali Kapoor',
    location: 'Hyderabad',
    avatar: 'A',
    avatarBg: '#C3A9D4',
    rating: 5,
    date: 'December 2025',
    product: 'Dusty Rose',
    productId: 10,
    category: 'Interior',
    title: 'Exactly the sophisticated pink I dreamed of',
    body: 'Not babyish at all — this is mature, elegant blush. Our master bedroom feels like a luxury boutique. The eggshell finish means small marks wipe right off. I ordered a sample, fell in love, and had three gallons here in two days. Cannot recommend enough.',
    helpful: 89,
    verified: true,
    featured: false,
    tag: 'New',
  },
  {
    id: 9,
    author: 'Suresh Kumar',
    location: 'Ahmedabad',
    avatar: 'S',
    avatarBg: '#2D5016',
    rating: 4,
    date: 'December 2025',
    product: 'Forest Canopy',
    productId: 9,
    category: 'Exterior',
    title: 'Garden shed completely transformed',
    body: 'My old wooden shed looked terrible. Two coats of Forest Canopy and it looks like a feature garden room. The deep hunter green is rich and moody and the gloss catches light in a beautiful way. Only reason for 4 stars is it needs 6 hours recoat time in humid weather. Result is worth it.',
    helpful: 52,
    verified: true,
    featured: false,
    tag: null,
  },
  {
    id: 10,
    author: 'Lakshmi Venkat',
    location: 'Mumbai',
    avatar: 'L',
    avatarBg: '#0066CC',
    rating: 5,
    date: 'November 2025',
    product: 'Ocean Depths',
    productId: 14,
    category: 'Interior',
    title: 'My home office is electric now',
    body: 'This cobalt blue is so vivid and energising. Since painting one wall in Ocean Depths my productivity has genuinely gone up — I think it is the colour psychology at work. Every Zoom call I get comments on the background. Dried to a beautiful satin with zero brush marks.',
    helpful: 108,
    verified: true,
    featured: true,
    tag: 'Sale',
  },
  {
    id: 11,
    author: 'Rahul Banerjee',
    location: 'Kolkata',
    avatar: 'R',
    avatarBg: '#9CC5A1',
    rating: 5,
    date: 'November 2025',
    product: 'Sage Mist',
    productId: 5,
    category: 'Interior',
    title: 'Our home office is now a sanctuary',
    body: 'Sage Mist in our work-from-home office has been a revelation. The earthy green is deeply calming and pairs beautifully with natural wood furniture. Zero VOC means no fumes while we worked from the room the very same day. The matte finish absorbs light so beautifully.',
    helpful: 74,
    verified: true,
    featured: false,
    tag: null,
  },
  {
    id: 12,
    author: 'Divya Krishnan',
    location: 'Bengaluru',
    avatar: 'D',
    avatarBg: '#E5484D',
    rating: 5,
    date: 'October 2025',
    product: 'Cherry Ember',
    productId: 2,
    category: 'Exterior',
    title: 'Our front door stops traffic',
    body: 'Applied Cherry Ember to our front door and garden gate and the results are spectacular. Bold, confident, and exactly the statement piece we were going for. Lasted through summer heat with no fading. The satin finish is also incredibly easy to wipe clean.',
    helpful: 93,
    verified: true,
    featured: false,
    tag: 'New',
  },
]

const BEFORE_AFTER = [
  {
    id: 1,
    room: 'Living Room',
    location: 'Mumbai · 3BHK Flat',
    author: 'Asha Reddy',
    product: 'Teal Harbor',
    productId: 3,
    before: 'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?q=80&w=800&auto=format&fit=crop',
    after:  'https://images.unsplash.com/photo-1567016526105-22da7c13161a?q=80&w=800&auto=format&fit=crop',
    quote: 'I could not believe it was the same room. The teal completely changed the energy.',
    rating: 5,
    avatarBg: '#E5484D',
  },
  {
    id: 2,
    room: 'Home Office',
    location: 'Bengaluru · Studio Apartment',
    author: 'Lakshmi Venkat',
    product: 'Midnight Navy',
    productId: 7,
    before: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop',
    after:  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop',
    quote: 'From dull white to dramatic navy in one weekend. My productivity tripled.',
    rating: 5,
    avatarBg: '#0066CC',
  },
  {
    id: 3,
    room: 'Exterior Facade',
    location: 'Jaipur · Bungalow',
    author: 'Ritu Malhotra',
    product: 'Sunset Terracotta',
    productId: 6,
    before: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=800&auto=format&fit=crop',
    after:  'https://images.unsplash.com/photo-1464207687429-7505649dae38?q=80&w=800&auto=format&fit=crop',
    quote: 'Neighbours stop and ask us every single week. The terracotta is just stunning.',
    rating: 5,
    avatarBg: '#177E89',
  },
  {
    id: 4,
    room: 'Bedroom',
    location: 'Pune · 2BHK Apartment',
    author: 'Priya Sharma',
    product: 'Dusty Rose',
    productId: 10,
    before: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=800&auto=format&fit=crop',
    after:  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800&auto=format&fit=crop',
    quote: 'Our bedroom went from feeling like a hospital to a luxury boutique overnight.',
    rating: 5,
    avatarBg: '#C9663C',
  },
]

const CATEGORIES = ['All', 'Interior', 'Exterior', 'Wood & Metal']
const SORT_OPTS = [
  { label: 'Most Helpful',  value: 'helpful' },
  { label: 'Most Recent',   value: 'recent' },
  { label: 'Highest Rated', value: 'rating-desc' },
  { label: 'Lowest Rated',  value: 'rating-asc' },
]
const RATING_FILTERS = [0, 5, 4, 3]

/* ─────────────────────────────────────────────
   STAR ROW UTIL
───────────────────────────────────────────── */
function Stars({ rating, size = 14, className = '' }) {
  return (
    <span className={`flex items-center gap-0.5 ${className}`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={size}
          className={i < rating ? 'text-marigold' : 'text-charcoal/20'}
          fill={i < rating ? 'currentColor' : 'none'}
        />
      ))}
    </span>
  )
}

/* ─────────────────────────────────────────────
   HERO
───────────────────────────────────────────── */
function ReviewsHero() {
  return (
    <section className="relative overflow-hidden bg-charcoal text-cream py-20 md:py-28 section-pad">
      <div className="pointer-events-none absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full bg-marigold/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 right-0 w-96 h-96 rounded-full bg-cherry/20 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 right-1/3 w-64 h-64 rounded-full bg-teal/15 blur-3xl" />
      {/* drips */}
      <div className="pointer-events-none absolute top-0 right-24 w-1.5 h-20 bg-marigold/60 rounded-b-full" />
      <div className="pointer-events-none absolute top-0 right-40 w-1 h-14 bg-cherry/50 rounded-b-full" />
      <div className="pointer-events-none absolute top-0 right-56 w-1.5 h-28 bg-teal/40 rounded-b-full" />

      <div className="relative max-w-7xl mx-auto">
        <div className="flex flex-wrap gap-2 mb-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-marigold/20 border border-marigold/40 text-marigold text-xs font-semibold uppercase tracking-wider">
            <Award size={12} /> Verified Customer Stories
          </span>
        </div>

        <h1 className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl leading-[1.05] mb-6">
          Real Rooms.{' '}
          <span className="relative inline-block">
            <span className="text-marigold">Real Results.</span>
            <svg className="absolute -bottom-2 left-0 w-full" height="12" viewBox="0 0 300 12" preserveAspectRatio="none">
              <path d="M0 8 Q75 2 150 8 T300 8" stroke="#F2B705" strokeWidth="4" fill="none" strokeLinecap="round" />
            </svg>
          </span>
        </h1>

        <p className="text-cream/70 max-w-2xl text-lg md:text-xl leading-relaxed mb-10">
          Over 40,000 painters have transformed their spaces with Huelo. Read unfiltered stories, see real before-and-after transformations, and find your next colour.
        </p>

        {/* Stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {STATS.map(({ value, label, icon: Icon }) => (
            <div key={label} className="flex flex-col gap-2 px-5 py-4 rounded-2xl bg-white/8 border border-white/12 backdrop-blur-sm">
              <Icon size={20} className="text-marigold" />
              <p className="font-display font-bold text-2xl sm:text-3xl">{value}</p>
              <p className="text-cream/50 text-xs font-medium">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   OVERALL RATING PANEL
───────────────────────────────────────────── */
function OverallRating() {
  const dist = [
    { star: 5, pct: 86 },
    { star: 4, pct: 9  },
    { star: 3, pct: 3  },
    { star: 2, pct: 1  },
    { star: 1, pct: 1  },
  ]

  return (
    <div className="rounded-3xl border-2 border-charcoal bg-white shadow-chunky p-8">
      <div className="flex flex-col sm:flex-row gap-8 items-center sm:items-start">
        {/* Big rating */}
        <div className="text-center shrink-0">
          <p className="font-display font-bold text-8xl text-charcoal leading-none">4.9</p>
          <Stars rating={5} size={22} className="justify-center mt-3" />
          <p className="text-charcoal/50 text-sm mt-2">out of 5 stars</p>
          <p className="text-charcoal/40 text-xs mt-1">Based on 40,000+ reviews</p>
        </div>

        {/* Bars */}
        <div className="flex-1 space-y-3 w-full">
          {dist.map(({ star, pct }) => (
            <div key={star} className="flex items-center gap-3">
              <div className="flex items-center gap-1 w-14 shrink-0 justify-end">
                <span className="text-sm font-semibold text-charcoal/70">{star}</span>
                <Star size={12} className="text-marigold" fill="currentColor" />
              </div>
              <div className="flex-1 h-3 rounded-full bg-charcoal/8 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-marigold to-marigold-dark transition-all duration-1000"
                  style={{ width: `${pct}%`, backgroundColor: '#F2B705' }}
                />
              </div>
              <span className="text-sm font-bold text-charcoal w-10 shrink-0">{pct}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recommendation row */}
      <div className="mt-8 grid grid-cols-3 gap-4 border-t-2 border-charcoal/10 pt-6">
        {[
          { pct: '98%', label: 'Would Recommend', icon: Heart   },
          { pct: '95%', label: 'Great Coverage',  icon: CheckCircle2 },
          { pct: '97%', label: 'True to Colour',  icon: Sparkles },
        ].map(({ pct, label, icon: Icon }) => (
          <div key={label} className="text-center">
            <Icon size={20} className="text-teal mx-auto mb-2" />
            <p className="font-display font-bold text-2xl text-charcoal">{pct}</p>
            <p className="text-xs text-charcoal/50 mt-0.5">{label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────────
   REVIEW CARD
───────────────────────────────────────────── */
function ReviewCard({ review, featured = false }) {
  const [liked, setLiked] = useState(false)

  return (
    <div className={`relative flex flex-col rounded-3xl border-2 bg-white overflow-hidden transition-all duration-200 hover:-translate-y-1 ${
      featured
        ? 'border-marigold shadow-chunky'
        : 'border-charcoal shadow-chunky-sm hover:shadow-chunky'
    }`}>
      {featured && (
        <div className="absolute top-0 left-0 right-0 h-1" style={{ background: 'linear-gradient(90deg,#F2B705,#E5484D,#177E89)' }} />
      )}

      <div className="p-7 flex flex-col flex-1 gap-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span
              className="w-11 h-11 rounded-full border-2 border-charcoal grid place-items-center font-display font-bold text-cream text-lg shrink-0"
              style={{ backgroundColor: review.avatarBg }}
            >
              {review.avatar}
            </span>
            <div>
              <p className="font-bold leading-tight">{review.author}</p>
              <p className="text-xs text-charcoal/50">{review.location} · {review.date}</p>
            </div>
          </div>
          {featured && (
            <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-marigold border-2 border-charcoal text-[10px] font-bold text-charcoal shrink-0 shadow-chunky-sm">
              <Award size={10} /> Featured
            </span>
          )}
        </div>

        {/* Stars + verified */}
        <div className="flex items-center gap-3 flex-wrap">
          <Stars rating={review.rating} size={15} />
          {review.verified && (
            <span className="flex items-center gap-1 text-[10px] font-bold text-teal">
              <CheckCircle2 size={11} fill="currentColor" /> Verified
            </span>
          )}
        </div>

        {/* Product tag */}
        <Link
          to={`/product/${review.productId}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-cherry hover:underline w-fit"
        >
          <span
            className="w-3 h-3 rounded-full border border-charcoal inline-block"
            style={{ backgroundColor:
              review.avatarBg === '#E5484D' ? '#F2B705'
              : review.avatarBg === '#177E89' ? '#177E89'
              : review.avatarBg
            }}
          />
          {review.product} · {review.category}
          <ArrowRight size={11} />
        </Link>

        {/* Quote */}
        <div>
          <Quote size={20} className="text-marigold mb-2" fill="currentColor" />
          <h3 className="font-display font-bold text-base leading-snug mb-2">{review.title}</h3>
          <p className="text-charcoal/70 text-sm leading-relaxed line-clamp-4">{review.body}</p>
        </div>

        {/* Footer */}
        <div className="mt-auto pt-4 border-t border-charcoal/10 flex items-center justify-between">
          <button
            onClick={() => setLiked(l => !l)}
            className={`flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full border-2 transition-all ${
              liked
                ? 'bg-teal text-cream border-teal'
                : 'border-charcoal/20 text-charcoal/50 hover:border-charcoal hover:text-charcoal'
            }`}
          >
            <ThumbsUp size={11} fill={liked ? 'currentColor' : 'none'} />
            Helpful ({review.helpful + (liked ? 1 : 0)})
          </button>
          {review.tag && (
            <span className="px-2.5 py-1 rounded-full bg-charcoal/8 text-charcoal/60 text-[10px] font-bold border border-charcoal/15">
              {review.tag}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────────
   BEFORE / AFTER CARD
───────────────────────────────────────────── */
function BeforeAfterCard({ item }) {
  const [view, setView] = useState('after')
  const [zoomed, setZoomed] = useState(false)

  return (
    <>
      <div className="group rounded-3xl border-2 border-charcoal bg-white overflow-hidden shadow-chunky-sm hover:shadow-chunky hover:-translate-y-1 transition-all duration-300">
        {/* Image switcher */}
        <div className="relative h-64 overflow-hidden border-b-2 border-charcoal bg-charcoal/5">
          <img
            key={view}
            src={view === 'after' ? item.after : item.before}
            alt={`${view === 'after' ? 'After' : 'Before'} — ${item.room}`}
            className="w-full h-full object-cover transition-all duration-500"
          />
          {/* Before/After toggle */}
          <div className="absolute bottom-3 left-3 flex gap-1.5">
            {['before', 'after'].map(v => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`px-3 py-1 rounded-full text-xs font-bold border-2 transition-all capitalize ${
                  view === v
                    ? 'bg-charcoal text-cream border-charcoal'
                    : 'bg-white/90 text-charcoal border-white/60 hover:border-charcoal'
                }`}
              >
                {v}
              </button>
            ))}
          </div>
          {/* Zoom button */}
          <button
            onClick={() => setZoomed(true)}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 border-2 border-charcoal grid place-items-center hover:bg-marigold transition-colors shadow-chunky-sm"
            aria-label="Zoom"
          >
            <ZoomIn size={13} />
          </button>
          {/* Room label */}
          <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-charcoal text-cream text-[10px] font-bold border border-cream/20">
            {view === 'after' ? 'After ✨' : 'Before'}
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex items-start justify-between gap-3 mb-3">
            <div>
              <h3 className="font-display font-bold text-lg leading-tight">{item.room}</h3>
              <p className="text-xs text-charcoal/50 mt-0.5">{item.location}</p>
            </div>
            <Stars rating={item.rating} size={13} />
          </div>

          <Link
            to={`/product/${item.productId}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-cherry hover:underline mb-4"
          >
            Painted with {item.product} <ArrowRight size={11} />
          </Link>

          <blockquote className="text-sm text-charcoal/70 italic leading-relaxed border-l-4 border-marigold pl-3">
            "{item.quote}"
          </blockquote>

          <div className="flex items-center gap-2 mt-4">
            <span
              className="w-7 h-7 rounded-full border-2 border-charcoal grid place-items-center font-bold text-cream text-xs"
              style={{ backgroundColor: item.avatarBg }}
            >
              {item.author[0]}
            </span>
            <span className="text-sm font-semibold text-charcoal">{item.author}</span>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {zoomed && (
        <div
          className="fixed inset-0 z-[9999] bg-charcoal/95 flex flex-col items-center justify-center gap-4 p-4"
          onClick={() => setZoomed(false)}
        >
          <div className="flex gap-3 mb-2" onClick={e => e.stopPropagation()}>
            {['before', 'after'].map(v => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`px-5 py-2 rounded-full text-sm font-bold border-2 capitalize transition-all ${
                  view === v ? 'bg-marigold text-charcoal border-marigold' : 'bg-white/10 text-cream border-white/20 hover:bg-white/20'
                }`}
              >
                {v}
              </button>
            ))}
            <button
              onClick={() => setZoomed(false)}
              className="w-10 h-10 rounded-full bg-white/10 border border-white/20 grid place-items-center text-cream hover:bg-cherry transition-colors ml-2"
            >
              <X size={16} />
            </button>
          </div>
          <img
            src={view === 'after' ? item.after : item.before}
            alt={`${item.room} — ${view}`}
            className="max-w-3xl w-full max-h-[75vh] rounded-2xl border-4 border-white/20 object-cover"
            onClick={e => e.stopPropagation()}
          />
          <p className="text-cream/60 text-sm">{item.room} — {item.author}</p>
        </div>
      )}
    </>
  )
}

/* ─────────────────────────────────────────────
   BEFORE / AFTER SECTION
───────────────────────────────────────────── */
function BeforeAfterSection() {
  return (
    <section className="section-pad max-w-7xl mx-auto py-16 md:py-20">
      <div className="flex flex-wrap items-end justify-between gap-5 mb-10">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-charcoal/50 mb-2 flex items-center gap-2">
            <Camera size={14} /> Before & After
          </p>
          <h2 className="font-display font-bold text-4xl sm:text-5xl">See the difference</h2>
          <p className="text-charcoal/60 mt-3 max-w-lg">
            Toggle between before and after to see how Huelo paint transforms real spaces. Click to zoom in.
          </p>
        </div>
        <span className="flex items-center gap-2 text-sm font-semibold text-charcoal/50 px-4 py-2 rounded-full border-2 border-charcoal/15">
          <Camera size={15} /> Real customer photos
        </span>
      </div>

      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {BEFORE_AFTER.map(item => (
          <BeforeAfterCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   FEATURED MARQUEE STRIP
───────────────────────────────────────────── */
function MarqueeStrip() {
  const snippets = [
    'Teal Harbor ★★★★★',
    'Midnight Navy ★★★★★',
    '"Transformed our home"',
    'Zero-VOC · Zero Regrets',
    'Sunset Terracotta ★★★★★',
    'Copper Spice ★★★★★',
    '"Survived a full monsoon"',
    '40,000+ Happy Painters',
    'Lavender Breeze ★★★★★',
    'Ocean Depths ★★★★★',
    '"Stopped traffic"',
    'Free samples · Next-day delivery',
  ]

  return (
    <div className="border-y-2 border-charcoal bg-marigold overflow-hidden py-4">
      <div className="flex gap-8 animate-marquee whitespace-nowrap">
        {[...snippets, ...snippets].map((s, i) => (
          <span key={i} className="flex items-center gap-3 text-sm font-bold text-charcoal shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-charcoal/40 shrink-0" />
            {s}
          </span>
        ))}
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────────
   REVIEW GRID + FILTERS
───────────────────────────────────────────── */
function ReviewsGrid() {
  const [category, setCategory] = useState('All')
  const [sort, setSort]         = useState('helpful')
  const [minRating, setMinRating] = useState(0)
  const [showAll, setShowAll]   = useState(false)
  const PAGE = 6

  const filtered = useMemo(() => {
    let list = ALL_REVIEWS
    if (category !== 'All') list = list.filter(r => r.category === category)
    if (minRating > 0)      list = list.filter(r => r.rating === minRating)
    switch (sort) {
      case 'helpful':      list = [...list].sort((a, b) => b.helpful - a.helpful);  break
      case 'recent':       list = [...list].sort((a, b) => b.id - a.id);            break
      case 'rating-desc':  list = [...list].sort((a, b) => b.rating - a.rating);    break
      case 'rating-asc':   list = [...list].sort((a, b) => a.rating - b.rating);    break
      default: break
    }
    return list
  }, [category, sort, minRating])

  const visible = showAll ? filtered : filtered.slice(0, PAGE)

  return (
    <section className="bg-charcoal/[0.03] border-y-2 border-charcoal/10 py-16 md:py-20">
      <div className="section-pad max-w-7xl mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-5 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-charcoal/50 mb-2">All Reviews</p>
            <h2 className="font-display font-bold text-4xl sm:text-5xl">What painters say</h2>
          </div>
          <Link
            to="/collections/paints"
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-charcoal text-cream font-semibold text-sm border-2 border-charcoal shadow-chunky-sm hover:bg-cherry hover:border-cherry transition-all"
          >
            <Star size={14} fill="currentColor" className="text-marigold" /> Write a Review
          </Link>
        </div>

        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-3 mb-8 p-4 rounded-2xl bg-white border-2 border-charcoal/15 shadow-chunky-sm">
          {/* Category pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(c => (
              <button key={c} onClick={() => setCategory(c)}
                className={`px-4 py-2 rounded-full text-sm font-semibold border-2 transition-all ${
                  category === c
                    ? 'bg-charcoal text-cream border-charcoal shadow-chunky-sm'
                    : 'bg-cream border-charcoal/20 hover:border-charcoal'
                }`}>
                {c}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 ml-auto flex-wrap">
            {/* Star filter */}
            <div className="flex items-center gap-1.5 border-2 border-charcoal/15 rounded-full px-3 py-1.5 bg-cream">
              {RATING_FILTERS.map(r => (
                <button key={r} onClick={() => setMinRating(minRating === r ? 0 : r)}
                  className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full transition-all ${
                    minRating === r ? 'bg-marigold text-charcoal' : 'text-charcoal/50 hover:text-charcoal'
                  }`}>
                  {r === 0 ? 'All' : <><Star size={11} fill="currentColor" className="text-marigold" />{r}★</>}
                </button>
              ))}
            </div>

            {/* Sort */}
            <div className="relative">
              <Filter size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal/40 pointer-events-none" />
              <select value={sort} onChange={e => setSort(e.target.value)}
                className="pl-8 pr-8 py-2 rounded-full border-2 border-charcoal/20 bg-cream text-sm font-semibold focus:outline-none focus:border-charcoal appearance-none cursor-pointer">
                {SORT_OPTS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
              <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal/40 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Count */}
        <p className="text-sm text-charcoal/50 mb-6">
          Showing <strong className="text-charcoal">{Math.min(visible.length, filtered.length)}</strong> of <strong className="text-charcoal">{filtered.length}</strong> reviews
        </p>

        {/* Featured row */}
        {category === 'All' && sort === 'helpful' && minRating === 0 && (
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-widest text-charcoal/40 mb-4 flex items-center gap-2">
              <Award size={13} /> Featured Reviews
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {ALL_REVIEWS.filter(r => r.featured).slice(0, 3).map(r => (
                <ReviewCard key={r.id} review={r} featured />
              ))}
            </div>
            <div className="h-px bg-charcoal/10 my-8" />
            <p className="text-xs font-bold uppercase tracking-widest text-charcoal/40 mb-4">All Reviews</p>
          </div>
        )}

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visible.filter(r => !(category === 'All' && sort === 'helpful' && minRating === 0 && r.featured)).map(r => (
            <ReviewCard key={r.id} review={r} />
          ))}
        </div>

        {/* Load more */}
        {!showAll && filtered.length > PAGE && (
          <div className="text-center mt-10">
            <button
              onClick={() => setShowAll(true)}
              className="px-8 py-4 rounded-full border-2 border-charcoal bg-white font-semibold shadow-chunky hover:bg-charcoal hover:text-cream transition-all"
            >
              Load {filtered.length - PAGE} more reviews
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   PRODUCT HIGHLIGHTS (mini)
───────────────────────────────────────────── */
function TopRatedProducts() {
  const products = [
    { name: 'Teal Harbor',    swatch: '#177E89', reviews: 427, rating: 5.0, id: 3  },
    { name: 'Midnight Navy',  swatch: '#1B2A4A', reviews: 356, rating: 4.9, id: 7  },
    { name: 'Marigold Dusk',  swatch: '#F2B705', reviews: 312, rating: 4.9, id: 1  },
    { name: 'Copper Spice',   swatch: '#B87333', reviews: 247, rating: 4.9, id: 12 },
    { name: 'Ocean Depths',   swatch: '#0066CC', reviews: 289, rating: 4.8, id: 14 },
    { name: 'Cherry Ember',   swatch: '#E5484D', reviews: 198, rating: 4.8, id: 2  },
  ]

  return (
    <section className="section-pad max-w-7xl mx-auto py-16">
      <div className="text-center mb-10">
        <p className="text-xs font-bold uppercase tracking-widest text-charcoal/50 mb-2 flex items-center justify-center gap-2">
          <TrendingUp size={14} /> Most Reviewed
        </p>
        <h2 className="font-display font-bold text-4xl sm:text-5xl">Top-rated shades</h2>
        <p className="text-charcoal/60 mt-3">The paints customers love most — ranked by verified reviews.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map((p, i) => (
          <Link
            key={p.id}
            to={`/product/${p.id}`}
            className="group flex items-center gap-4 p-5 rounded-2xl border-2 border-charcoal/20 bg-white hover:border-charcoal hover:shadow-chunky-sm hover:-translate-y-0.5 transition-all duration-200"
          >
            <span className="text-2xl font-display font-bold text-charcoal/20 w-8 shrink-0">
              #{i + 1}
            </span>
            <div
              className="w-14 h-14 rounded-2xl border-2 border-charcoal shrink-0 shadow-chunky-sm group-hover:scale-110 transition-transform"
              style={{ backgroundColor: p.swatch }}
            />
            <div className="flex-1 min-w-0">
              <p className="font-display font-bold leading-tight truncate">{p.name}</p>
              <Stars rating={p.rating} size={12} className="mt-1" />
              <p className="text-xs text-charcoal/50 mt-0.5">{p.reviews.toLocaleString()} reviews</p>
            </div>
            <ArrowRight size={16} className="text-charcoal/30 group-hover:text-cherry group-hover:translate-x-1 transition-all shrink-0" />
          </Link>
        ))}
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   WRITE A REVIEW CTA
───────────────────────────────────────────── */
function WriteReviewCta() {
  return (
    <section className="bg-charcoal text-cream py-16 md:py-20 section-pad">
      <div className="max-w-7xl mx-auto">
        <div className="rounded-3xl border-2 border-cream/20 bg-white/5 p-10 md:p-14 flex flex-wrap items-center justify-between gap-8">
          <div className="pointer-events-none absolute -z-10 inset-0 rounded-3xl overflow-hidden">
            <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-marigold/15 blur-3xl" />
            <div className="absolute -bottom-10 right-0 w-56 h-56 rounded-full bg-cherry/15 blur-3xl" />
          </div>
          <div className="relative">
            <p className="text-xs font-bold uppercase tracking-widest text-marigold mb-3">Share Your Story</p>
            <h2 className="font-display font-bold text-4xl sm:text-5xl leading-tight mb-4">
              Painted with Huelo?<br />
              <span className="text-marigold">We want to hear.</span>
            </h2>
            <p className="text-cream/65 max-w-md leading-relaxed">
              Share your transformation story, upload before-and-after photos, and earn 200 Huelo points towards your next order.
            </p>
            <div className="flex flex-wrap gap-4 mt-6 text-sm text-cream/60">
              {['Earn 200 points', 'Share your photos', 'Help other painters'].map(b => (
                <span key={b} className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-teal" /> {b}
                </span>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-3 shrink-0">
            <Link
              to="/collections/paints"
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-marigold text-charcoal font-display font-bold border-2 border-cream/30 shadow-chunky hover:translate-y-0.5 hover:shadow-chunky-sm transition-all"
            >
              <Star size={16} fill="currentColor" /> Write a Review
            </Link>
            <Link
              to="/collections/paints"
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/10 text-cream font-semibold border-2 border-cream/20 hover:bg-white/20 transition-all"
            >
              Browse Products <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   MAIN PAGE
───────────────────────────────────────────── */
export default function ReviewsPage() {
  return (
    <div className="bg-cream min-h-screen overflow-x-hidden">
      <ReviewsHero />
      <MarqueeStrip />

      {/* Rating overview + featured reviews side-by-side */}
      <section className="section-pad max-w-7xl mx-auto py-16 md:py-20">
        <div className="grid lg:grid-cols-[480px_1fr] gap-10 items-start">
          <div className="lg:sticky lg:top-24">
            <p className="text-xs font-bold uppercase tracking-widest text-charcoal/50 mb-3">Overall Rating</p>
            <h2 className="font-display font-bold text-4xl sm:text-5xl mb-6">By the numbers</h2>
            <OverallRating />
          </div>
          <div className="flex flex-col gap-5">
            <p className="text-xs font-bold uppercase tracking-widest text-charcoal/50 flex items-center gap-2">
              <Award size={13} /> Top Reviews
            </p>
            {ALL_REVIEWS.filter(r => r.featured).slice(0, 4).map(r => (
              <ReviewCard key={r.id} review={r} featured />
            ))}
          </div>
        </div>
      </section>

      <BeforeAfterSection />
      <ReviewsGrid />
      <TopRatedProducts />
      <WriteReviewCta />
    </div>
  )
}
