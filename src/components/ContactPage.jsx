import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Mail, Phone, MapPin, Clock, Send, CheckCircle2,
  MessageSquare, ChevronDown, ChevronRight, Sparkles,
  Instagram, Twitter, Facebook, ArrowRight, Headphones,
  Package, Droplets, ShieldCheck, AlertCircle, Loader2,
} from 'lucide-react'

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */
const STORE_LOCATIONS = [
  {
    id: 1,
    name: 'Huelo Studio — Bandra',
    address: '14 Hill Road, Bandra West, Mumbai 400050',
    phone: '+91 22 4567 8900',
    email: 'bandra@huelopaints.com',
    hours: [
      { day: 'Mon – Fri', time: '9:00 am – 7:00 pm' },
      { day: 'Saturday',  time: '9:00 am – 6:00 pm' },
      { day: 'Sunday',    time: '11:00 am – 5:00 pm' },
    ],
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.318!2d72.8282!3d19.0596!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDAzJzM0LjYiTiA3MsKwNDknNDEuNSJF!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin',
    badge: 'Flagship',
    badgeColor: 'bg-cherry',
    accent: '#E5484D',
  },
  {
    id: 2,
    name: 'Huelo Studio — Koramangala',
    address: '80 Feet Road, 4th Block, Koramangala, Bengaluru 560034',
    phone: '+91 80 4567 1234',
    email: 'koramangala@huelopaints.com',
    hours: [
      { day: 'Mon – Fri', time: '9:00 am – 7:00 pm' },
      { day: 'Saturday',  time: '10:00 am – 6:00 pm' },
      { day: 'Sunday',    time: '11:00 am – 4:00 pm' },
    ],
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.598!2d77.6245!3d12.9352!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU2JzA2LjciTiA3N8KwMzQnNDguMiJF!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin',
    badge: 'New',
    badgeColor: 'bg-teal',
    accent: '#177E89',
  },
]

const SUPPORT_CHANNELS = [
  {
    icon: Phone,
    label: 'Call Us',
    value: '+91 22 4567 8900',
    sub: 'Mon–Sat · 9 am – 7 pm',
    href: 'tel:+912245678900',
    color: 'bg-cherry text-cream',
    hoverBg: 'hover:bg-cherry',
  },
  {
    icon: Mail,
    label: 'Email Us',
    value: 'hello@huelopaints.com',
    sub: 'Reply within 24 hours',
    href: 'mailto:hello@huelopaints.com',
    color: 'bg-teal text-cream',
    hoverBg: 'hover:bg-teal',
  },
  {
    icon: MessageSquare,
    label: 'Live Chat',
    value: 'Chat now on site',
    sub: 'Usually replies in minutes',
    href: '#chat',
    color: 'bg-marigold text-charcoal',
    hoverBg: 'hover:bg-marigold',
  },
  {
    icon: Headphones,
    label: 'Colour Advice',
    value: 'Book a free call',
    sub: '30-min expert consultation',
    href: '#book',
    color: 'bg-plum text-cream',
    hoverBg: 'hover:bg-plum',
  },
]

const FAQ_ITEMS = [
  {
    q: 'How long does delivery take?',
    a: 'Standard orders placed before 2 pm ship same day and arrive next business day. Remote pin codes may take 2–3 days. Free shipping on orders above ₹2,000.',
  },
  {
    q: 'Can I order a paint sample before buying?',
    a: 'Yes — we ship 8 oz (240 ml) samples for just ₹200. You can order up to 5 shades per order. Samples arrive in 1–2 days and let you see the true colour on your wall.',
  },
  {
    q: 'What if the colour does not match the swatch online?',
    a: 'Screens vary. We always recommend ordering a sample first. If your order arrives and the colour is genuinely different from what we described, we will replace it free of charge under our Colour Promise.',
  },
  {
    q: 'Do you offer bulk / trade discounts?',
    a: 'Absolutely. Contractors, interior designers, and trade professionals get 15–25% off. Email us at trade@huelopaints.com with your business details to get set up.',
  },
  {
    q: 'How do I calculate how much paint I need?',
    a: 'Use our free Coverage Calculator on the site. As a rule of thumb, 1 gallon covers ~400 sq ft per coat. Measure length × height of your walls, subtract doors and windows, and divide by 400.',
  },
  {
    q: "Are your paints safe for nurseries and children's rooms?",
    a: 'Yes — our entire Interior range is Zero-VOC and certified by Greenguard Gold. They are safe for use in nurseries, schools, and spaces with young children or allergy sufferers.',
  },
]

