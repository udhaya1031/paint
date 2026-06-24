import { useState, useMemo, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  Search, X, Star, Heart, ShoppingCart, CheckCircle2,
  ChevronDown, ChevronUp, SlidersHorizontal, ArrowRight,
  Filter, Grid3x3, List, Package, Sparkles, Zap,
  LayoutGrid, Tag, Home, Maximize2, Droplets, Leaf,
  ShieldCheck, Award, TrendingUp,
} from 'lucide-react'

/* ─────────────────────────────────────────────
   INTERIOR PAINT CATALOGUE  (24 products)
───────────────────────────────────────────── */
const INTERIOR_PRODUCTS = [
  {
    id: 'ip-01', name: 'Teal Harbor',
    brand: 'Huelo Signature', finish: 'Satin',
    swatch: '#177E89', swatchName: 'Deep Teal',
    colorFamily: 'Blues & Teals',
    price: 4500, originalPrice: null,
    coverage: 140, unit: 'per 4L tin',
    rating: 5.0, reviews: 427,
    stock: 'In Stock', tag: 'Top Rated', featured: true, isNew: false,
    img: 'https://images.unsplash.com/photo-1567016526105-22da7c13161a?q=80&w=700&auto=format&fit=crop',
    desc: 'A rich, deep teal that transforms any room into a serene retreat. Zero-VOC satin formula with one-coat coverage.',
    features: ['Zero-VOC', '1-Coat Coverage', 'Washable'],
    roomSuggestion: 'Living Room, Bedroom',
  },
  {
    id: 'ip-02', name: 'Midnight Navy',
    brand: 'Huelo Signature', finish: 'Eggshell',
    swatch: '#1B2A4A', swatchName: 'Deep Navy',
    colorFamily: 'Blues & Teals',
    price: 4600, originalPrice: null,
    coverage: 130, unit: 'per 4L tin',
    rating: 4.9, reviews: 356,
    stock: 'In Stock', tag: 'Best Seller', featured: true, isNew: false,
    img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=700&auto=format&fit=crop',
    desc: 'Dramatic deep navy that turns walls into a statement. Durable eggshell finish resists marks and wipes clean.',
    features: ['Mould Resistant', 'Easy Clean', 'Low Odour'],
    roomSuggestion: 'Study, Dining Room',
  },
  {
    id: 'ip-03', name: 'Marigold Dusk',
    brand: 'Huelo Signature', finish: 'Matte',
    swatch: '#F2B705', swatchName: 'Golden Yellow',
    colorFamily: 'Yellows & Golds',
    price: 4200, originalPrice: 5200,
    coverage: 145, unit: 'per 4L tin',
    rating: 4.9, reviews: 312,
    stock: 'In Stock', tag: 'Sale', featured: true, isNew: false,
    img: 'https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?q=80&w=700&auto=format&fit=crop',
    desc: 'Warm golden yellow that fills a room with natural energy. Ultra-flat matte hides wall imperfections beautifully.',
    features: ['Zero-VOC', 'Smooth Matte', 'Fade Resistant'],
    roomSuggestion: 'Kitchen, Hallway',
  },
  {
    id: 'ip-04', name: 'Sage Mist',
    brand: 'EcoShield', finish: 'Matte',
    swatch: '#9CC5A1', swatchName: 'Soft Sage',
    colorFamily: 'Greens',
    price: 3900, originalPrice: null,
    coverage: 150, unit: 'per 4L tin',
    rating: 4.6, reviews: 143,
    stock: 'In Stock', tag: null, featured: false, isNew: false,
    img: 'https://images.unsplash.com/photo-1567016376408-0226e4d0c1ea?q=80&w=700&auto=format&fit=crop',
    desc: 'Calming earthy sage green for biophilic interiors. Plant-derived binders, certified zero-VOC.',
    features: ['Zero-VOC', 'Eco Certified', 'Calming'],
    roomSuggestion: 'Bedroom, Office',
  },
  {
    id: 'ip-05', name: 'Lavender Breeze',
    brand: 'Artisan Select', finish: 'Eggshell',
    swatch: '#C3A9D4', swatchName: 'Soft Lavender',
    colorFamily: 'Purples & Lavenders',
    price: 4100, originalPrice: null,
    coverage: 135, unit: 'per 4L tin',
    rating: 4.7, reviews: 201,
    stock: 'Low Stock', tag: 'New', featured: false, isNew: true,
    img: 'https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=700&auto=format&fit=crop',
    desc: 'A soft, muted lavender that creates an instantly calming atmosphere. Subtle eggshell sheen catches candlelight perfectly.',
    features: ['Low-VOC', 'Scrubbable', 'Colour Accurate'],
    roomSuggestion: 'Bedroom, Nursery',
  },
  {
    id: 'ip-06', name: 'Ivory Cloud',
    brand: 'Artisan Select', finish: 'Flat',
    swatch: '#F5F0E8', swatchName: 'Warm White',
    colorFamily: 'Whites & Neutrals',
    price: 3800, originalPrice: null,
    coverage: 160, unit: 'per 4L tin',
    rating: 4.5, reviews: 189,
    stock: 'In Stock', tag: null, featured: false, isNew: false,
    img: 'https://images.unsplash.com/photo-1588854337221-4cf9fa96059c?q=80&w=700&auto=format&fit=crop',
    desc: 'Timeless warm white with the finest flat finish. The perfect neutral for ceilings and feature walls alike.',
    features: ['Ceiling Grade', 'Ultra Flat', 'Zero-VOC'],
    roomSuggestion: 'Any Room, Ceiling',
  },
  {
    id: 'ip-07', name: 'Dusty Rose',
    brand: 'Huelo Signature', finish: 'Eggshell',
    swatch: '#D4A0A0', swatchName: 'Muted Blush',
    colorFamily: 'Pinks & Reds',
    price: 4300, originalPrice: null,
    coverage: 138, unit: 'per 4L tin',
    rating: 4.8, reviews: 178,
    stock: 'In Stock', tag: 'New', featured: false, isNew: true,
    img: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=700&auto=format&fit=crop',
    desc: 'Sophisticated blush pink — not babyish, deeply elegant. Marks wipe off effortlessly from the eggshell finish.',
    features: ['Easy Clean', 'Low-VOC', 'True Colour'],
    roomSuggestion: 'Master Bedroom, Dressing Room',
  },
  {
    id: 'ip-08', name: 'Ocean Depths',
    brand: 'Artisan Select', finish: 'Satin',
    swatch: '#0066CC', swatchName: 'Cobalt Blue',
    colorFamily: 'Blues & Teals',
    price: 4400, originalPrice: 5000,
    coverage: 132, unit: 'per 4L tin',
    rating: 4.8, reviews: 289,
    stock: 'In Stock', tag: 'Sale', featured: true, isNew: false,
    img: 'https://images.unsplash.com/photo-1560184897-ae75f418493e?q=80&w=700&auto=format&fit=crop',
    desc: 'Electric cobalt blue that energises any workspace. Vivid pigment, zero brush marks, luminous satin finish.',
    features: ['High Pigment', 'Zero Brush Marks', 'Washable'],
    roomSuggestion: 'Home Office, Accent Wall',
  },
  {
    id: 'ip-09', name: 'Terracotta Bloom',
    brand: 'EcoShield', finish: 'Matte',
    swatch: '#C9663C', swatchName: 'Warm Terracotta',
    colorFamily: 'Oranges & Terracottas',
    price: 4050, originalPrice: null,
    coverage: 142, unit: 'per 4L tin',
    rating: 4.7, reviews: 134,
    stock: 'In Stock', tag: null, featured: false, isNew: true,
    img: 'https://images.unsplash.com/photo-1631889993959-41b4e9c6e3c5?q=80&w=700&auto=format&fit=crop',
    desc: 'Earthy terracotta that brings Mediterranean warmth indoors. Perfect with natural textures and gold accents.',
    features: ['Eco Certified', 'Zero-VOC', 'Fade Proof'],
    roomSuggestion: 'Living Room, Kitchen',
  },
  {
    id: 'ip-10', name: 'Forest Floor',
    brand: 'EcoShield', finish: 'Matte',
    swatch: '#2D5016', swatchName: 'Deep Hunter Green',
    colorFamily: 'Greens',
    price: 4150, originalPrice: null,
    coverage: 138, unit: 'per 4L tin',
    rating: 4.6, reviews: 97,
    stock: 'In Stock', tag: null, featured: false, isNew: false,
    img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?q=80&w=700&auto=format&fit=crop',
    desc: 'Moody deep hunter green straight from an enchanted forest. Dramatic without being oppressive, stunning with brass hardware.',
    features: ['Zero-VOC', 'Deep Matte', 'Eco Certified'],
    roomSuggestion: 'Study, Dining Room',
  },
  {
    id: 'ip-11', name: 'Warm Charcoal',
    brand: 'Huelo Signature', finish: 'Eggshell',
    swatch: '#3D3B38', swatchName: 'Warm Charcoal',
    colorFamily: 'Greys & Charcoals',
    price: 4350, originalPrice: null,
    coverage: 136, unit: 'per 4L tin',
    rating: 4.8, reviews: 241,
    stock: 'In Stock', tag: 'Best Seller', featured: true, isNew: false,
    img: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=700&auto=format&fit=crop',
    desc: 'A warm-toned charcoal that reads differently depending on the light — steel grey by day, almost black by evening.',
    features: ['Premium Pigment', 'Scrubbable', 'Colour Shifting'],
    roomSuggestion: 'Bedroom, Living Room',
  },
  {
    id: 'ip-12', name: 'Chalk White',
    brand: 'Artisan Select', finish: 'Flat',
    swatch: '#FAF7F2', swatchName: 'Pure Chalk',
    colorFamily: 'Whites & Neutrals',
    price: 3600, originalPrice: null,
    coverage: 165, unit: 'per 4L tin',
    rating: 4.4, reviews: 156,
    stock: 'In Stock', tag: null, featured: false, isNew: false,
    img: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=700&auto=format&fit=crop',
    desc: 'Clean, crisp chalk white with a velvety flat finish that bounces light beautifully. The classic choice for any interior.',
    features: ['Zero-VOC', 'High Coverage', 'Ceiling Grade'],
    roomSuggestion: 'Any Room',
  },
  {
    id: 'ip-13', name: 'Plum Dusk',
    brand: 'Huelo Signature', finish: 'Satin',
    swatch: '#6A4C93', swatchName: 'Deep Plum',
    colorFamily: 'Purples & Lavenders',
    price: 4550, originalPrice: null,
    coverage: 130, unit: 'per 4L tin',
    rating: 4.7, reviews: 118,
    stock: 'Low Stock', tag: 'New', featured: false, isNew: true,
    img: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?q=80&w=700&auto=format&fit=crop',
    desc: 'Lush deep plum — regal, dramatic, and utterly unexpected. Creates an intimate, jewel-box feeling in any room.',
    features: ['High Pigment', 'Satin Sheen', 'True Colour'],
    roomSuggestion: 'Bedroom, Powder Room',
  },
  {
    id: 'ip-14', name: 'Warm Sand',
    brand: 'Artisan Select', finish: 'Eggshell',
    swatch: '#C8A882', swatchName: 'Sandy Beige',
    colorFamily: 'Whites & Neutrals',
    price: 3950, originalPrice: null,
    coverage: 148, unit: 'per 4L tin',
    rating: 4.5, reviews: 203,
    stock: 'In Stock', tag: null, featured: false, isNew: false,
    img: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=700&auto=format&fit=crop',
    desc: 'A versatile warm sand beige that works beautifully with both warm and cool accent colours. Timeless and sophisticated.',
    features: ['Versatile', 'Low-VOC', 'Easy Apply'],
    roomSuggestion: 'Living Room, Hallway',
  },
  {
    id: 'ip-15', name: 'Blush Petal',
    brand: 'EcoShield', finish: 'Matte',
    swatch: '#F4C2C2', swatchName: 'Pale Blush',
    colorFamily: 'Pinks & Reds',
    price: 3850, originalPrice: null,
    coverage: 150, unit: 'per 4L tin',
    rating: 4.6, reviews: 89,
    stock: 'In Stock', tag: null, featured: false, isNew: true,
    img: 'https://images.unsplash.com/photo-1560448075-bb485b1f8578?q=80&w=700&auto=format&fit=crop',
    desc: 'The softest, most delicate blush — barely-there pink that adds warmth without shouting. Faultless matte finish.',
    features: ['Eco Certified', 'Zero-VOC', 'Ultra Soft'],
    roomSuggestion: 'Nursery, Bedroom',
  },
  {
    id: 'ip-16', name: 'Steel Blue',
    brand: 'Artisan Select', finish: 'Semi-Gloss',
    swatch: '#5C7A8C', swatchName: 'Muted Steel Blue',
    colorFamily: 'Blues & Teals',
    price: 4250, originalPrice: null,
    coverage: 128, unit: 'per 4L tin',
    rating: 4.7, reviews: 162,
    stock: 'In Stock', tag: null, featured: false, isNew: false,
    img: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?q=80&w=700&auto=format&fit=crop',
    desc: 'A composed, muted steel blue that pairs beautifully with white trim and natural wood floors. Semi-gloss for easy cleaning.',
    features: ['Scrubbable', 'Semi-Gloss', 'Easy Clean'],
    roomSuggestion: 'Bathroom, Kitchen',
  },
  {
    id: 'ip-17', name: 'Lemon Zest',
    brand: 'EcoShield', finish: 'Matte',
    swatch: '#F5D76E', swatchName: 'Soft Lemon',
    colorFamily: 'Yellows & Golds',
    price: 3700, originalPrice: null,
    coverage: 155, unit: 'per 4L tin',
    rating: 4.4, reviews: 76,
    stock: 'In Stock', tag: null, featured: false, isNew: false,
    img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?q=80&w=700&auto=format&fit=crop',
    desc: 'Cheerful soft lemon — bright enough to invigorate without overwhelming. Perfect for compact spaces and north-facing rooms.',
    features: ['Mood Lifting', 'Eco Certified', 'Zero-VOC'],
    roomSuggestion: 'Kitchen, Nursery',
  },
  {
    id: 'ip-18', name: 'Mushroom Grey',
    brand: 'Artisan Select', finish: 'Eggshell',
    swatch: '#9E9589', swatchName: 'Warm Mushroom',
    colorFamily: 'Greys & Charcoals',
    price: 4000, originalPrice: null,
    coverage: 144, unit: 'per 4L tin',
    rating: 4.6, reviews: 211,
    stock: 'In Stock', tag: null, featured: false, isNew: false,
    img: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=700&auto=format&fit=crop',
    desc: 'The warm, greige alternative to cool grey. Mushroom picks up warm undertones that make spaces feel immediately cosy.',
    features: ['Warm Tone', 'Versatile', 'Low-VOC'],
    roomSuggestion: 'Living Room, Bedroom',
  },
  {
    id: 'ip-19', name: 'Mint Breeze',
    brand: 'EcoShield', finish: 'Matte',
    swatch: '#A8D8B9', swatchName: 'Fresh Mint',
    colorFamily: 'Greens',
    price: 3900, originalPrice: null,
    coverage: 150, unit: 'per 4L tin',
    rating: 4.5, reviews: 108,
    stock: 'In Stock', tag: 'New', featured: false, isNew: true,
    img: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=700&auto=format&fit=crop',
    desc: 'Light and airy mint green that brings spring indoors all year round. Pairs beautifully with white and natural rattan.',
    features: ['Zero-VOC', 'Eco Certified', 'Fresh Tone'],
    roomSuggestion: 'Bathroom, Kitchen',
  },
  {
    id: 'ip-20', name: 'Deep Slate',
    brand: 'Huelo Signature', finish: 'Matte',
    swatch: '#4A5568', swatchName: 'Cool Slate',
    colorFamily: 'Greys & Charcoals',
    price: 4400, originalPrice: 5100,
    coverage: 136, unit: 'per 4L tin',
    rating: 4.8, reviews: 194,
    stock: 'In Stock', tag: 'Sale', featured: false, isNew: false,
    img: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=700&auto=format&fit=crop',
    desc: 'A cool, composed slate that feels architectural and modern. Absorbs light for a truly cinematic matte finish.',
    features: ['Deep Matte', 'Premium Pigment', 'Zero-VOC'],
    roomSuggestion: 'Bedroom, Living Room',
  },
  {
    id: 'ip-21', name: 'Cherry Blossom',
    brand: 'Huelo Signature', finish: 'Eggshell',
    swatch: '#E8B4B8', swatchName: 'Soft Coral Pink',
    colorFamily: 'Pinks & Reds',
    price: 4200, originalPrice: null,
    coverage: 140, unit: 'per 4L tin',
    rating: 4.7, reviews: 142,
    stock: 'In Stock', tag: null, featured: false, isNew: true,
    img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=700&auto=format&fit=crop',
    desc: 'Soft coral pink inspired by spring blossoms. Creates a gentle, romantic atmosphere that feels both modern and timeless.',
    features: ['True Colour', 'Low-VOC', 'Scrubbable'],
    roomSuggestion: 'Bedroom, Living Room',
  },
  {
    id: 'ip-22', name: 'Burnt Amber',
    brand: 'Artisan Select', finish: 'Satin',
    swatch: '#B87333', swatchName: 'Warm Amber',
    colorFamily: 'Oranges & Terracottas',
    price: 4350, originalPrice: null,
    coverage: 134, unit: 'per 4L tin',
    rating: 4.6, reviews: 87,
    stock: 'In Stock', tag: null, featured: false, isNew: false,
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=700&auto=format&fit=crop',
    desc: 'Rich, warm amber with a luxurious satin sheen that catches light beautifully. Perfect for creating a cosy, enveloping atmosphere.',
    features: ['Warm Tone', 'Satin Sheen', 'Premium Pigment'],
    roomSuggestion: 'Dining Room, Study',
  },
  {
    id: 'ip-23', name: 'Glacier White',
    brand: 'Huelo Signature', finish: 'Semi-Gloss',
    swatch: '#F0F4F8', swatchName: 'Cool White',
    colorFamily: 'Whites & Neutrals',
    price: 4000, originalPrice: null,
    coverage: 155, unit: 'per 4L tin',
    rating: 4.5, reviews: 178,
    stock: 'In Stock', tag: null, featured: false, isNew: false,
    img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=700&auto=format&fit=crop',
    desc: 'Crisp cool white with a subtle blue undertone — the perfect backdrop for contemporary interiors. Semi-gloss for easy maintenance.',
    features: ['Easy Clean', 'Semi-Gloss', 'Modern White'],
    roomSuggestion: 'Kitchen, Bathroom',
  },
  {
    id: 'ip-24', name: 'Merlot Velvet',
    brand: 'Huelo Signature', finish: 'Satin',
    swatch: '#722F37', swatchName: 'Deep Wine Red',
    colorFamily: 'Pinks & Reds',
    price: 4700, originalPrice: null,
    coverage: 128, unit: 'per 4L tin',
    rating: 4.9, reviews: 163,
    stock: 'Low Stock', tag: 'Popular', featured: true, isNew: false,
    img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?q=80&w=700&auto=format&fit=crop',
    desc: 'Deep, sumptuous wine red with a velvety satin finish. Utterly dramatic — perfect for accent walls, studies, and dining rooms.',
    features: ['High Pigment', 'Velvet Satin', 'Premium'],
    roomSuggestion: 'Dining Room, Study',
  },
]

