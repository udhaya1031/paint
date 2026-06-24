import { useState, useMemo, useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  Search, X, Star, Heart, ShoppingCart, CheckCircle2,
  ChevronDown, ChevronUp, SlidersHorizontal, ArrowRight,
  Filter, Grid3x3, List, Package, Sparkles, Zap,
  LayoutGrid, Tag, Maximize2, Droplets, ShieldCheck,
  Sun, Wind, CloudRain, Thermometer, Award, TrendingUp,
  Clock, Layers,
} from 'lucide-react'

/* ─────────────────────────────────────────────
   EXTERIOR PAINT CATALOGUE  (22 products)
───────────────────────────────────────────── */
const EXTERIOR_PRODUCTS = [
  {
    id: 'ep-01', name: 'Cherry Ember',
    brand: 'WeatherGuard Pro', finish: 'Satin',
    swatch: '#E5484D', swatchName: 'Flame Red',
    colorFamily: 'Reds & Pinks',
    weatherResistance: 'Extreme',
    price: 5200, originalPrice: null,
    coverage: 120, unit: 'per 4L tin',
    rating: 4.8, reviews: 198,
    stock: 'In Stock', tag: 'New', featured: true, isNew: true,
    warranty: '10 Years',
    durabilityFeatures: ['UV-Stabilised', 'Crack Resistant', 'Mildew Guard'],
    img: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=700&auto=format&fit=crop',
    desc: 'Bold flame red with military-grade UV stabilisation. Stays vibrant through a decade of harsh sun without fading.',
    surfaceSuggestion: 'Facades, Front Doors',
  },
  {
    id: 'ep-02', name: 'Sunset Terracotta',
    brand: 'WeatherGuard Pro', finish: 'Flat',
    swatch: '#C9663C', swatchName: 'Warm Terracotta',
    colorFamily: 'Oranges & Terracottas',
    weatherResistance: 'Extreme',
    price: 5500, originalPrice: 6200,
    coverage: 115, unit: 'per 4L tin',
    rating: 4.8, reviews: 267,
    stock: 'In Stock', tag: 'Sale', featured: true, isNew: false,
    warranty: '10 Years',
    durabilityFeatures: ['Crack Resistant', 'UV-Stabilised', 'Algae Guard'],
    img: 'https://images.unsplash.com/photo-1464207687429-7505649dae38?q=80&w=700&auto=format&fit=crop',
    desc: 'Mediterranean terracotta that withstands monsoon season and scorching summers. Our best-selling exterior shade.',
    surfaceSuggestion: 'Bungalows, Villas, Facades',
  },
  {
    id: 'ep-03', name: 'Slate Storm',
    brand: 'WeatherGuard Pro', finish: 'Semi-Gloss',
    swatch: '#5C6B7A', swatchName: 'Blue-Grey Slate',
    colorFamily: 'Greys & Charcoals',
    weatherResistance: 'Extreme',
    price: 5800, originalPrice: null,
    coverage: 112, unit: 'per 4L tin',
    rating: 4.8, reviews: 156,
    stock: 'In Stock', tag: 'Popular', featured: true, isNew: false,
    warranty: '12 Years',
    durabilityFeatures: ['Storm Proof', 'UV-Stabilised', 'Anti-Efflorescence'],
    img: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=700&auto=format&fit=crop',
    desc: 'Architectural blue-grey steel with a semi-gloss finish that repels water like armour. Our 12-year warranty flagship.',
    surfaceSuggestion: 'Modern Homes, Commercial',
  },
  {
    id: 'ep-04', name: 'Forest Canopy',
    brand: 'EcoShield Outdoor', finish: 'Gloss',
    swatch: '#2D5016', swatchName: 'Deep Hunter Green',
    colorFamily: 'Greens',
    weatherResistance: 'High',
    price: 5200, originalPrice: 5900,
    coverage: 118, unit: 'per 4L tin',
    rating: 4.7, reviews: 112,
    stock: 'Low Stock', tag: 'Sale', featured: false, isNew: false,
    warranty: '8 Years',
    durabilityFeatures: ['UV-Stabilised', 'Mildew Guard', 'Eco Certified'],
    img: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=700&auto=format&fit=crop',
    desc: 'Deep hunter green with a rich high-gloss sheen. Eco-certified formula, zero heavy metals, tough as nails outdoors.',
    surfaceSuggestion: 'Garden Sheds, Fences, Trim',
  },
  {
    id: 'ep-05', name: 'Concrete Grey',
    brand: 'WeatherGuard Pro', finish: 'Flat',
    swatch: '#8B8B8B', swatchName: 'Mid Grey',
    colorFamily: 'Greys & Charcoals',
    weatherResistance: 'High',
    price: 4900, originalPrice: null,
    coverage: 125, unit: 'per 4L tin',
    rating: 4.6, reviews: 98,
    stock: 'In Stock', tag: null, featured: false, isNew: false,
    warranty: '8 Years',
    durabilityFeatures: ['Crack Resistant', 'Waterproof', 'Breathable'],
    img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=700&auto=format&fit=crop',
    desc: 'Industrial mid-grey for urban exteriors. Breathable formula prevents moisture trapping in masonry walls.',
    surfaceSuggestion: 'Masonry, Concrete, Plaster',
  },
  {
    id: 'ep-06', name: 'Ocean Blue',
    brand: 'Artisan Exterior', finish: 'Satin',
    swatch: '#004E8C', swatchName: 'Deep Ocean Blue',
    colorFamily: 'Blues & Navies',
    weatherResistance: 'Extreme',
    price: 5300, originalPrice: null,
    coverage: 116, unit: 'per 4L tin',
    rating: 4.7, reviews: 134,
    stock: 'In Stock', tag: null, featured: false, isNew: false,
    warranty: '10 Years',
    durabilityFeatures: ['UV-Stabilised', 'Salt Air Resistant', 'Anti-Algae'],
    img: 'https://images.unsplash.com/photo-1499916078039-922301b0eb9b?q=80&w=700&auto=format&fit=crop',
    desc: 'Deep ocean blue with specialist salt-air resistance — engineered for coastal homes. UV-stabilised for a decade of vibrancy.',
    surfaceSuggestion: 'Coastal Homes, Beachfront',
  },
  {
    id: 'ep-07', name: 'Ivory Sandstone',
    brand: 'Artisan Exterior', finish: 'Flat',
    swatch: '#E8DCC8', swatchName: 'Warm Ivory',
    colorFamily: 'Whites & Creams',
    weatherResistance: 'High',
    price: 4800, originalPrice: null,
    coverage: 130, unit: 'per 4L tin',
    rating: 4.5, reviews: 176,
    stock: 'In Stock', tag: null, featured: false, isNew: false,
    warranty: '8 Years',
    durabilityFeatures: ['Breathable', 'Anti-Efflorescence', 'Waterproof'],
    img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=700&auto=format&fit=crop',
    desc: 'Warm ivory that reads as classic sandstone. Maximises light reflection to keep buildings cooler in summer.',
    surfaceSuggestion: 'Bungalows, Farmhouses',
  },
  {
    id: 'ep-08', name: 'Midnight Black',
    brand: 'WeatherGuard Pro', finish: 'Semi-Gloss',
    swatch: '#1A1A1A', swatchName: 'True Black',
    colorFamily: 'Greys & Charcoals',
    weatherResistance: 'Extreme',
    price: 6000, originalPrice: null,
    coverage: 108, unit: 'per 4L tin',
    rating: 4.9, reviews: 143,
    stock: 'In Stock', tag: 'Best Seller', featured: true, isNew: false,
    warranty: '12 Years',
    durabilityFeatures: ['UV-Stabilised', 'Crack Resistant', 'Storm Proof'],
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=700&auto=format&fit=crop',
    desc: 'True architectural black that stays jet-black in full sun, year after year. Our most premium UV-stabilised formula.',
    surfaceSuggestion: 'Modern Homes, Feature Walls',
  },
  {
    id: 'ep-09', name: 'Coastal White',
    brand: 'Artisan Exterior', finish: 'Flat',
    swatch: '#F4F2EE', swatchName: 'Pure White',
    colorFamily: 'Whites & Creams',
    weatherResistance: 'High',
    price: 4700, originalPrice: null,
    coverage: 135, unit: 'per 4L tin',
    rating: 4.5, reviews: 221,
    stock: 'In Stock', tag: null, featured: false, isNew: false,
    warranty: '8 Years',
    durabilityFeatures: ['Anti-Algae', 'Breathable', 'Waterproof'],
    img: 'https://images.unsplash.com/photo-1523217582562-09d0def993a6?q=80&w=700&auto=format&fit=crop',
    desc: 'Crisp coastal white with exceptional dirt resistance. The go-to choice for Indian villas and bungalows.',
    surfaceSuggestion: 'Villas, Apartments, Stucco',
  },
  {
    id: 'ep-10', name: 'Burnt Sienna',
    brand: 'EcoShield Outdoor', finish: 'Flat',
    swatch: '#9E4A1E', swatchName: 'Rich Sienna',
    colorFamily: 'Oranges & Terracottas',
    weatherResistance: 'High',
    price: 5000, originalPrice: null,
    coverage: 120, unit: 'per 4L tin',
    rating: 4.6, reviews: 88,
    stock: 'In Stock', tag: null, featured: false, isNew: true,
    warranty: '8 Years',
    durabilityFeatures: ['UV-Stabilised', 'Eco Certified', 'Mildew Guard'],
    img: 'https://images.unsplash.com/photo-1464207687429-7505649dae38?q=80&w=700&auto=format&fit=crop',
    desc: 'Deep earthy sienna with eco-certified pigments. Exceptional fade resistance in direct tropical sunlight.',
    surfaceSuggestion: 'Traditional Homes, Compounds',
  },
  {
    id: 'ep-11', name: 'Steel Navy',
    brand: 'WeatherGuard Pro', finish: 'Satin',
    swatch: '#2E3F5C', swatchName: 'Dark Steel Navy',
    colorFamily: 'Blues & Navies',
    weatherResistance: 'Extreme',
    price: 5600, originalPrice: null,
    coverage: 114, unit: 'per 4L tin',
    rating: 4.8, reviews: 167,
    stock: 'In Stock', tag: 'New', featured: true, isNew: true,
    warranty: '10 Years',
    durabilityFeatures: ['Storm Proof', 'Salt Air Resistant', 'UV-Stabilised'],
    img: 'https://images.unsplash.com/photo-1560184897-ae75f418493e?q=80&w=700&auto=format&fit=crop',
    desc: 'Dark steel navy with military-spec storm resistance. Survived back-to-back monsoon seasons in testing without a single crack.',
    surfaceSuggestion: 'Coastal, Industrial, Modern',
  },
  {
    id: 'ep-12', name: 'Olive Grove',
    brand: 'EcoShield Outdoor', finish: 'Satin',
    swatch: '#6B7C3A', swatchName: 'Muted Olive',
    colorFamily: 'Greens',
    weatherResistance: 'High',
    price: 5100, originalPrice: null,
    coverage: 118, unit: 'per 4L tin',
    rating: 4.6, reviews: 72,
    stock: 'In Stock', tag: null, featured: false, isNew: true,
    warranty: '8 Years',
    durabilityFeatures: ['Eco Certified', 'UV-Stabilised', 'Breathable'],
    img: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=700&auto=format&fit=crop',
    desc: 'Muted organic olive that blends homes into their natural surroundings. Eco-certified with low-VOC outdoor formula.',
    surfaceSuggestion: 'Garden Walls, Farmhouses',
  },
  {
    id: 'ep-13', name: 'Sand Dune',
    brand: 'Artisan Exterior', finish: 'Flat',
    swatch: '#C8A87A', swatchName: 'Warm Sand',
    colorFamily: 'Whites & Creams',
    weatherResistance: 'High',
    price: 4950, originalPrice: null,
    coverage: 122, unit: 'per 4L tin',
    rating: 4.5, reviews: 103,
    stock: 'In Stock', tag: null, featured: false, isNew: false,
    warranty: '8 Years',
    durabilityFeatures: ['Waterproof', 'Anti-Efflorescence', 'Breathable'],
    img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=700&auto=format&fit=crop',
    desc: 'Warm sandy beige with a timeless Rajasthani feel. Excellent dirt release — keeps facades looking clean through monsoon.',
    surfaceSuggestion: 'Villas, Compound Walls',
  },
  {
    id: 'ep-14', name: 'Rust Oxide',
    brand: 'WeatherGuard Pro', finish: 'Semi-Gloss',
    swatch: '#7A2E0E', swatchName: 'Deep Rust',
    colorFamily: 'Reds & Pinks',
    weatherResistance: 'Extreme',
    price: 5400, originalPrice: null,
    coverage: 110, unit: 'per 4L tin',
    rating: 4.7, reviews: 91,
    stock: 'In Stock', tag: null, featured: false, isNew: false,
    warranty: '10 Years',
    durabilityFeatures: ['Anti-Rust Primer Included', 'UV-Stabilised', 'Crack Resistant'],
    img: 'https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?q=80&w=700&auto=format&fit=crop',
    desc: 'Deep oxidised rust-red that looks like aged terracotta tile. Includes anti-rust primer for metal gates and grilles.',
    surfaceSuggestion: 'Gates, Compound Walls, Facades',
  },
  {
    id: 'ep-15', name: 'Storm Teal',
    brand: 'WeatherGuard Pro', finish: 'Satin',
    swatch: '#1B6B75', swatchName: 'Deep Storm Teal',
    colorFamily: 'Greens',
    weatherResistance: 'Extreme',
    price: 5700, originalPrice: 6400,
    coverage: 113, unit: 'per 4L tin',
    rating: 4.9, reviews: 189,
    stock: 'In Stock', tag: 'Sale', featured: true, isNew: false,
    warranty: '12 Years',
    durabilityFeatures: ['Storm Proof', 'Salt Air Resistant', 'UV-Stabilised'],
    img: 'https://images.unsplash.com/photo-1567016526105-22da7c13161a?q=80&w=700&auto=format&fit=crop',
    desc: 'A strikingly bold teal with our most extreme weather resistance rating. Built to endure coastal storms and UV punishment.',
    surfaceSuggestion: 'Coastal Homes, Modern Villas',
  },
  {
    id: 'ep-16', name: 'Pebble Shore',
    brand: 'Artisan Exterior', finish: 'Flat',
    swatch: '#A09880', swatchName: 'Warm Pebble',
    colorFamily: 'Whites & Creams',
    weatherResistance: 'Standard',
    price: 4500, originalPrice: null,
    coverage: 128, unit: 'per 4L tin',
    rating: 4.4, reviews: 64,
    stock: 'In Stock', tag: null, featured: false, isNew: false,
    warranty: '6 Years',
    durabilityFeatures: ['Breathable', 'Waterproof', 'Easy Apply'],
    img: 'https://images.unsplash.com/photo-1499916078039-922301b0eb9b?q=80&w=700&auto=format&fit=crop',
    desc: 'Classic warm pebble grey-beige for everyday exterior use. Great coverage, smooth application, and easy maintenance.',
    surfaceSuggestion: 'Compound Walls, Garages',
  },
  {
    id: 'ep-17', name: 'Glacier Peak',
    brand: 'WeatherGuard Pro', finish: 'Semi-Gloss',
    swatch: '#E8EDF2', swatchName: 'Icy White',
    colorFamily: 'Whites & Creams',
    weatherResistance: 'High',
    price: 5050, originalPrice: null,
    coverage: 126, unit: 'per 4L tin',
    rating: 4.6, reviews: 132,
    stock: 'In Stock', tag: null, featured: false, isNew: false,
    warranty: '8 Years',
    durabilityFeatures: ['UV-Stabilised', 'Anti-Algae', 'Waterproof'],
    img: 'https://images.unsplash.com/photo-1523217582562-09d0def993a6?q=80&w=700&auto=format&fit=crop',
    desc: 'Crisp icy white with cool blue undertones and a gleaming semi-gloss finish. Reflects solar heat to keep buildings cooler.',
    surfaceSuggestion: 'Modern Apartments, Commercial',
  },
  {
    id: 'ep-18', name: 'Terracotta Canyon',
    brand: 'EcoShield Outdoor', finish: 'Flat',
    swatch: '#B5581D', swatchName: 'Canyon Orange',
    colorFamily: 'Oranges & Terracottas',
    weatherResistance: 'High',
    price: 4850, originalPrice: null,
    coverage: 122, unit: 'per 4L tin',
    rating: 4.7, reviews: 97,
    stock: 'Low Stock', tag: null, featured: false, isNew: true,
    warranty: '8 Years',
    durabilityFeatures: ['Eco Certified', 'Fade Proof', 'Mildew Guard'],
    img: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=700&auto=format&fit=crop',
    desc: 'Canyon-inspired burnt orange — earthy, bold, distinctly Indian. Eco-certified pigments with exceptional fade resistance.',
    surfaceSuggestion: 'Traditional Villas, Farmhouses',
  },
  {
    id: 'ep-19', name: 'Charcoal Smoke',
    brand: 'WeatherGuard Pro', finish: 'Flat',
    swatch: '#3C3C3C', swatchName: 'Dark Charcoal',
    colorFamily: 'Greys & Charcoals',
    weatherResistance: 'Extreme',
    price: 5900, originalPrice: null,
    coverage: 108, unit: 'per 4L tin',
    rating: 4.8, reviews: 154,
    stock: 'In Stock', tag: 'Popular', featured: false, isNew: false,
    warranty: '10 Years',
    durabilityFeatures: ['UV-Stabilised', 'Storm Proof', 'Anti-Efflorescence'],
    img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=700&auto=format&fit=crop',
    desc: 'Sophisticated dark charcoal with an ultra-flat finish that looks hand-rendered. UV-stabilised to prevent greyish fading.',
    surfaceSuggestion: 'Modern Homes, Feature Walls',
  },
  {
    id: 'ep-20', name: 'Sage Exterior',
    brand: 'EcoShield Outdoor', finish: 'Satin',
    swatch: '#8AAD8E', swatchName: 'Dusty Sage',
    colorFamily: 'Greens',
    weatherResistance: 'Standard',
    price: 4800, originalPrice: null,
    coverage: 124, unit: 'per 4L tin',
    rating: 4.5, reviews: 79,
    stock: 'In Stock', tag: null, featured: false, isNew: false,
    warranty: '6 Years',
    durabilityFeatures: ['Eco Certified', 'Breathable', 'Anti-Algae'],
    img: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=700&auto=format&fit=crop',
    desc: 'Dusty sage green for nature-inspired exteriors. Eco-certified with breathable technology — ideal for older masonry.',
    surfaceSuggestion: 'Garden Walls, Heritage Homes',
  },
  {
    id: 'ep-21', name: 'Royal Cobalt',
    brand: 'Artisan Exterior', finish: 'Semi-Gloss',
    swatch: '#1C3E8A', swatchName: 'Royal Blue',
    colorFamily: 'Blues & Navies',
    weatherResistance: 'High',
    price: 5350, originalPrice: null,
    coverage: 116, unit: 'per 4L tin',
    rating: 4.7, reviews: 108,
    stock: 'In Stock', tag: null, featured: false, isNew: false,
    warranty: '8 Years',
    durabilityFeatures: ['UV-Stabilised', 'Waterproof', 'Mildew Guard'],
    img: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=700&auto=format&fit=crop',
    desc: 'Vibrant royal cobalt blue with a striking semi-gloss sheen. A bold statement for contemporary and traditional homes alike.',
    surfaceSuggestion: 'Facades, Gates, Trim',
  },
  {
    id: 'ep-22', name: 'Monsoon Shield White',
    brand: 'WeatherGuard Pro', finish: 'Flat',
    swatch: '#FFFDF8', swatchName: 'Bright White',
    colorFamily: 'Whites & Creams',
    weatherResistance: 'Extreme',
    price: 5150, originalPrice: 5800,
    coverage: 130, unit: 'per 4L tin',
    rating: 5.0, reviews: 312,
    stock: 'In Stock', tag: 'Top Rated', featured: true, isNew: false,
    warranty: '12 Years',
    durabilityFeatures: ['Anti-Algae', 'Anti-Efflorescence', 'Storm Proof'],
    img: 'https://images.unsplash.com/photo-1523217582562-09d0def993a6?q=80&w=700&auto=format&fit=crop',
    desc: 'Our flagship all-weather formula — engineered specifically for Indian monsoon conditions. Stays brilliant white through the harshest rains.',
    surfaceSuggestion: 'All Exterior Surfaces',
  },
]