const TOPICS = [
  'General Enquiry',
  'Order Status / Tracking',
  'Colour Matching',
  'Trade / Bulk Order',
  'Returns & Refunds',
  'Technical / Coverage Help',
  'Press & Partnerships',
  'Other',
]

/* ─────────────────────────────────────────────
   HERO
───────────────────────────────────────────── */
function ContactHero() {
  return (
    <section className="relative overflow-hidden bg-charcoal text-cream py-20 md:py-28 section-pad">
      {/* Blobs */}
      <div className="pointer-events-none absolute -top-28 -left-28 w-96 h-96 rounded-full bg-cherry/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 right-0 w-80 h-80 rounded-full bg-teal/20 blur-3xl" />
      <div className="pointer-events-none absolute top-1/2 right-1/4 w-64 h-64 rounded-full bg-marigold/10 blur-3xl" />
      {/* Paint drip accents */}
      <div className="pointer-events-none absolute top-0 right-20 w-1.5 h-20 bg-cherry/50 rounded-b-full" />
      <div className="pointer-events-none absolute top-0 right-36 w-1 h-14 bg-marigold/40 rounded-b-full" />
      <div className="pointer-events-none absolute top-0 right-52 w-1.5 h-24 bg-teal/40 rounded-b-full" />

      <div className="relative max-w-7xl mx-auto">
        <div className="flex flex-wrap gap-2 mb-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-marigold/20 border border-marigold/40 text-marigold text-xs font-semibold uppercase tracking-wider">
            <Sparkles size={12} /> We're here to help
          </span>
        </div>

        <h1 className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl leading-[1.05] mb-6">
          Get in{' '}
          <span className="relative inline-block">
            <span className="text-marigold">Touch</span>
            <svg className="absolute -bottom-2 left-0 w-full" height="12" viewBox="0 0 200 12" preserveAspectRatio="none">
              <path d="M0 8 Q50 2 100 8 T200 8" stroke="#F2B705" strokeWidth="4" fill="none" strokeLinecap="round" />
            </svg>
          </span>
        </h1>

        <p className="text-cream/70 max-w-xl text-lg md:text-xl leading-relaxed mb-10">
          Whether you need colour advice, help with an order, or just want to talk paint — our team is ready. Real people, real answers, fast.
        </p>

        {/* Quick stats */}
        <div className="flex flex-wrap gap-8">
          {[
            { icon: Clock,       value: '< 24h',    label: 'Email Response' },
            { icon: Headphones,  value: 'Live',      label: 'Chat Support'  },
            { icon: ShieldCheck, value: '40,000+',   label: 'Happy Painters' },
          ].map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 grid place-items-center">
                <Icon size={18} className="text-marigold" />
              </div>
              <div>
                <p className="font-display font-bold text-lg leading-none">{value}</p>
                <p className="text-cream/50 text-xs mt-0.5">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   SUPPORT CHANNELS STRIP
───────────────────────────────────────────── */
function SupportChannels() {
  return (
    <section className="section-pad max-w-7xl mx-auto py-14">
      <div className="text-center mb-10">
        <p className="text-xs font-bold uppercase tracking-widest text-charcoal/50 mb-2">How to reach us</p>
        <h2 className="font-display font-bold text-3xl sm:text-4xl">Choose your channel</h2>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {SUPPORT_CHANNELS.map(({ icon: Icon, label, value, sub, href, color, hoverBg }) => (
          <a
            key={label}
            href={href}
            className={`group flex flex-col items-start gap-4 p-7 rounded-3xl border-2 border-charcoal bg-white shadow-chunky-sm hover:shadow-chunky hover:-translate-y-1 transition-all duration-200`}
          >
            <span className={`w-12 h-12 rounded-2xl border-2 border-charcoal grid place-items-center shadow-chunky-sm ${color} group-hover:scale-110 transition-transform`}>
              <Icon size={22} />
            </span>
            <div className="flex-1">
              <p className="font-display font-bold text-lg leading-tight">{label}</p>
              <p className="font-semibold text-sm text-cherry mt-1">{value}</p>
              <p className="text-xs text-charcoal/50 mt-0.5">{sub}</p>
            </div>
            <div className="flex items-center gap-1 text-xs font-semibold text-charcoal/50 group-hover:text-charcoal transition-colors">
              Connect <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   CONTACT FORM
───────────────────────────────────────────── */
function ContactForm() {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', topic: '', message: '', agree: false,
  })
  const [errors, setErrors]   = useState({})
  const [status, setStatus]   = useState('idle') // idle | sending | success | error

  const validate = () => {
    const e = {}
    if (!form.name.trim())    e.name    = 'Your name is required.'
    if (!form.email.trim())   e.email   = 'Your email is required.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Please enter a valid email.'
    if (!form.topic)          e.topic   = 'Please select a topic.'
    if (!form.message.trim()) e.message = 'Please enter your message.'
    if (!form.agree)          e.agree   = 'Please accept our privacy policy.'
    return e
  }

  const handleChange = (field, value) => {
    setForm(f => ({ ...f, [field]: value }))
    if (errors[field]) setErrors(e => { const n = { ...e }; delete n[field]; return n })
  }

  const handleSubmit = (ev) => {
    ev.preventDefault()
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }
    setStatus('sending')
    // Simulate async submission
    setTimeout(() => setStatus('success'), 1800)
  }

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-8 text-center rounded-3xl border-2 border-charcoal bg-white shadow-chunky">
        <div className="w-20 h-20 rounded-full bg-teal/15 border-2 border-teal grid place-items-center mb-6 animate-bounce">
          <CheckCircle2 size={38} className="text-teal" />
        </div>
        <h3 className="font-display font-bold text-3xl mb-3">Message sent!</h3>
        <p className="text-charcoal/60 max-w-sm leading-relaxed mb-8">
          Thank you for reaching out. A member of our team will reply to <strong>{form.email}</strong> within 24 hours.
        </p>
        <button
          onClick={() => { setStatus('idle'); setForm({ name:'', email:'', phone:'', topic:'', message:'', agree: false }) }}
          className="px-7 py-3 rounded-full bg-charcoal text-cream font-semibold border-2 border-charcoal shadow-chunky-sm hover:bg-cherry hover:border-cherry transition-all"
        >
          Send Another Message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-3xl border-2 border-charcoal bg-white shadow-chunky overflow-hidden">
      {/* Form header */}
      <div className="bg-charcoal text-cream px-8 py-7">
        <h2 className="font-display font-bold text-2xl">Send us a message</h2>
        <p className="text-cream/60 text-sm mt-1">We reply to every message within 24 hours.</p>
      </div>

      <div className="p-8 flex flex-col gap-6">
        {/* Name + Email */}
        <div className="grid sm:grid-cols-2 gap-5">
          <Field
            id="contact-name"
            label="Full Name"
            type="text"
            placeholder="Asha Reddy"
            value={form.name}
            onChange={v => handleChange('name', v)}
            error={errors.name}
            required
          />
          <Field
            id="contact-email"
            label="Email Address"
            type="email"
            placeholder="asha@email.com"
            value={form.email}
            onChange={v => handleChange('email', v)}
            error={errors.email}
            required
          />
        </div>

        {/* Phone + Topic */}
        <div className="grid sm:grid-cols-2 gap-5">
          <Field
            id="contact-phone"
            label="Phone Number"
            type="tel"
            placeholder="+91 98765 43210"
            value={form.phone}
            onChange={v => handleChange('phone', v)}
            error={errors.phone}
          />

          {/* Topic select */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-topic" className="text-sm font-semibold text-charcoal">
              Topic <span className="text-cherry">*</span>
            </label>
            <div className="relative">
              <select
                id="contact-topic"
                value={form.topic}
                onChange={e => handleChange('topic', e.target.value)}
                className={`w-full appearance-none px-4 py-3.5 rounded-2xl border-2 bg-cream/50 text-sm font-medium focus:outline-none transition-all ${
                  errors.topic
                    ? 'border-cherry bg-cherry/5 focus:border-cherry'
                    : 'border-charcoal/20 focus:border-charcoal'
                } ${!form.topic ? 'text-charcoal/40' : 'text-charcoal'}`}
              >
                <option value="" disabled>Select a topic…</option>
                {TOPICS.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
              <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-charcoal/40 pointer-events-none" />
            </div>
            {errors.topic && <ErrorMsg msg={errors.topic} />}
          </div>
        </div>

        {/* Message */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-message" className="text-sm font-semibold text-charcoal">
            Message <span className="text-cherry">*</span>
          </label>
          <textarea
            id="contact-message"
            rows={5}
            placeholder="Tell us how we can help — e.g. I need colour advice for a north-facing bedroom..."
            value={form.message}
            onChange={e => handleChange('message', e.target.value)}
            className={`w-full resize-none px-4 py-3.5 rounded-2xl border-2 bg-cream/50 text-sm focus:outline-none transition-all ${
              errors.message
                ? 'border-cherry bg-cherry/5 focus:border-cherry'
                : 'border-charcoal/20 focus:border-charcoal'
            }`}
          />
          <div className="flex items-center justify-between">
            {errors.message ? <ErrorMsg msg={errors.message} /> : <span />}
            <span className="text-xs text-charcoal/35">{form.message.length} chars</span>
          </div>
        </div>

        {/* Privacy checkbox */}
        <div className="flex flex-col gap-1.5">
          <label className="flex items-start gap-3 cursor-pointer group">
            <div className="relative shrink-0 mt-0.5">
              <input
                type="checkbox"
                id="contact-agree"
                checked={form.agree}
                onChange={e => handleChange('agree', e.target.checked)}
                className="peer sr-only"
              />
              <div className={`w-5 h-5 rounded-md border-2 transition-all flex items-center justify-center ${
                form.agree ? 'bg-charcoal border-charcoal' : 'border-charcoal/30 group-hover:border-charcoal'
              }`}>
                {form.agree && <CheckCircle2 size={12} className="text-cream" />}
              </div>
            </div>
            <span className="text-sm text-charcoal/70 leading-relaxed">
              I agree to Huelo's{' '}
              <a href="#" className="text-cherry font-semibold hover:underline">Privacy Policy</a>
              {' '}and consent to being contacted about my enquiry.
            </span>
          </label>
          {errors.agree && <ErrorMsg msg={errors.agree} />}
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={status === 'sending'}
          className={`flex items-center justify-center gap-3 w-full py-4 rounded-2xl border-2 border-charcoal font-display font-bold text-base transition-all duration-200 shadow-chunky hover:translate-y-0.5 hover:shadow-chunky-sm ${
            status === 'sending'
              ? 'bg-charcoal/50 text-cream cursor-wait'
              : 'bg-charcoal text-cream hover:bg-cherry hover:border-cherry'
          }`}
        >
          {status === 'sending' ? (
            <><Loader2 size={20} className="animate-spin" /> Sending…</>
          ) : (
            <><Send size={18} /> Send Message</>
          )}
        </button>
      </div>
    </form>
  )
}

function Field({ id, label, type, placeholder, value, onChange, error, required }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold text-charcoal">
        {label} {required && <span className="text-cherry">*</span>}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={e => onChange(e.target.value)}
        className={`px-4 py-3.5 rounded-2xl border-2 bg-cream/50 text-sm focus:outline-none transition-all placeholder:text-charcoal/35 ${
          error
            ? 'border-cherry bg-cherry/5 focus:border-cherry'
            : 'border-charcoal/20 focus:border-charcoal'
        }`}
      />
      {error && <ErrorMsg msg={error} />}
    </div>
  )
}

function ErrorMsg({ msg }) {
  return (
    <span className="flex items-center gap-1.5 text-xs font-semibold text-cherry">
      <AlertCircle size={12} /> {msg}
    </span>
  )
}

/* ─────────────────────────────────────────────
   STORE CARD + MAP
───────────────────────────────────────────── */
function StoreCard({ store, isActive, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left rounded-3xl border-2 p-6 transition-all duration-200 ${
        isActive
          ? 'border-charcoal bg-charcoal text-cream shadow-chunky'
          : 'border-charcoal/20 bg-white hover:border-charcoal hover:shadow-chunky-sm'
      }`}
    >
      <div className="flex items-start gap-4 mb-4">
        <div className={`w-12 h-12 rounded-2xl border-2 grid place-items-center shrink-0 ${
          isActive ? 'border-cream/30 bg-white/10' : 'border-charcoal bg-charcoal'
        }`}>
          <MapPin size={20} className={isActive ? 'text-marigold' : 'text-cream'} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <h3 className={`font-display font-bold text-base leading-tight ${isActive ? 'text-cream' : 'text-charcoal'}`}>
              {store.name}
            </h3>
            <span className={`px-2 py-0.5 rounded-full border text-[10px] font-bold shrink-0 ${
              isActive
                ? 'border-cream/30 text-cream bg-white/10'
                : `${store.badgeColor} border-charcoal text-cream`
            }`}>
              {store.badge}
            </span>
          </div>
          <p className={`text-sm leading-snug ${isActive ? 'text-cream/70' : 'text-charcoal/60'}`}>
            {store.address}
          </p>
        </div>
      </div>

      <div className={`space-y-2 text-sm ${isActive ? 'text-cream/70' : 'text-charcoal/60'}`}>
        <a
          href={`tel:${store.phone.replace(/\s/g, '')}`}
          className={`flex items-center gap-2 font-medium hover:text-cherry transition-colors ${isActive ? 'text-marigold' : 'text-cherry'}`}
          onClick={e => e.stopPropagation()}
        >
          <Phone size={14} /> {store.phone}
        </a>
        <a
          href={`mailto:${store.email}`}
          className={`flex items-center gap-2 font-medium hover:text-cherry transition-colors ${isActive ? 'text-marigold' : 'text-cherry'}`}
          onClick={e => e.stopPropagation()}
        >
          <Mail size={14} /> {store.email}
        </a>
      </div>

      <div className={`mt-4 pt-4 border-t ${isActive ? 'border-cream/15' : 'border-charcoal/10'}`}>
        <p className={`text-xs font-bold uppercase tracking-wide mb-2 ${isActive ? 'text-cream/50' : 'text-charcoal/40'}`}>
          Opening Hours
        </p>
        <div className="space-y-1">
          {store.hours.map(h => (
            <div key={h.day} className="flex justify-between text-xs gap-4">
              <span className={isActive ? 'text-cream/60' : 'text-charcoal/55'}>{h.day}</span>
              <span className={`font-semibold ${isActive ? 'text-cream' : 'text-charcoal'}`}>{h.time}</span>
            </div>
          ))}
        </div>
      </div>
    </button>
  )
}

function StoreLocations() {
  const [activeStore, setActiveStore] = useState(0)
  const store = STORE_LOCATIONS[activeStore]

  return (
    <section className="bg-charcoal/[0.03] border-y-2 border-charcoal/10 py-16 md:py-20">
      <div className="section-pad max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-charcoal/50 mb-2">Find Us</p>
          <h2 className="font-display font-bold text-4xl sm:text-5xl">Visit a Huelo Studio</h2>
          <p className="text-charcoal/60 mt-3 max-w-lg mx-auto">
            Experience our full colour range in person, get expert advice, and pick up your paint the same day.
          </p>
        </div>

        <div className="grid lg:grid-cols-[380px_1fr] gap-6">
          {/* Store cards */}
          <div className="flex flex-col gap-4">
            {STORE_LOCATIONS.map((s, i) => (
              <StoreCard
                key={s.id}
                store={s}
                isActive={activeStore === i}
                onClick={() => setActiveStore(i)}
              />
            ))}

            {/* Opening badge */}
            <div className="rounded-3xl border-2 border-marigold bg-marigold/10 p-5 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-marigold border-2 border-charcoal grid place-items-center shrink-0">
                <Sparkles size={18} className="text-charcoal" />
              </div>
              <div>
                <p className="font-bold text-sm">New studio opening soon!</p>
                <p className="text-xs text-charcoal/60 mt-0.5">Delhi NCR · Register your interest →</p>
              </div>
            </div>
          </div>

          {/* Map panel */}
          <div className="rounded-3xl border-2 border-charcoal overflow-hidden shadow-chunky flex flex-col min-h-[420px]">
            {/* Map header */}
            <div className="flex items-center justify-between px-6 py-4 bg-white border-b-2 border-charcoal">
              <div className="flex items-center gap-3">
                <MapPin size={18} className="text-cherry" />
                <div>
                  <p className="font-bold text-sm leading-tight">{store.name}</p>
                  <p className="text-xs text-charcoal/50">{store.address}</p>
                </div>
              </div>
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(store.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-charcoal text-cream text-xs font-semibold border-2 border-charcoal hover:bg-cherry hover:border-cherry transition-all shrink-0"
              >
                Directions <ArrowRight size={12} />
              </a>
            </div>

            {/* Embedded map */}
            <div className="relative flex-1 min-h-[320px] bg-charcoal/5">
              <iframe
                key={activeStore}
                title={`Map for ${store.name}`}
                src={store.mapEmbed}
                className="w-full h-full border-0 min-h-[320px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            {/* Map footer */}
            <div className="px-6 py-4 bg-white border-t-2 border-charcoal flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2 text-sm">
                <Clock size={15} className="text-teal shrink-0" />
                <span className="text-charcoal/60">Today:</span>
                <span className="font-semibold">{store.hours[0].time}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Phone size={15} className="text-teal shrink-0" />
                <a href={`tel:${store.phone}`} className="font-semibold hover:text-cherry transition-colors">
                  {store.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   FAQ ACCORDION
───────────────────────────────────────────── */
function FaqItem({ item, isOpen, onToggle }) {
  return (
    <div className={`rounded-2xl border-2 overflow-hidden transition-all duration-200 ${isOpen ? 'border-charcoal shadow-chunky-sm' : 'border-charcoal/20 hover:border-charcoal/50'}`}>
      <button
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <span className="font-display font-bold text-base leading-snug">{item.q}</span>
        <ChevronDown
          size={20}
          className={`shrink-0 text-charcoal/50 transition-transform duration-300 ${isOpen ? 'rotate-180 text-cherry' : ''}`}
        />
      </button>
      {isOpen && (
        <div className="px-6 pb-6 border-t border-charcoal/10 pt-4">
          <p className="text-charcoal/70 text-sm leading-relaxed">{item.a}</p>
        </div>
      )}
    </div>
  )
}

function FaqSection() {
  const [openIdx, setOpenIdx] = useState(0)

  return (
    <section className="section-pad max-w-7xl mx-auto py-16 md:py-20">
      <div className="grid lg:grid-cols-[1fr_1.6fr] gap-12 items-start">
        {/* Left header */}
        <div className="lg:sticky lg:top-28">
          <p className="text-xs font-bold uppercase tracking-widest text-charcoal/50 mb-3">FAQs</p>
          <h2 className="font-display font-bold text-4xl sm:text-5xl leading-tight mb-5">
            Quick<br />answers
          </h2>
          <p className="text-charcoal/60 leading-relaxed mb-8">
            Can't find what you're looking for? Our team is one message away.
          </p>

          <div className="flex flex-col gap-3">
            <a
              href="mailto:hello@huelopaints.com"
              className="flex items-center gap-3 px-5 py-3.5 rounded-full bg-charcoal text-cream font-semibold text-sm border-2 border-charcoal shadow-chunky-sm hover:bg-cherry hover:border-cherry transition-all"
            >
              <Mail size={16} /> Email our team
            </a>
            <a
              href="tel:+912245678900"
              className="flex items-center gap-3 px-5 py-3.5 rounded-full bg-white text-charcoal font-semibold text-sm border-2 border-charcoal shadow-chunky-sm hover:bg-charcoal/5 transition-all"
            >
              <Phone size={16} /> Call us now
            </a>
          </div>

          {/* Social links */}
          <div className="mt-10">
            <p className="text-xs font-bold uppercase tracking-widest text-charcoal/40 mb-4">Find us on social</p>
            <div className="flex items-center gap-3">
              {[
                { Icon: Instagram, href: '#', label: 'Instagram' },
                { Icon: Twitter,   href: '#', label: 'Twitter'   },
                { Icon: Facebook,  href: '#', label: 'Facebook'  },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 rounded-full border-2 border-charcoal/20 grid place-items-center hover:bg-charcoal hover:border-charcoal hover:text-cream transition-all"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right — accordion */}
        <div className="flex flex-col gap-3">
          {FAQ_ITEMS.map((item, i) => (
            <FaqItem
              key={i}
              item={item}
              isOpen={openIdx === i}
              onToggle={() => setOpenIdx(openIdx === i ? -1 : i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   NEWSLETTER / QUICK CONTACT STRIP
───────────────────────────────────────────── */
function NewsletterStrip() {
  const [email, setEmail] = useState('')
  const [done,  setDone]  = useState(false)

  const handleSub = (e) => {
    e.preventDefault()
    if (email.includes('@')) { setDone(true) }
  }

  return (
    <section className="bg-marigold border-y-2 border-charcoal">
      <div className="section-pad max-w-7xl mx-auto py-14 flex flex-wrap items-center justify-between gap-8">
        <div>
          <p className="font-display font-bold text-3xl sm:text-4xl text-charcoal leading-tight">
            Stay in the colour loop
          </p>
          <p className="text-charcoal/70 mt-2">Trend drops, tips, and exclusive offers — straight to your inbox.</p>
        </div>

        {done ? (
          <div className="flex items-center gap-3 px-7 py-4 rounded-full bg-charcoal text-cream font-semibold border-2 border-charcoal">
            <CheckCircle2 size={20} className="text-teal" /> You're subscribed!
          </div>
        ) : (
          <form onSubmit={handleSub} className="flex items-center gap-2 flex-wrap">
            <input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              className="px-5 py-3.5 rounded-full border-2 border-charcoal bg-white text-sm font-medium focus:outline-none min-w-56 placeholder:text-charcoal/40"
            />
            <button
              type="submit"
              className="px-7 py-3.5 rounded-full bg-charcoal text-cream font-semibold border-2 border-charcoal shadow-chunky hover:translate-y-0.5 hover:shadow-chunky-sm transition-all whitespace-nowrap"
            >
              Subscribe →
            </button>
          </form>
        )}
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   MAIN PAGE
───────────────────────────────────────────── */
export default function ContactPage() {
  return (
    <div className="bg-cream min-h-screen overflow-x-hidden">
      <ContactHero />

      <SupportChannels />

      {/* ── Contact Form + Info side-by-side ── */}
      <section className="section-pad max-w-7xl mx-auto py-16 md:py-20">
        <div className="grid lg:grid-cols-[1fr_420px] gap-12 xl:gap-16 items-start">
          {/* Form */}
          <ContactForm />

          {/* Right info panel */}
          <div className="flex flex-col gap-6">
            {/* Head office */}
            <div className="rounded-3xl border-2 border-charcoal bg-white shadow-chunky-sm p-7">
              <div className="flex items-center gap-3 mb-6">
                <span className="w-11 h-11 rounded-2xl bg-charcoal border-2 border-charcoal grid place-items-center">
                  <Package size={20} className="text-cream" />
                </span>
                <div>
                  <p className="font-display font-bold text-lg">Head Office</p>
                  <p className="text-xs text-charcoal/50">Mumbai, India</p>
                </div>
              </div>
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin size={16} className="text-cherry shrink-0 mt-0.5" />
                  <p className="text-charcoal/70 leading-snug">
                    Huelo Paints Pvt. Ltd.<br />
                    Level 4, Maker Maxity,<br />
                    Bandra Kurla Complex,<br />
                    Mumbai 400051, India
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={16} className="text-cherry shrink-0" />
                  <a href="tel:+912245678900" className="font-semibold hover:text-cherry transition-colors">
                    +91 22 4567 8900
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail size={16} className="text-cherry shrink-0" />
                  <a href="mailto:hello@huelopaints.com" className="font-semibold hover:text-cherry transition-colors break-all">
                    hello@huelopaints.com
                  </a>
                </div>
              </div>
            </div>

            {/* Departmental emails */}
            <div className="rounded-3xl border-2 border-charcoal/20 bg-white p-7 shadow-chunky-sm">
              <p className="font-display font-bold text-lg mb-5">Specialist Desks</p>
              <div className="space-y-4">
                {[
                  { dept: 'Trade & Contractors', email: 'trade@huelopaints.com', icon: Package,    color: 'text-teal' },
                  { dept: 'Press & Media',       email: 'press@huelopaints.com', icon: Sparkles,   color: 'text-plum' },
                  { dept: 'Colour Consultancy',  email: 'colour@huelopaints.com',icon: Droplets,   color: 'text-cherry' },
                  { dept: 'Support & Returns',   email: 'support@huelopaints.com',icon: ShieldCheck,color: 'text-marigold-dark' },
                ].map(({ dept, email, icon: Icon, color }) => (
                  <div key={dept} className="flex items-start gap-3">
                    <Icon size={16} className={`${color} shrink-0 mt-0.5`} />
                    <div>
                      <p className="text-xs font-bold text-charcoal/50 uppercase tracking-wide">{dept}</p>
                      <a href={`mailto:${email}`} className="text-sm font-semibold hover:text-cherry transition-colors break-all">
                        {email}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Working hours */}
            <div className="rounded-3xl border-2 border-charcoal/20 bg-charcoal text-cream p-7 shadow-chunky-sm">
              <div className="flex items-center gap-3 mb-5">
                <Clock size={20} className="text-marigold" />
                <p className="font-display font-bold text-lg">Support Hours</p>
              </div>
              <div className="space-y-2.5">
                {[
                  { day: 'Monday – Friday', time: '9:00 am – 7:00 pm' },
                  { day: 'Saturday',        time: '9:00 am – 6:00 pm' },
                  { day: 'Sunday',          time: '11:00 am – 4:00 pm' },
                  { day: 'Public Holidays', time: 'Closed'              },
                ].map(({ day, time }) => (
                  <div key={day} className="flex items-center justify-between text-sm border-b border-cream/10 pb-2.5 last:border-0 last:pb-0">
                    <span className="text-cream/60">{day}</span>
                    <span className={`font-semibold ${time === 'Closed' ? 'text-cherry' : 'text-cream'}`}>{time}</span>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-teal/20 border border-teal/30">
                <div className="w-2.5 h-2.5 rounded-full bg-teal animate-pulse shrink-0" />
                <p className="text-sm font-semibold text-teal">Live chat is available right now</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <StoreLocations />
      <FaqSection />
      <NewsletterStrip />
    </div>
  )
}