/* ─────────────────────────────────────────────
   FILTER CONFIG
───────────────────────────────────────────── */
const BRANDS       = ['Huelo Signature', 'Artisan Select', 'EcoShield']
const FINISHES     = ['Matte', 'Flat', 'Eggshell', 'Satin', 'Semi-Gloss']
const COLOR_FAMILIES = [
  { name: 'Blues & Teals',          swatch: '#177E89' },
  { name: 'Greens',                 swatch: '#9CC5A1' },
  { name: 'Yellows & Golds',        swatch: '#F2B705' },
  { name: 'Pinks & Reds',           swatch: '#D4A0A0' },
  { name: 'Purples & Lavenders',    swatch: '#6A4C93' },
  { name: 'Oranges & Terracottas',  swatch: '#C9663C' },
  { name: 'Greys & Charcoals',      swatch: '#4A5568' },
  { name: 'Whites & Neutrals',      swatch: '#F5F0E8' },
]
const SORT_OPTIONS = [
  { label: 'Featured',         value: 'featured'    },
  { label: 'Best Rated',       value: 'rating'      },
  { label: 'Most Reviewed',    value: 'reviews'     },
  { label: 'Price: Low–High',  value: 'price-asc'   },
  { label: 'Price: High–Low',  value: 'price-desc'  },
  { label: 'New Arrivals',     value: 'new'         },
]
const TAG_STYLES = {
  'Sale':        'bg-cherry text-cream',
  'New':         'bg-teal text-cream',
  'Best Seller': 'bg-charcoal text-cream',
  'Top Rated':   'bg-marigold text-charcoal',
  'Popular':     'bg-plum text-cream',
}
const STOCK_DOT = {
  'In Stock':  'bg-teal',
  'Low Stock': 'bg-marigold',
  'Out of Stock': 'bg-cherry',
}
const STOCK_TEXT = {
  'In Stock':  'text-teal',
  'Low Stock': 'text-marigold',
  'Out of Stock': 'text-cherry',
}