/* ─────────────────────────────────────────────
   FILTER CONFIG
───────────────────────────────────────────── */
const BRANDS       = ['WeatherGuard Pro', 'Artisan Exterior', 'EcoShield Outdoor']
const FINISHES     = ['Flat', 'Satin', 'Semi-Gloss', 'Gloss']
const WEATHER_RESISTANCE = ['Standard', 'High', 'Extreme']
const COLOR_FAMILIES = [
  { name: 'Whites & Creams',        swatch: '#F4F2EE' },
  { name: 'Greys & Charcoals',      swatch: '#5C6B7A' },
  { name: 'Blues & Navies',         swatch: '#004E8C' },
  { name: 'Greens',                 swatch: '#2D5016' },
  { name: 'Reds & Pinks',           swatch: '#E5484D' },
  { name: 'Oranges & Terracottas',  swatch: '#C9663C' },
]
const SORT_OPTIONS = [
  { label: 'Featured',         value: 'featured'    },
  { label: 'Best Rated',       value: 'rating'      },
  { label: 'Most Reviewed',    value: 'reviews'     },
  { label: 'Price: Low–High',  value: 'price-asc'   },
  { label: 'Price: High–Low',  value: 'price-desc'  },
  { label: 'Longest Warranty', value: 'warranty'    },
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
  'In Stock':  'bg-teal', 'Low Stock': 'bg-marigold', 'Out of Stock': 'bg-cherry',
}
const STOCK_TEXT = {
  'In Stock':  'text-teal', 'Low Stock': 'text-marigold', 'Out of Stock': 'text-cherry',
}
const WEATHER_BADGE = {
  'Standard': { label: 'Standard',  classes: 'bg-charcoal/10 text-charcoal/60'    },
  'High':     { label: 'High',      classes: 'bg-teal/15 text-teal'               },
  'Extreme':  { label: 'Extreme ⚡', classes: 'bg-cherry/15 text-cherry font-bold' },
}
const WARRANTY_YEARS = { '6 Years': 6, '8 Years': 8, '10 Years': 10, '12 Years': 12 }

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
   PRODUCT CARD — GRID