/* ─────────────────────────────────────────────
   UTILITY — STAR RATING
───────────────────────────────────────────── */
function Stars({ rating, size = 13 }) {
  return (
    <span className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={size}
          className={i < Math.round(rating) ? 'text-marigold' : 'text-charcoal/20'}
          fill="currentColor"
        />
      ))}
    </span>
  )
}

/* ─────────────────────────────────────────────
   PRODUCT CARD — GRID
───────────────────────────────────────────── */
function ProductCard({ p }) {
  const [liked, setLiked]   = useState(false)
  const [added, setAdded]   = useState(false)
  const [imgErr, setImgErr] = useState(false)

  const handleAdd = () => { setAdded(true); setTimeout(() => setAdded(false), 1600) }
  const discount = p.originalPrice
    ? Math.round((1 - p.price / p.originalPrice) * 100)
    : null

  return (
    <article className="group relative flex flex-col rounded-3xl border-2 border-charcoal bg-white overflow-hidden shadow-chunky-sm hover:shadow-chunky hover:-translate-y-2 transition-all duration-300">

      {/* ── Image ── */}
      <div className="relative h-56 overflow-hidden border-b-2 border-charcoal bg-charcoal/5">
        {imgErr ? (
          <div className="w-full h-full flex items-center justify-center" style={{ backgroundColor: p.swatch }}>
            <span className="text-white/50 text-5xl font-display font-bold">{p.name[0]}</span>
          </div>
        ) : (
          <img
            src={p.img} alt={p.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={() => setImgErr(true)}
          />
        )}

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Discount badge */}
        {discount && (
          <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-cherry text-cream text-[10px] font-bold border border-cream/30 shadow-chunky-sm">
            -{discount}% OFF
          </div>
        )}

        {/* Tag */}
        {p.tag && !discount && (
          <div className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold border border-cream/30 shadow-chunky-sm ${TAG_STYLES[p.tag]}`}>
            {p.tag}
          </div>
        )}
        {p.isNew && (
          <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-teal text-cream text-[10px] font-bold border border-cream/30 shadow-chunky-sm">
            New Arrival
          </div>
        )}

        {/* Wishlist */}
        <button
          onClick={() => setLiked(l => !l)}
          aria-label="Wishlist"
          className={`absolute top-3 right-3 w-9 h-9 rounded-full border-2 border-charcoal grid place-items-center transition-all shadow-chunky-sm ${liked ? 'bg-cherry text-cream border-cherry' : 'bg-white/90 hover:bg-cherry/10'}`}
        >
          <Heart size={14} fill={liked ? 'currentColor' : 'none'} />
        </button>

        {/* Colour swatch + name pill */}
        <div className="absolute bottom-3 left-3 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="w-6 h-6 rounded-full border-2 border-white shadow-chunky-sm shrink-0" style={{ backgroundColor: p.swatch }} />
          <span className="px-2.5 py-1 rounded-full bg-charcoal/80 backdrop-blur text-cream text-[10px] font-semibold">{p.swatchName}</span>
        </div>
      </div>

      {/* ── Body ── */}
      <div className="flex flex-col flex-1 p-5 gap-3">

        {/* Brand / Category */}
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-widest text-charcoal/40">{p.brand}</span>
          <span className="text-[10px] text-charcoal/40">{p.colorFamily}</span>
        </div>

        {/* Name */}
        <h3 className="font-display font-bold text-base leading-snug">{p.name}</h3>

        {/* Colour swatch row */}
        <div className="flex items-center gap-2">
          <span className="w-5 h-5 rounded-full border-2 border-charcoal shadow-chunky-sm shrink-0" style={{ backgroundColor: p.swatch }} />
          <span className="text-xs text-charcoal/55 font-medium">{p.swatchName}</span>
        </div>

        {/* Finish pill */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-charcoal/6 border border-charcoal/12 text-[11px] font-semibold text-charcoal/65">
            <Droplets size={10} /> {p.finish}
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-charcoal/6 border border-charcoal/12 text-[11px] font-semibold text-charcoal/65">
            <Maximize2 size={10} /> {p.coverage} m²/4L
          </span>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <Stars rating={p.rating} />
          <span className="text-xs font-bold text-charcoal">{p.rating.toFixed(1)}</span>
          <span className="text-xs text-charcoal/40">({p.reviews.toLocaleString()})</span>
        </div>

        {/* Room suggestion */}
        <p className="text-[11px] text-charcoal/45 flex items-center gap-1">
          <Home size={10} /> {p.roomSuggestion}
        </p>

        {/* Stock */}
        <span className={`flex items-center gap-1.5 text-xs font-semibold ${STOCK_TEXT[p.stock]}`}>
          <span className={`w-2 h-2 rounded-full ${STOCK_DOT[p.stock]}`} />
          {p.stock}
        </span>

        {/* Price + CTA */}
        <div className="mt-auto pt-3 border-t border-charcoal/10 flex items-end justify-between gap-3">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-display font-bold text-xl text-charcoal">₹{p.price.toLocaleString()}</span>
              {p.originalPrice && (
                <span className="text-sm text-charcoal/40 line-through">₹{p.originalPrice.toLocaleString()}</span>
              )}
            </div>
            <p className="text-[10px] text-charcoal/40 mt-0.5">{p.unit}</p>
          </div>
          <button
            id={`add-${p.id}`}
            onClick={handleAdd}
            className={`flex items-center gap-1.5 px-4 py-2.5 rounded-full border-2 text-xs font-bold transition-all duration-200 shrink-0 ${
              added
                ? 'bg-teal text-cream border-teal shadow-chunky-sm'
                : 'bg-charcoal text-cream border-charcoal hover:bg-cherry hover:border-cherry shadow-chunky-sm hover:shadow-chunky'
            }`}
          >
            {added ? <><CheckCircle2 size={13} /> Added!</> : <><ShoppingCart size={13} /> Add</>}
          </button>
        </div>
      </div>
    </article>
  )
}

/* ─────────────────────────────────────────────
   PRODUCT ROW — LIST VIEW
───────────────────────────────────────────── */
function ProductRow({ p }) {
  const [liked, setLiked]   = useState(false)
  const [added, setAdded]   = useState(false)
  const [imgErr, setImgErr] = useState(false)
  const handleAdd = () => { setAdded(true); setTimeout(() => setAdded(false), 1600) }

  return (
    <article className="group flex items-center gap-5 rounded-2xl border-2 border-charcoal bg-white p-4 shadow-chunky-sm hover:shadow-chunky hover:-translate-y-0.5 transition-all duration-200">
      {/* Thumb */}
      <div className="relative w-28 h-28 shrink-0 rounded-2xl border-2 border-charcoal overflow-hidden bg-charcoal/5">
        {imgErr ? (
          <div className="w-full h-full flex items-center justify-center" style={{ backgroundColor: p.swatch }}>
            <span className="text-white/60 text-3xl font-display font-bold">{p.name[0]}</span>
          </div>
        ) : (
          <img src={p.img} alt={p.name} onError={() => setImgErr(true)}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
        )}
        {p.tag && (
          <span className={`absolute top-1 left-1 px-1.5 py-0.5 rounded text-[9px] font-bold ${TAG_STYLES[p.tag] || ''}`}>{p.tag}</span>
        )}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0 grid gap-1.5">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-widest text-charcoal/40">{p.brand}</span>
          <span className="w-1 h-1 rounded-full bg-charcoal/20" />
          <span className="text-[10px] text-charcoal/40">{p.colorFamily}</span>
        </div>
        <h3 className="font-display font-bold text-base truncate">{p.name}</h3>
        <p className="text-xs text-charcoal/55 truncate max-w-sm">{p.desc}</p>
        <div className="flex items-center gap-3 flex-wrap">
          <Stars rating={p.rating} size={11} />
          <span className="text-xs font-bold text-charcoal">{p.rating.toFixed(1)}</span>
          <span className="text-xs text-charcoal/40">({p.reviews})</span>
          <span className="px-2 py-0.5 rounded-full border border-charcoal/15 text-[10px] font-semibold text-charcoal/55">{p.finish}</span>
          <span className="px-2 py-0.5 rounded-full border border-charcoal/15 text-[10px] font-semibold text-charcoal/55">{p.coverage} m²/4L</span>
          <span className={`flex items-center gap-1 text-xs font-semibold ${STOCK_TEXT[p.stock]}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${STOCK_DOT[p.stock]}`} />
            {p.stock}
          </span>
        </div>
        <p className="text-[11px] text-charcoal/40 flex items-center gap-1"><Home size={10} /> {p.roomSuggestion}</p>
      </div>

      {/* Swatch */}
      <div className="shrink-0 hidden sm:flex flex-col items-center gap-1.5">
        <span className="w-10 h-10 rounded-full border-2 border-charcoal shadow-chunky-sm" style={{ backgroundColor: p.swatch }} />
        <span className="text-[9px] text-charcoal/40 font-medium text-center w-12 leading-tight">{p.swatchName}</span>
      </div>

      {/* Price + actions */}
      <div className="shrink-0 flex flex-col items-end gap-2">
        <div className="text-right">
          <p className="font-display font-bold text-lg">₹{p.price.toLocaleString()}</p>
          {p.originalPrice && <p className="text-xs text-charcoal/40 line-through">₹{p.originalPrice.toLocaleString()}</p>}
          <p className="text-[10px] text-charcoal/35 mt-0.5">{p.unit}</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setLiked(l => !l)} className={`w-8 h-8 rounded-full border-2 grid place-items-center transition-all ${liked ? 'bg-cherry text-cream border-cherry' : 'border-charcoal/25 hover:border-cherry/50'}`}>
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
function FilterSection({ title, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="border-b border-charcoal/10 pb-5 mb-5 last:border-none last:mb-0 last:pb-0">
      <button onClick={() => setOpen(o => !o)} className="flex items-center justify-between w-full mb-4 group">
        <span className="text-xs font-bold uppercase tracking-widest text-charcoal/55 group-hover:text-charcoal transition-colors">{title}</span>
        {open ? <ChevronUp size={13} className="text-charcoal/35" /> : <ChevronDown size={13} className="text-charcoal/35" />}
      </button>
      {open && <div className="animate-fadeIn">{children}</div>}
    </div>
  )
}

/* ─────────────────────────────────────────────
   FILTER SIDEBAR
───────────────────────────────────────────── */
function FilterSidebar({ filters, setFilters, onClose }) {
  const activeCount = filters.brands.length + filters.finishes.length + filters.colorFamilies.length + (filters.inStockOnly ? 1 : 0)

  const toggleMulti = (key, val) =>
    setFilters(f => ({ ...f, [key]: f[key].includes(val) ? f[key].filter(v => v !== val) : [...f[key], val] }))

  const clearAll = () => setFilters({ brands: [], finishes: [], colorFamilies: [], minPrice: 0, maxPrice: 5000, inStockOnly: false })

  return (
    <aside className="w-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={16} />
          <span className="font-display font-bold text-base">Filters</span>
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

      {/* Colour Family */}
      <FilterSection title="Colour Family">
        <div className="grid grid-cols-4 gap-2">
          {COLOR_FAMILIES.map(({ name, swatch }) => {
            const active = filters.colorFamilies.includes(name)
            return (
              <button
                key={name}
                title={name}
                onClick={() => toggleMulti('colorFamilies', name)}
                className={`relative flex flex-col items-center gap-1.5 p-2 rounded-xl border-2 transition-all ${active ? 'border-charcoal shadow-chunky-sm' : 'border-transparent hover:border-charcoal/30'}`}
              >
                <span
                  className={`w-9 h-9 rounded-full border-2 border-charcoal shadow-chunky-sm transition-transform ${active ? 'scale-110' : ''}`}
                  style={{ backgroundColor: swatch }}
                />
                {active && (
                  <span className="absolute top-1 right-1 w-3.5 h-3.5 rounded-full bg-charcoal border-2 border-white grid place-items-center">
                    <CheckCircle2 size={9} className="text-cream" />
                  </span>
                )}
                <span className="text-[8px] text-charcoal/55 text-center leading-tight">{name.split('&')[0].trim()}</span>
              </button>
            )
          })}
        </div>
      </FilterSection>

      {/* Brand */}
      <FilterSection title="Brand">
        <div className="grid gap-2.5">
          {BRANDS.map(b => (
            <label key={b} className="flex items-center gap-3 cursor-pointer group">
              <div
                onClick={() => toggleMulti('brands', b)}
                className={`w-5 h-5 rounded border-2 border-charcoal flex items-center justify-center transition-all cursor-pointer ${filters.brands.includes(b) ? 'bg-charcoal' : 'group-hover:bg-charcoal/10'}`}
              >
                {filters.brands.includes(b) && <CheckCircle2 size={11} className="text-cream" />}
              </div>
              <span className="text-sm font-medium text-charcoal/75 group-hover:text-charcoal">{b}</span>
              <span className="ml-auto text-xs text-charcoal/35">
                {INTERIOR_PRODUCTS.filter(p => p.brand === b).length}
              </span>
            </label>
          ))}
        </div>
      </FilterSection>

      {/* Finish */}
      <FilterSection title="Finish Type">
        <div className="flex flex-wrap gap-2">
          {FINISHES.map(f => (
            <button
              key={f}
              onClick={() => toggleMulti('finishes', f)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border-2 transition-all ${filters.finishes.includes(f) ? 'bg-charcoal text-cream border-charcoal' : 'border-charcoal/20 text-charcoal/65 hover:border-charcoal'}`}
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
            <span className="font-bold text-charcoal">₹{filters.minPrice.toLocaleString()}</span>
            <span className="text-charcoal/40 text-xs">to</span>
            <span className="font-bold text-charcoal">₹{filters.maxPrice.toLocaleString()}</span>
          </div>
          <input
            type="range" min={3500} max={5000} step={100}
            value={filters.maxPrice}
            onChange={e => setFilters(f => ({ ...f, maxPrice: Number(e.target.value) }))}
            className="w-full accent-charcoal cursor-pointer"
          />
          <div className="flex gap-1.5 mt-1">
            {[{ label: '≤₹4k', val: 4000 }, { label: '≤₹4.5k', val: 4500 }, { label: 'Any', val: 5000 }].map(({ label, val }) => (
              <button
                key={label}
                onClick={() => setFilters(f => ({ ...f, maxPrice: val }))}
                className={`flex-1 py-1.5 rounded-full text-xs font-semibold border-2 transition-all ${filters.maxPrice === val ? 'bg-charcoal text-cream border-charcoal' : 'border-charcoal/20 hover:border-charcoal'}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </FilterSection>

      {/* In Stock Only */}
      <FilterSection title="Availability" defaultOpen={false}>
        <label className="flex items-center gap-3 cursor-pointer">
          <div
            onClick={() => setFilters(f => ({ ...f, inStockOnly: !f.inStockOnly }))}
            className={`w-10 h-6 rounded-full border-2 border-charcoal relative transition-all cursor-pointer ${filters.inStockOnly ? 'bg-teal border-teal' : 'bg-charcoal/10'}`}
          >
            <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all duration-200 ${filters.inStockOnly ? 'left-4' : 'left-0.5'}`} />
          </div>
          <span className="text-sm font-medium text-charcoal/75">In Stock Only</span>
        </label>
      </FilterSection>
    </aside>
  )
}

/* ─────────────────────────────────────────────
   ACTIVE FILTER CHIPS
───────────────────────────────────────────── */
function ActiveChips({ filters, setFilters }) {
  const chips = [
    ...filters.colorFamilies.map(c => ({ label: c, rm: () => setFilters(f => ({ ...f, colorFamilies: f.colorFamilies.filter(x => x !== c) })) })),
    ...filters.brands.map(b => ({ label: b, rm: () => setFilters(f => ({ ...f, brands: f.brands.filter(x => x !== b) })) })),
    ...filters.finishes.map(fn => ({ label: fn, rm: () => setFilters(f => ({ ...f, finishes: f.finishes.filter(x => x !== fn) })) })),
    ...(filters.inStockOnly ? [{ label: 'In Stock Only', rm: () => setFilters(f => ({ ...f, inStockOnly: false })) }] : []),
    ...(filters.maxPrice < 5000 ? [{ label: `≤ ₹${filters.maxPrice.toLocaleString()}`, rm: () => setFilters(f => ({ ...f, maxPrice: 5000 })) }] : []),
  ]
  if (!chips.length) return null
  return (
    <div className="flex flex-wrap gap-2 mb-5">
      {chips.map(({ label, rm }) => (
        <span key={label} className="flex items-center gap-1.5 pl-3 pr-2 py-1.5 rounded-full bg-charcoal text-cream text-xs font-semibold border-2 border-charcoal">
          {label}
          <button onClick={rm} className="w-4 h-4 rounded-full bg-cream/20 hover:bg-cherry flex items-center justify-center transition-colors">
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
export default function InteriorPaintsPage() {
  const [search,  setSearch]  = useState('')
  const [sort,    setSort]    = useState('featured')
  const [view,    setView]    = useState('grid')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [filters, setFilters] = useState({
    brands: [], finishes: [], colorFamilies: [],
    minPrice: 0, maxPrice: 5000, inStockOnly: false,
  })
  const searchRef = useRef(null)

  /* Auto-focus search on mount */
  useEffect(() => { searchRef.current?.focus() }, [])

  const results = useMemo(() => {
    let list = INTERIOR_PRODUCTS

    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.finish.toLowerCase().includes(q) ||
        p.swatchName.toLowerCase().includes(q) ||
        p.colorFamily.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        p.roomSuggestion.toLowerCase().includes(q)
      )
    }
    if (filters.colorFamilies.length) list = list.filter(p => filters.colorFamilies.includes(p.colorFamily))
    if (filters.brands.length)        list = list.filter(p => filters.brands.includes(p.brand))
    if (filters.finishes.length)      list = list.filter(p => filters.finishes.includes(p.finish))
    list = list.filter(p => p.price >= filters.minPrice && p.price <= filters.maxPrice)
    if (filters.inStockOnly)          list = list.filter(p => p.stock === 'In Stock')

    switch (sort) {
      case 'rating':     return [...list].sort((a, b) => b.rating - a.rating)
      case 'reviews':    return [...list].sort((a, b) => b.reviews - a.reviews)
      case 'price-asc':  return [...list].sort((a, b) => a.price - b.price)
      case 'price-desc': return [...list].sort((a, b) => b.price - a.price)
      case 'new':        return [...list].sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0))
      default:           return [...list].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
    }
  }, [search, sort, filters])

  return (
    <div className="min-h-screen bg-cream overflow-x-hidden">

      {/* ══ HERO ══ */}
      <section className="relative overflow-hidden bg-charcoal text-cream section-pad py-16 md:py-24">
        {/* Blobs */}
        <div className="pointer-events-none absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-teal/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-0 w-96 h-96 rounded-full bg-marigold/15 blur-3xl" />
        <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-40 rounded-full bg-cherry/8 blur-3xl" />
        {/* Drips */}
        {[
          { right: 'right-16', h: 'h-24', color: 'bg-teal/50' },
          { right: 'right-32', h: 'h-16', color: 'bg-marigold/50' },
          { right: 'right-48', h: 'h-28', color: 'bg-cherry/40' },
          { right: 'right-64', h: 'h-12', color: 'bg-teal/30' },
        ].map((d, i) => (
          <div key={i} className={`pointer-events-none absolute top-0 ${d.right} w-1.5 ${d.h} ${d.color} rounded-b-full`} />
        ))}

        <div className="relative max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-cream/40 text-xs mb-7 font-medium">
            <Link to="/" className="hover:text-cream transition-colors">Home</Link>
            <span>/</span>
            <Link to="/collections/paints" className="hover:text-cream transition-colors">Collections</Link>
            <span>/</span>
            <span className="text-cream/80">Interior Paints</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <div className="max-w-2xl">
              {/* Badges */}
              <div className="flex flex-wrap gap-2 mb-5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal/20 border border-teal/40 text-teal text-xs font-bold uppercase tracking-wider">
                  <Home size={11} /> Interior Collection
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-marigold/20 border border-marigold/40 text-marigold text-xs font-bold uppercase tracking-wider">
                  <Leaf size={11} /> Zero-VOC Formula
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cherry/20 border border-cherry/40 text-cherry text-xs font-bold uppercase tracking-wider">
                  <Zap size={11} /> Next-Day Delivery
                </span>
              </div>

              <h1 className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl leading-[1.04] mb-5">
                Interior{' '}
                <span className="relative inline-block">
                  <span className="text-teal">Paints</span>
                  <svg className="absolute -bottom-2 left-0 w-full" height="10" viewBox="0 0 300 10" preserveAspectRatio="none">
                    <path d="M0 7 Q75 2 150 7 T300 7" stroke="#177E89" strokeWidth="3.5" fill="none" strokeLinecap="round" />
                  </svg>
                </span>
              </h1>

              <p className="text-cream/62 text-lg leading-relaxed mb-8">
                {INTERIOR_PRODUCTS.length} premium zero-VOC paints for every room and every mood.
                Filter by colour family, finish, or brand — find your perfect shade in seconds.
              </p>

              {/* Search */}
              <div className="relative">
                <Search size={17} className="absolute left-5 top-1/2 -translate-y-1/2 text-cream/40 pointer-events-none" />
                <input
                  ref={searchRef}
                  id="interior-search"
                  type="text"
                  placeholder="Search by name, colour, finish, or room type…"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="w-full pl-12 pr-12 py-4 rounded-2xl bg-white/10 border-2 border-cream/20 text-cream placeholder-cream/35 font-medium focus:outline-none focus:border-teal/60 focus:bg-white/15 transition-all backdrop-blur-sm text-sm"
                />
                {search && (
                  <button
                    onClick={() => setSearch('')}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white/20 grid place-items-center hover:bg-teal/50 transition-colors"
                  >
                    <X size={12} className="text-cream" />
                  </button>
                )}
              </div>
            </div>

            {/* Stat cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-3 lg:max-w-xs xl:max-w-none shrink-0">
              {[
                { icon: Sparkles,   value: `${INTERIOR_PRODUCTS.length}`,  label: 'Shades'         },
                { icon: Star,       value: '4.9★',                          label: 'Avg Rating'     },
                { icon: ShieldCheck,value: 'Zero-VOC',                      label: 'Interior Safe'  },
                { icon: Award,      value: 'GreenGuard',                    label: 'Certified'      },
              ].map(({ icon: Icon, value, label }) => (
                <div key={label} className="flex flex-col gap-2 px-4 py-3 rounded-2xl bg-white/8 border border-white/12 backdrop-blur-sm">
                  <Icon size={16} className="text-teal" />
                  <p className="font-display font-bold text-lg leading-none">{value}</p>
                  <p className="text-cream/45 text-[10px] font-medium">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ COLOUR FAMILY QUICK-FILTER STRIP ══ */}
      <div className="sticky top-20 z-30 bg-cream/95 backdrop-blur border-b-2 border-charcoal/10 shadow-sm">
        <div className="section-pad max-w-7xl mx-auto py-3 flex items-center gap-3 overflow-x-auto">
          <button
            onClick={() => setFilters(f => ({ ...f, colorFamilies: [] }))}
            className={`flex items-center gap-2 px-4 py-2 rounded-full border-2 text-sm font-semibold whitespace-nowrap transition-all shrink-0 ${filters.colorFamilies.length === 0 ? 'bg-charcoal text-cream border-charcoal shadow-chunky-sm' : 'border-charcoal/20 bg-white hover:border-charcoal hover:shadow-chunky-sm'}`}
          >
            <LayoutGrid size={13} /> All Colours
            <span className="text-[10px] opacity-60">({INTERIOR_PRODUCTS.length})</span>
          </button>
          {COLOR_FAMILIES.map(({ name, swatch }) => {
            const active = filters.colorFamilies.includes(name)
            const count = INTERIOR_PRODUCTS.filter(p => p.colorFamily === name).length
            return (
              <button
                key={name}
                onClick={() => {
                  setFilters(f => ({
                    ...f,
                    colorFamilies: active
                      ? f.colorFamilies.filter(c => c !== name)
                      : [...f.colorFamilies, name],
                  }))
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-full border-2 text-sm font-semibold whitespace-nowrap transition-all shrink-0 ${active ? 'bg-charcoal text-cream border-charcoal shadow-chunky-sm' : 'border-charcoal/20 bg-white hover:border-charcoal hover:shadow-chunky-sm'}`}
              >
                <span className="w-3.5 h-3.5 rounded-full border border-charcoal/30 shrink-0" style={{ backgroundColor: swatch }} />
                {name.split('&')[0].trim()}
                <span className="text-[10px] opacity-50">({count})</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* ══ MAIN LAYOUT ══ */}
      <div className="section-pad max-w-7xl mx-auto py-10">
        <div className="flex gap-8 items-start">

          {/* ── SIDEBAR ── */}
          <div className="hidden lg:block w-64 shrink-0 sticky top-36">
            <div className="rounded-3xl border-2 border-charcoal bg-white shadow-chunky p-6">
              <FilterSidebar filters={filters} setFilters={setFilters} />
            </div>

            {/* Room guide mini card */}
            <div className="mt-4 rounded-2xl border-2 border-teal bg-teal/8 p-5">
              <Home size={18} className="text-teal mb-2" />
              <p className="font-display font-bold text-sm mb-1">Room-by-room guide</p>
              <p className="text-xs text-charcoal/55 leading-relaxed mb-3">Not sure what works where? Our colour advisors can help.</p>
              <Link to="/contact" className="flex items-center gap-1.5 text-xs font-bold text-teal hover:underline">
                Get free advice <ArrowRight size={11} />
              </Link>
            </div>
          </div>

          {/* ── PRODUCT PANEL ── */}
          <div className="flex-1 min-w-0">

            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div className="flex items-center gap-3">
                {/* Mobile filter btn */}
                <button
                  onClick={() => setMobileOpen(true)}
                  className="lg:hidden flex items-center gap-2 px-4 py-2.5 rounded-full border-2 border-charcoal bg-white text-sm font-semibold hover:bg-charcoal hover:text-cream transition-all shadow-chunky-sm"
                >
                  <Filter size={14} /> Filters
                  {(filters.brands.length + filters.finishes.length + filters.colorFamilies.length + (filters.inStockOnly ? 1 : 0)) > 0 && (
                    <span className="w-5 h-5 rounded-full bg-cherry text-cream text-[10px] font-bold grid place-items-center">
                      {filters.brands.length + filters.finishes.length + filters.colorFamilies.length + (filters.inStockOnly ? 1 : 0)}
                    </span>
                  )}
                </button>
                <p className="text-sm text-charcoal/55">
                  <strong className="text-charcoal">{results.length}</strong> products
                  {search && <> for "<strong className="text-teal">{search}</strong>"</>}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {/* Sort */}
                <div className="relative">
                  <Tag size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal/40 pointer-events-none" />
                  <select
                    id="sort-select"
                    value={sort}
                    onChange={e => setSort(e.target.value)}
                    className="pl-8 pr-7 py-2.5 rounded-full border-2 border-charcoal/20 bg-white text-sm font-semibold focus:outline-none focus:border-charcoal appearance-none cursor-pointer"
                  >
                    {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                  <ChevronDown size={11} className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal/40 pointer-events-none" />
                </div>

                {/* View toggle */}
                <div className="flex rounded-full border-2 border-charcoal/20 bg-white overflow-hidden">
                  {[
                    { v: 'grid', Icon: Grid3x3 },
                    { v: 'list', Icon: List     },
                  ].map(({ v, Icon }) => (
                    <button
                      key={v}
                      onClick={() => setView(v)}
                      aria-label={`${v} view`}
                      className={`w-9 h-9 grid place-items-center transition-all ${view === v ? 'bg-charcoal text-cream' : 'hover:bg-charcoal/5'}`}
                    >
                      <Icon size={14} />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Active chips */}
            <ActiveChips filters={filters} setFilters={setFilters} />

            {/* Featured banner (only when no filters active) */}
            {!search && filters.brands.length === 0 && filters.finishes.length === 0 && filters.colorFamilies.length === 0 && (
              <div className="mb-8 rounded-3xl border-2 border-charcoal bg-gradient-to-r from-teal/10 via-cream to-marigold/10 p-6 flex flex-wrap items-center justify-between gap-4 shadow-chunky-sm">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <TrendingUp size={14} className="text-teal" />
                    <span className="text-xs font-bold uppercase tracking-widest text-charcoal/50">This Season's Favourites</span>
                  </div>
                  <p className="font-display font-bold text-xl">Teal Harbor & Midnight Navy are flying off the shelves</p>
                  <p className="text-sm text-charcoal/55 mt-0.5">Order now — limited stock available before the next mixing run</p>
                </div>
                <Link
                  to="/reviews"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full border-2 border-charcoal bg-white font-semibold text-sm hover:bg-charcoal hover:text-cream transition-all shadow-chunky-sm shrink-0"
                >
                  Read customer reviews <ArrowRight size={13} />
                </Link>
              </div>
            )}

            {/* Grid / List */}
            {results.length > 0 ? (
              view === 'grid' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {results.map(p => <ProductCard key={p.id} p={p} />)}
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  {results.map(p => <ProductRow key={p.id} p={p} />)}
                </div>
              )
            ) : (
              <div className="py-24 text-center rounded-3xl border-2 border-dashed border-charcoal/20">
                <Package size={48} className="mx-auto text-charcoal/20 mb-4" />
                <p className="font-display font-bold text-xl text-charcoal/40 mb-1">No paints found</p>
                <p className="text-sm text-charcoal/30 mb-6">Try adjusting your search or filters</p>
                <div className="flex flex-wrap gap-3 justify-center">
                  <button
                    onClick={() => { setSearch(''); setFilters({ brands: [], finishes: [], colorFamilies: [], minPrice: 0, maxPrice: 5000, inStockOnly: false }) }}
                    className="px-6 py-3 rounded-full bg-charcoal text-cream font-semibold text-sm hover:bg-cherry transition-all shadow-chunky-sm"
                  >
                    Clear all filters
                  </button>
                  <Link to="/contact" className="px-6 py-3 rounded-full border-2 border-charcoal bg-white font-semibold text-sm hover:bg-charcoal hover:text-cream transition-all shadow-chunky-sm">
                    Ask a colour expert
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ══ MOBILE FILTER DRAWER ══ */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-charcoal/60 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-80 max-w-full bg-cream border-l-2 border-charcoal overflow-y-auto">
            <div className="p-6">
              <FilterSidebar filters={filters} setFilters={setFilters} onClose={() => setMobileOpen(false)} />
            </div>
            <div className="sticky bottom-0 p-4 bg-cream border-t-2 border-charcoal/10">
              <button
                onClick={() => setMobileOpen(false)}
                className="w-full py-3.5 rounded-full bg-teal text-cream font-bold border-2 border-teal shadow-chunky hover:bg-teal-dark hover:border-teal-dark transition-all"
              >
                View {results.length} results
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ══ FEATURES STRIP ══ */}
      <section className="border-t-2 border-charcoal/10 bg-white py-10 section-pad">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: Leaf,       color: 'text-teal',    title: 'Zero-VOC Formula',      body: 'Safe for children & pets — re-occupy in 30 minutes.' },
            { icon: Droplets,   color: 'text-cherry',  title: '1-Coat Coverage',        body: 'Exceptional opacity — most jobs need just one coat.' },
            { icon: ShieldCheck,color: 'text-marigold', title: 'Washable Finish',       body: 'Wipe marks off without damaging the paint film.' },
            { icon: Zap,        color: 'text-plum',    title: 'Next-Day Delivery',      body: 'Order before 2pm, delivered to metro cities tomorrow.' },
          ].map(({ icon: Icon, color, title, body }) => (
            <div key={title} className="flex flex-col gap-2">
              <Icon size={22} className={color} />
              <p className="font-display font-bold text-base">{title}</p>
              <p className="text-xs text-charcoal/55 leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ══ BOTTOM CTA ══ */}
      <section className="bg-teal text-cream py-14 md:py-20 section-pad border-t-2 border-charcoal">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-cream/50 mb-3">Need Help Choosing?</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl leading-tight mb-3">
              Unsure which interior shade<br />is right for your space?
            </h2>
            <p className="text-cream/65 max-w-md leading-relaxed">
              Order up to 5 free sample pots and test them on your actual walls before committing. Our colour consultants are also available for free 30-minute video calls.
            </p>
          </div>
          <div className="flex flex-col gap-3 shrink-0">
            <Link
              to="/contact"
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-cream text-charcoal font-display font-bold border-2 border-cream/30 shadow-chunky hover:translate-y-0.5 hover:shadow-chunky-sm transition-all"
            >
              <Sparkles size={16} /> Order Free Samples
            </Link>
            <Link
              to="/reviews"
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/10 text-cream font-semibold border-2 border-cream/20 hover:bg-white/20 transition-all"
            >
              Read customer reviews <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