───────────────────────────────────────────── */
function ProductCard({ p }) {
  const [liked, setLiked]   = useState(false)
  const [added, setAdded]   = useState(false)
  const [imgErr, setImgErr] = useState(false)
  const handleAdd = () => { setAdded(true); setTimeout(() => setAdded(false), 1600) }
  const discount = p.originalPrice ? Math.round((1 - p.price / p.originalPrice) * 100) : null
  const wb = WEATHER_BADGE[p.weatherResistance]

  return (
    <article className="group relative flex flex-col rounded-3xl border-2 border-charcoal bg-white overflow-hidden shadow-chunky-sm hover:shadow-chunky hover:-translate-y-2 transition-all duration-300">

      {/* ── Image ── */}
      <div className="relative h-56 overflow-hidden border-b-2 border-charcoal bg-charcoal/5">
        {imgErr ? (
          <div className="w-full h-full flex items-center justify-center" style={{ backgroundColor: p.swatch }}>
            <span className="text-white/50 text-5xl font-display font-bold">{p.name[0]}</span>
          </div>
        ) : (
          <img src={p.img} alt={p.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={() => setImgErr(true)} />
        )}

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Discount or tag */}
        {discount ? (
          <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-cherry text-cream text-[10px] font-bold border border-cream/30 shadow-chunky-sm">
            -{discount}% OFF
          </div>
        ) : p.tag ? (
          <div className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold border border-cream/30 shadow-chunky-sm ${TAG_STYLES[p.tag]}`}>
            {p.tag}
          </div>
        ) : null}

        {/* New Arrival */}
        {p.isNew && !p.tag && (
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

        {/* Weather resistance badge on hover */}
        <div className="absolute bottom-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold border border-white/30 backdrop-blur-sm ${wb.classes}`}>
            <ShieldCheck size={10} /> {wb.label} Protection
          </span>
        </div>

        {/* Warranty chip */}
        <div className="absolute bottom-3 right-3">
          <span className="flex items-center gap-1 px-2 py-1 rounded-full bg-charcoal/75 backdrop-blur text-cream text-[9px] font-bold">
            <Award size={9} /> {p.warranty}
          </span>
        </div>
      </div>

      {/* ── Body ── */}
      <div className="flex flex-col flex-1 p-5 gap-3">

        {/* Brand / colour family */}
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-widest text-charcoal/40">{p.brand}</span>
          <span className="text-[10px] text-charcoal/40">{p.colorFamily}</span>
        </div>

        {/* Name */}
        <h3 className="font-display font-bold text-base leading-snug">{p.name}</h3>

        {/* Swatch + weather resistance */}
        <div className="flex items-center gap-3">
          <span className="w-5 h-5 rounded-full border-2 border-charcoal shadow-chunky-sm shrink-0" style={{ backgroundColor: p.swatch }} />
          <span className="text-xs text-charcoal/55 font-medium">{p.swatchName}</span>
          <span className={`ml-auto px-2 py-0.5 rounded-full text-[10px] font-bold ${wb.classes}`}>
            {p.weatherResistance}
          </span>
        </div>

        {/* Finish + Coverage pills */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-charcoal/6 border border-charcoal/12 text-[11px] font-semibold text-charcoal/65">
            <Layers size={10} /> {p.finish}
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-charcoal/6 border border-charcoal/12 text-[11px] font-semibold text-charcoal/65">
            <Maximize2 size={10} /> {p.coverage} m²/4L
          </span>
        </div>

        {/* Durability features */}
        <div className="flex flex-wrap gap-1.5">
          {p.durabilityFeatures.map(f => (
            <span key={f} className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-cherry/8 border border-cherry/15 text-[9px] font-semibold text-cherry/80">
              <ShieldCheck size={8} /> {f}
            </span>
          ))}
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <Stars rating={p.rating} />
          <span className="text-xs font-bold text-charcoal">{p.rating.toFixed(1)}</span>
          <span className="text-xs text-charcoal/40">({p.reviews.toLocaleString()})</span>
        </div>

        {/* Surface suggestion */}
        <p className="text-[11px] text-charcoal/45 flex items-center gap-1">
          <Sun size={10} /> {p.surfaceSuggestion}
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
  const wb = WEATHER_BADGE[p.weatherResistance]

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
        <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-charcoal/80 text-cream text-[8px] font-bold">{p.warranty}</span>
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0 grid gap-1.5">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-widest text-charcoal/40">{p.brand}</span>
          <span className="w-1 h-1 rounded-full bg-charcoal/20" />
          <span className="text-[10px] text-charcoal/40">{p.colorFamily}</span>
          <span className={`ml-auto px-2 py-0.5 rounded-full text-[9px] font-bold ${wb.classes}`}>{p.weatherResistance} Protection</span>
        </div>
        <h3 className="font-display font-bold text-base truncate">{p.name}</h3>
        <p className="text-xs text-charcoal/55 truncate max-w-sm">{p.desc}</p>
        <div className="flex items-center gap-2 flex-wrap">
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
        <div className="flex flex-wrap gap-1.5">
          {p.durabilityFeatures.slice(0, 3).map(f => (
            <span key={f} className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-cherry/8 border border-cherry/15 text-[9px] font-semibold text-cherry/80">
              <ShieldCheck size={8} /> {f}
            </span>
          ))}
        </div>
      </div>

      {/* Swatch */}
      <div className="shrink-0 hidden sm:flex flex-col items-center gap-1.5">
        <span className="w-10 h-10 rounded-full border-2 border-charcoal shadow-chunky-sm" style={{ backgroundColor: p.swatch }} />
        <span className="text-[9px] text-charcoal/40 text-center w-12 leading-tight">{p.swatchName}</span>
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
          <button onClick={handleAdd} className={`flex items-center gap-1.5 px-4 py-2 rounded-full border-2 text-xs font-bold transition-all ${added ? 'bg-teal text-cream border-teal' : 'bg-charcoal text-cream border-charcoal hover:bg-cherry hover:border-cherry'}`}>
            {added ? <><CheckCircle2 size={12} /> Added</> : <><ShoppingCart size={12} /> Add to Cart</>}
          </button>
        </div>
      </div>
    </article>
  )
}

/* ─────────────────────────────────────────────
   FILTER SECTION ACCORDION
───────────────────────────────────────────── */
function FilterSection({ title, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="border-b border-charcoal/10 pb-5 mb-5 last:border-none last:mb-0 last:pb-0">
      <button onClick={() => setOpen(o => !o)} className="flex items-center justify-between w-full mb-4 group">
        <span className="text-xs font-bold uppercase tracking-widest text-charcoal/55 group-hover:text-charcoal transition-colors">{title}</span>
        {open ? <ChevronUp size={13} className="text-charcoal/35" /> : <ChevronDown size={13} className="text-charcoal/35" />}
      </button>
      {open && children}
    </div>
  )
}

/* ─────────────────────────────────────────────
   FILTER SIDEBAR
───────────────────────────────────────────── */
function FilterSidebar({ filters, setFilters, onClose }) {
  const activeCount = filters.brands.length + filters.finishes.length + filters.colorFamilies.length + filters.weatherResistance.length + (filters.inStockOnly ? 1 : 0)

  const toggleMulti = (key, val) =>
    setFilters(f => ({ ...f, [key]: f[key].includes(val) ? f[key].filter(v => v !== val) : [...f[key], val] }))

  const clearAll = () => setFilters({ brands: [], finishes: [], colorFamilies: [], weatherResistance: [], minPrice: 0, maxPrice: 7000, inStockOnly: false })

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
          {activeCount > 0 && <button onClick={clearAll} className="text-xs font-semibold text-cherry hover:underline">Clear all</button>}
          {onClose && (
            <button onClick={onClose} className="md:hidden w-8 h-8 rounded-full border-2 border-charcoal grid place-items-center hover:bg-charcoal hover:text-cream transition-all">
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Weather Resistance */}
      <FilterSection title="Weather Resistance">
        <div className="grid gap-2">
          {WEATHER_RESISTANCE.map(r => {
            const wb = WEATHER_BADGE[r]
            const active = filters.weatherResistance.includes(r)
            return (
              <button key={r} onClick={() => toggleMulti('weatherResistance', r)}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-xl border-2 text-sm font-semibold transition-all ${active ? 'border-charcoal bg-charcoal text-cream shadow-chunky-sm' : 'border-charcoal/15 hover:border-charcoal/40'}`}>
                <ShieldCheck size={14} className={active ? 'text-marigold' : 'text-charcoal/40'} />
                <span className="flex-1 text-left">{r}</span>
                {r === 'Extreme' && <span className="text-[10px]">⚡</span>}
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${active ? 'bg-white/20' : wb.classes}`}>
                  {EXTERIOR_PRODUCTS.filter(p => p.weatherResistance === r).length}
                </span>
              </button>
            )
          })}
        </div>
      </FilterSection>

      {/* Colour Family */}
      <FilterSection title="Colour Family">
        <div className="grid grid-cols-3 gap-2">
          {COLOR_FAMILIES.map(({ name, swatch }) => {
            const active = filters.colorFamilies.includes(name)
            return (
              <button key={name} title={name} onClick={() => toggleMulti('colorFamilies', name)}
                className={`relative flex flex-col items-center gap-1.5 p-2 rounded-xl border-2 transition-all ${active ? 'border-charcoal shadow-chunky-sm' : 'border-transparent hover:border-charcoal/30'}`}>
                <span className={`w-9 h-9 rounded-full border-2 border-charcoal shadow-chunky-sm transition-transform ${active ? 'scale-110' : ''}`} style={{ backgroundColor: swatch }} />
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
              <div onClick={() => toggleMulti('brands', b)}
                className={`w-5 h-5 rounded border-2 border-charcoal flex items-center justify-center transition-all cursor-pointer ${filters.brands.includes(b) ? 'bg-charcoal' : 'group-hover:bg-charcoal/10'}`}>
                {filters.brands.includes(b) && <CheckCircle2 size={11} className="text-cream" />}
              </div>
              <span className="text-sm font-medium text-charcoal/75 group-hover:text-charcoal">{b}</span>
              <span className="ml-auto text-xs text-charcoal/35">{EXTERIOR_PRODUCTS.filter(p => p.brand === b).length}</span>
            </label>
          ))}
        </div>
      </FilterSection>

      {/* Finish */}
      <FilterSection title="Finish Type">
        <div className="flex flex-wrap gap-2">
          {FINISHES.map(f => (
            <button key={f} onClick={() => toggleMulti('finishes', f)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border-2 transition-all ${filters.finishes.includes(f) ? 'bg-charcoal text-cream border-charcoal' : 'border-charcoal/20 text-charcoal/65 hover:border-charcoal'}`}>
              {f}
            </button>
          ))}
        </div>
      </FilterSection>

      {/* Price Range */}
      <FilterSection title="Price Range">
        <div className="grid gap-3">
          <div className="flex items-center justify-between text-sm">
            <span className="font-bold">₹{filters.minPrice.toLocaleString()}</span>
            <span className="text-charcoal/40 text-xs">to</span>
            <span className="font-bold">₹{filters.maxPrice.toLocaleString()}</span>
          </div>
          <input type="range" min={4500} max={7000} step={100}
            value={filters.maxPrice}
            onChange={e => setFilters(f => ({ ...f, maxPrice: Number(e.target.value) }))}
            className="w-full accent-charcoal cursor-pointer" />
          <div className="flex gap-1.5">
            {[{ label: '≤₹5k', val: 5000 }, { label: '≤₹5.5k', val: 5500 }, { label: 'Any', val: 7000 }].map(({ label, val }) => (
              <button key={label} onClick={() => setFilters(f => ({ ...f, maxPrice: val }))}
                className={`flex-1 py-1.5 rounded-full text-xs font-semibold border-2 transition-all ${filters.maxPrice === val ? 'bg-charcoal text-cream border-charcoal' : 'border-charcoal/20 hover:border-charcoal'}`}>
                {label}
              </button>
            ))}
          </div>
        </div>
      </FilterSection>

      {/* Availability */}
      <FilterSection title="Availability" defaultOpen={false}>
        <label className="flex items-center gap-3 cursor-pointer">
          <div onClick={() => setFilters(f => ({ ...f, inStockOnly: !f.inStockOnly }))}
            className={`w-10 h-6 rounded-full border-2 border-charcoal relative transition-all cursor-pointer ${filters.inStockOnly ? 'bg-cherry border-cherry' : 'bg-charcoal/10'}`}>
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
    ...filters.weatherResistance.map(w => ({ label: `${w} Protection`, rm: () => setFilters(f => ({ ...f, weatherResistance: f.weatherResistance.filter(x => x !== w) })) })),
    ...filters.colorFamilies.map(c => ({ label: c, rm: () => setFilters(f => ({ ...f, colorFamilies: f.colorFamilies.filter(x => x !== c) })) })),
    ...filters.brands.map(b => ({ label: b, rm: () => setFilters(f => ({ ...f, brands: f.brands.filter(x => x !== b) })) })),
    ...filters.finishes.map(fn => ({ label: fn, rm: () => setFilters(f => ({ ...f, finishes: f.finishes.filter(x => x !== fn) })) })),
    ...(filters.inStockOnly ? [{ label: 'In Stock Only', rm: () => setFilters(f => ({ ...f, inStockOnly: false })) }] : []),
    ...(filters.maxPrice < 7000 ? [{ label: `≤ ₹${filters.maxPrice.toLocaleString()}`, rm: () => setFilters(f => ({ ...f, maxPrice: 7000 })) }] : []),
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
export default function ExteriorPaintsPage() {
  const [search,     setSearch]     = useState('')
  const [sort,       setSort]       = useState('featured')
  const [view,       setView]       = useState('grid')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [filters,    setFilters]    = useState({
    brands: [], finishes: [], colorFamilies: [], weatherResistance: [],
    minPrice: 0, maxPrice: 7000, inStockOnly: false,
  })
  const searchRef = useRef(null)

  const results = useMemo(() => {
    let list = EXTERIOR_PRODUCTS

    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.finish.toLowerCase().includes(q) ||
        p.swatchName.toLowerCase().includes(q) ||
        p.colorFamily.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        p.surfaceSuggestion.toLowerCase().includes(q) ||
        p.durabilityFeatures.some(d => d.toLowerCase().includes(q))
      )
    }
    if (filters.weatherResistance.length) list = list.filter(p => filters.weatherResistance.includes(p.weatherResistance))
    if (filters.colorFamilies.length)     list = list.filter(p => filters.colorFamilies.includes(p.colorFamily))
    if (filters.brands.length)            list = list.filter(p => filters.brands.includes(p.brand))
    if (filters.finishes.length)          list = list.filter(p => filters.finishes.includes(p.finish))
    list = list.filter(p => p.price >= filters.minPrice && p.price <= filters.maxPrice)
    if (filters.inStockOnly)              list = list.filter(p => p.stock === 'In Stock')

    switch (sort) {
      case 'rating':     return [...list].sort((a, b) => b.rating - a.rating)
      case 'reviews':    return [...list].sort((a, b) => b.reviews - a.reviews)
      case 'price-asc':  return [...list].sort((a, b) => a.price - b.price)
      case 'price-desc': return [...list].sort((a, b) => b.price - a.price)
      case 'warranty':   return [...list].sort((a, b) => (WARRANTY_YEARS[b.warranty] || 0) - (WARRANTY_YEARS[a.warranty] || 0))
      case 'new':        return [...list].sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0))
      default:           return [...list].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
    }
  }, [search, sort, filters])

  return (
    <div className="min-h-screen bg-cream overflow-x-hidden">

      {/* ══ HERO ══ */}
      <section className="relative overflow-hidden bg-charcoal text-cream section-pad py-16 md:py-24">
        {/* Blobs */}
        <div className="pointer-events-none absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-cherry/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-0 w-96 h-96 rounded-full bg-marigold/15 blur-3xl" />
        <div className="pointer-events-none absolute top-1/3 right-1/4 w-72 h-72 rounded-full bg-teal/10 blur-3xl" />
        {/* Drips */}
        {[
          { right: 'right-16', h: 'h-20', color: 'bg-cherry/55' },
          { right: 'right-32', h: 'h-14', color: 'bg-marigold/50' },
          { right: 'right-48', h: 'h-28', color: 'bg-teal/35' },
          { right: 'right-64', h: 'h-10', color: 'bg-cherry/30' },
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
            <span className="text-cream/80">Exterior Paints</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <div className="max-w-2xl">
              {/* Badges */}
              <div className="flex flex-wrap gap-2 mb-5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cherry/20 border border-cherry/40 text-cherry text-xs font-bold uppercase tracking-wider">
                  <Sun size={11} /> Exterior Collection
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-marigold/20 border border-marigold/40 text-marigold text-xs font-bold uppercase tracking-wider">
                  <ShieldCheck size={11} /> Up to 12-Year Warranty
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal/20 border border-teal/40 text-teal text-xs font-bold uppercase tracking-wider">
                  <CloudRain size={11} /> Monsoon-Tested
                </span>
              </div>

              <h1 className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl leading-[1.04] mb-5">
                Exterior{' '}
                <span className="relative inline-block">
                  <span className="text-cherry">Paints</span>
                  <svg className="absolute -bottom-2 left-0 w-full" height="10" viewBox="0 0 300 10" preserveAspectRatio="none">
                    <path d="M0 7 Q75 2 150 7 T300 7" stroke="#E5484D" strokeWidth="3.5" fill="none" strokeLinecap="round" />
                  </svg>
                </span>
              </h1>

              <p className="text-cream/62 text-lg leading-relaxed mb-8">
                {EXTERIOR_PRODUCTS.length} all-weather exterior paints engineered for Indian conditions — UV-stabilised pigments, crack-resistant formula, and up to 12 years of protection.
              </p>

              {/* Search */}
              <div className="relative">
                <Search size={17} className="absolute left-5 top-1/2 -translate-y-1/2 text-cream/40 pointer-events-none" />
                <input
                  ref={searchRef}
                  id="exterior-search"
                  type="text"
                  placeholder="Search by colour, finish, surface type, or feature…"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="w-full pl-12 pr-12 py-4 rounded-2xl bg-white/10 border-2 border-cream/20 text-cream placeholder-cream/35 font-medium focus:outline-none focus:border-cherry/60 focus:bg-white/15 transition-all backdrop-blur-sm text-sm"
                />
                {search && (
                  <button onClick={() => setSearch('')}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white/20 grid place-items-center hover:bg-cherry/50 transition-colors">
                    <X size={12} className="text-cream" />
                  </button>
                )}
              </div>
            </div>

            {/* Stat cards */}
            <div className="grid grid-cols-2 gap-3 shrink-0">
              {[
                { icon: Sun,         value: `${EXTERIOR_PRODUCTS.length}`,  label: 'Shades'           },
                { icon: Award,       value: '12 Yrs',                        label: 'Max Warranty'     },
                { icon: CloudRain,   value: 'Extreme',                       label: 'Weather Rating'   },
                { icon: Thermometer, value: 'All Climates',                  label: 'Tested For'       },
              ].map(({ icon: Icon, value, label }) => (
                <div key={label} className="flex flex-col gap-2 px-4 py-3 rounded-2xl bg-white/8 border border-white/12 backdrop-blur-sm">
                  <Icon size={16} className="text-cherry" />
                  <p className="font-display font-bold text-lg leading-none">{value}</p>
                  <p className="text-cream/45 text-[10px] font-medium">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ WEATHER RESISTANCE QUICK FILTER ══ */}
      <div className="sticky top-20 z-30 bg-cream/95 backdrop-blur border-b-2 border-charcoal/10 shadow-sm">
        <div className="section-pad max-w-7xl mx-auto py-3 flex items-center gap-3 overflow-x-auto">
          {/* All */}
          <button
            onClick={() => setFilters(f => ({ ...f, weatherResistance: [], colorFamilies: [] }))}
            className={`flex items-center gap-2 px-4 py-2 rounded-full border-2 text-sm font-semibold whitespace-nowrap transition-all shrink-0 ${filters.weatherResistance.length === 0 && filters.colorFamilies.length === 0 ? 'bg-charcoal text-cream border-charcoal shadow-chunky-sm' : 'border-charcoal/20 bg-white hover:border-charcoal hover:shadow-chunky-sm'}`}
          >
            <LayoutGrid size={13} /> All Products
            <span className="text-[10px] opacity-60">({EXTERIOR_PRODUCTS.length})</span>
          </button>

          {/* Weather resistance pills */}
          {WEATHER_RESISTANCE.map(r => {
            const active = filters.weatherResistance.includes(r)
            const count = EXTERIOR_PRODUCTS.filter(p => p.weatherResistance === r).length
            const icons = { Standard: Wind, High: CloudRain, Extreme: Zap }
            const Icon = icons[r]
            return (
              <button key={r} onClick={() => {
                setFilters(f => ({
                  ...f, weatherResistance: active ? f.weatherResistance.filter(w => w !== r) : [...f.weatherResistance, r]
                }))
              }}
                className={`flex items-center gap-2 px-4 py-2 rounded-full border-2 text-sm font-semibold whitespace-nowrap transition-all shrink-0 ${active ? 'bg-charcoal text-cream border-charcoal shadow-chunky-sm' : 'border-charcoal/20 bg-white hover:border-charcoal hover:shadow-chunky-sm'}`}>
                <Icon size={13} />
                {r} Protection
                <span className="text-[10px] opacity-50">({count})</span>
              </button>
            )
          })}

          {/* Colour family pills */}
          {COLOR_FAMILIES.map(({ name, swatch }) => {
            const active = filters.colorFamilies.includes(name)
            const count = EXTERIOR_PRODUCTS.filter(p => p.colorFamily === name).length
            return (
              <button key={name} onClick={() => {
                setFilters(f => ({
                  ...f, colorFamilies: active ? f.colorFamilies.filter(c => c !== name) : [...f.colorFamilies, name]
                }))
              }}
                className={`flex items-center gap-2 px-4 py-2 rounded-full border-2 text-sm font-semibold whitespace-nowrap transition-all shrink-0 ${active ? 'bg-charcoal text-cream border-charcoal shadow-chunky-sm' : 'border-charcoal/20 bg-white hover:border-charcoal hover:shadow-chunky-sm'}`}>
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

          {/* ── SIDEBAR (desktop) ── */}
          <div className="hidden lg:block w-64 shrink-0 sticky top-36">
            <div className="rounded-3xl border-2 border-charcoal bg-white shadow-chunky p-6">
              <FilterSidebar filters={filters} setFilters={setFilters} />
            </div>
            {/* Weather guide card */}
            <div className="mt-4 rounded-2xl border-2 border-cherry bg-cherry/8 p-5">
              <CloudRain size={18} className="text-cherry mb-2" />
              <p className="font-display font-bold text-sm mb-1">Which protection level?</p>
              <p className="text-xs text-charcoal/55 leading-relaxed mb-3">
                <strong>Extreme</strong> for coastal/high-rainfall · <strong>High</strong> for most Indian cities · <strong>Standard</strong> for sheltered areas
              </p>
              <Link to="/faq" className="flex items-center gap-1.5 text-xs font-bold text-cherry hover:underline">
                See full guide <ArrowRight size={11} />
              </Link>
            </div>
          </div>

          {/* ── PRODUCTS PANEL ── */}
          <div className="flex-1 min-w-0">

            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div className="flex items-center gap-3">
                <button onClick={() => setMobileOpen(true)}
                  className="lg:hidden flex items-center gap-2 px-4 py-2.5 rounded-full border-2 border-charcoal bg-white text-sm font-semibold hover:bg-charcoal hover:text-cream transition-all shadow-chunky-sm">
                  <Filter size={14} /> Filters
                  {(filters.brands.length + filters.finishes.length + filters.colorFamilies.length + filters.weatherResistance.length + (filters.inStockOnly ? 1 : 0)) > 0 && (
                    <span className="w-5 h-5 rounded-full bg-cherry text-cream text-[10px] font-bold grid place-items-center">
                      {filters.brands.length + filters.finishes.length + filters.colorFamilies.length + filters.weatherResistance.length + (filters.inStockOnly ? 1 : 0)}
                    </span>
                  )}
                </button>
                <p className="text-sm text-charcoal/55">
                  <strong className="text-charcoal">{results.length}</strong> products
                  {search && <> for "<strong className="text-cherry">{search}</strong>"</>}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {/* Sort */}
                <div className="relative">
                  <Tag size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal/40 pointer-events-none" />
                  <select id="sort-select" value={sort} onChange={e => setSort(e.target.value)}
                    className="pl-8 pr-7 py-2.5 rounded-full border-2 border-charcoal/20 bg-white text-sm font-semibold focus:outline-none focus:border-charcoal appearance-none cursor-pointer">
                    {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                  <ChevronDown size={11} className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal/40 pointer-events-none" />
                </div>

                {/* View toggle */}
                <div className="flex rounded-full border-2 border-charcoal/20 bg-white overflow-hidden">
                  {[{ v: 'grid', Icon: Grid3x3 }, { v: 'list', Icon: List }].map(({ v, Icon }) => (
                    <button key={v} onClick={() => setView(v)} aria-label={`${v} view`}
                      className={`w-9 h-9 grid place-items-center transition-all ${view === v ? 'bg-charcoal text-cream' : 'hover:bg-charcoal/5'}`}>
                      <Icon size={14} />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Active chips */}
            <ActiveChips filters={filters} setFilters={setFilters} />

            {/* Featured banner when no filters */}
            {!search && filters.brands.length === 0 && filters.finishes.length === 0 && filters.colorFamilies.length === 0 && filters.weatherResistance.length === 0 && (
              <div className="mb-8 rounded-3xl border-2 border-charcoal bg-gradient-to-r from-cherry/10 via-cream to-marigold/10 p-6 flex flex-wrap items-center justify-between gap-4 shadow-chunky-sm">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <TrendingUp size={14} className="text-cherry" />
                    <span className="text-xs font-bold uppercase tracking-widest text-charcoal/50">Monsoon Season Bestsellers</span>
                  </div>
                  <p className="font-display font-bold text-xl">Slate Storm & Monsoon Shield White are our most weatherproof picks</p>
                  <p className="text-sm text-charcoal/55 mt-0.5">Both carry 12-year warranty — our longest guarantee ever</p>
                </div>
                <Link to="/reviews"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full border-2 border-charcoal bg-white font-semibold text-sm hover:bg-charcoal hover:text-cream transition-all shadow-chunky-sm shrink-0">
                  Customer stories <ArrowRight size={13} />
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
                <p className="font-display font-bold text-xl text-charcoal/40 mb-1">No exterior paints found</p>
                <p className="text-sm text-charcoal/30 mb-6">Try adjusting your search or filters</p>
                <div className="flex flex-wrap gap-3 justify-center">
                  <button
                    onClick={() => { setSearch(''); setFilters({ brands: [], finishes: [], colorFamilies: [], weatherResistance: [], minPrice: 0, maxPrice: 7000, inStockOnly: false }) }}
                    className="px-6 py-3 rounded-full bg-charcoal text-cream font-semibold text-sm hover:bg-cherry transition-all shadow-chunky-sm">
                    Clear all filters
                  </button>
                  <Link to="/contact"
                    className="px-6 py-3 rounded-full border-2 border-charcoal bg-white font-semibold text-sm hover:bg-charcoal hover:text-cream transition-all shadow-chunky-sm">
                    Ask an expert
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ══ MOBILE DRAWER ══ */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-charcoal/60 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-80 max-w-full bg-cream border-l-2 border-charcoal overflow-y-auto">
            <div className="p-6">
              <FilterSidebar filters={filters} setFilters={setFilters} onClose={() => setMobileOpen(false)} />
            </div>
            <div className="sticky bottom-0 p-4 bg-cream border-t-2 border-charcoal/10">
              <button onClick={() => setMobileOpen(false)}
                className="w-full py-3.5 rounded-full bg-cherry text-cream font-bold border-2 border-cherry shadow-chunky hover:bg-cherry-dark transition-all">
                View {results.length} results
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ══ DURABILITY FEATURES STRIP ══ */}
      <section className="border-t-2 border-charcoal/10 bg-white py-10 section-pad">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: Sun,         color: 'text-marigold', title: 'UV-Stabilised Pigments', body: 'Stay true to colour for 10–12 years in direct Indian sunlight.' },
            { icon: CloudRain,   color: 'text-teal',     title: 'Monsoon-Tested Formula', body: 'Won\'t crack, peel, or blister through repeated wet–dry cycles.' },
            { icon: Wind,        color: 'text-cherry',   title: 'Storm-Proof Adhesion',   body: 'Military-spec bonding technology resists wind-driven rain.' },
            { icon: Clock,       color: 'text-plum',     title: 'Up to 12-Year Warranty', body: 'Industry-leading coverage. We stand behind every tin we sell.' },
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
      <section className="bg-charcoal text-cream py-14 md:py-20 section-pad border-t-2 border-charcoal">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-3xl border-2 border-cream/15 bg-white/5 p-10 md:p-14 flex flex-wrap items-center justify-between gap-8 relative overflow-hidden">
            <div className="pointer-events-none absolute -top-20 -left-20 w-72 h-72 rounded-full bg-cherry/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-10 right-0 w-56 h-56 rounded-full bg-marigold/10 blur-3xl" />
            <div className="relative">
              <p className="text-xs font-bold uppercase tracking-widest text-cherry mb-3">Expert Advice, Free</p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl leading-tight mb-4">
                Not sure which exterior<br />
                <span className="text-cherry">formula is right for you?</span>
              </h2>
              <p className="text-cream/65 max-w-md leading-relaxed mb-5">
                Our weather-resistance specialists will assess your location, climate zone, and surface type — then recommend the perfect paint. Free 30-minute consultation.
              </p>
              <div className="flex flex-wrap gap-4 text-sm text-cream/60">
                {['Free colour samples', 'Climate zone assessment', '12-year warranty options'].map(b => (
                  <span key={b} className="flex items-center gap-2"><CheckCircle2 size={14} className="text-teal" /> {b}</span>
                ))}
              </div>
            </div>
            <div className="relative flex flex-col gap-3 shrink-0">
              <Link to="/contact"
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-cherry text-cream font-display font-bold border-2 border-cream/20 shadow-chunky hover:translate-y-0.5 hover:shadow-chunky-sm transition-all">
                <Sparkles size={16} /> Get Free Consultation
              </Link>
              <Link to="/reviews"
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/10 text-cream font-semibold border-2 border-cream/20 hover:bg-white/20 transition-all">
                See customer projects <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
