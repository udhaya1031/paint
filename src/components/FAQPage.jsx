import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  ChevronDown, Search, X, HelpCircle, Paintbrush2,
  Truck, RotateCcw, Palette, ShieldCheck, Leaf,
  Phone, Mail, MessageCircle, ArrowRight, Star,
  Sparkles, CheckCircle2, Clock, Package,
} from 'lucide-react'

/* ─────────────────────────────────────────────
   FAQ DATA
───────────────────────────────────────────── */
const FAQ_CATEGORIES = [
  { id: 'all',       label: 'All Questions', icon: HelpCircle   },
  { id: 'products',  label: 'Products',      icon: Paintbrush2  },
  { id: 'ordering',  label: 'Ordering',      icon: Package      },
  { id: 'shipping',  label: 'Shipping',      icon: Truck        },
  { id: 'returns',   label: 'Returns',       icon: RotateCcw    },
  { id: 'colour',    label: 'Colour Help',   icon: Palette      },
  { id: 'technical', label: 'Technical',     icon: ShieldCheck  },
  { id: 'eco',       label: 'Eco & Safety',  icon: Leaf         },
]

const ALL_FAQS = [
  // Products
  {
    id: 1, category: 'products',
    question: 'What types of paint do you sell?',
    answer: `We offer four premium collections:\n\n• **Interior Paints** — Zero-VOC formulas for living rooms, bedrooms, kitchens, and bathrooms. Available in Matte, Eggshell, Satin, and Semi-Gloss finishes.\n• **Exterior Paints** — UV-stabilised, all-weather formulas built to last 10+ years on facades, siding, and masonry.\n• **Wood & Metal Paints** — Self-levelling specialist paints for furniture, fixtures, and metalwork.\n• **Primers** — Professional-grade stain-blocking primers for all surfaces including drywall, wood, and masonry.\n\nEvery product is small-batch mixed to order for maximum freshness and colour accuracy.`,
  },
  {
    id: 2, category: 'products',
    question: 'How many shades do you offer?',
    answer: `We currently offer 150+ curated shades across all four collections, with new colours added each season. Our interior range alone features 80+ shades spanning neutrals, earth tones, jewel tones, and pastels.\n\nEvery shade is available in multiple finishes — so the total number of distinct products is even larger. If you cannot find your dream colour, our Colour Matching service can mix any shade from a photo, swatch, or fabric sample.`,
  },
  {
    id: 3, category: 'products',
    question: 'What finishes are available and how do I choose?',
    answer: `We offer six finish levels, each suited to different surfaces and environments:\n\n• **Flat/Matte** — No sheen; hides surface imperfections beautifully. Best for ceilings and low-traffic bedrooms.\n• **Eggshell** — Very subtle sheen; easy to wipe clean. Ideal for living rooms and dining areas.\n• **Satin** — Soft, smooth sheen; moisture-resistant. Perfect for kitchens, bathrooms, and hallways.\n• **Semi-Gloss** — Higher sheen; very durable and washable. Great for trim, doors, and high-traffic walls.\n• **Gloss** — Maximum sheen; hardest finish. Best for furniture and metalwork.\n• **Flat/Oil-Based** — For exterior masonry and wood requiring deep penetration.\n\nNot sure? Our experts can recommend the right finish for your space — just use the Contact page.`,
  },
  {
    id: 4, category: 'products',
    question: 'How much paint do I need for my room?',
    answer: `As a general guide:\n\n• **One litre** covers approximately 10–12 m² with a single coat on a smooth, primed surface.\n• For a standard bedroom (4m × 4m × 2.5m ceiling), you typically need **5–6 litres** for two coats.\n• For textured or porous walls, add 20–30% more.\n\nUse our **Coverage Calculator** on the Contact page for a precise estimate based on your room dimensions, number of coats, and surface type. We always recommend buying 10% extra to allow for touch-ups.`,
  },
  {
    id: 5, category: 'products',
    question: 'Can I request a custom colour or colour match?',
    answer: `Absolutely — colour matching is one of our most popular services. Here's how it works:\n\n1. **Send us a reference** — a photo, fabric swatch, paint chip, or hex code via the Contact page or email.\n2. **We analyse it** — our colour specialists use spectrophotometer matching to identify your exact shade.\n3. **We mix it to order** — your custom colour is small-batch mixed and shipped within 2 business days.\n\nCustom colours carry the same quality guarantee as our standard range. There is no minimum order size for colour matching.`,
  },
  {
    id: 6, category: 'products',
    question: 'Do you offer free paint samples?',
    answer: `Yes! We offer up to **5 free shade samples** with every first purchase, and you can order additional sample pots (100ml) for ₹99 each.\n\nSamples are shipped within 24 hours and arrive in 1–2 business days. We strongly recommend testing a sample on your actual wall — paint can look different under different lighting conditions, especially in India where natural light varies significantly between north-facing and south-facing rooms.`,
  },

  // Ordering
  {
    id: 7, category: 'ordering',
    question: 'How do I place an order?',
    answer: `Ordering is simple:\n\n1. Browse our collections at /collections/paints and add products to your cart.\n2. Select your size (250ml, 1L, 4L, 10L, or 20L tins).\n3. Proceed to checkout and choose your delivery address and payment method.\n4. You'll receive an order confirmation email within minutes.\n\nFor large or trade orders (25+ litres), contact us directly for volume pricing and priority scheduling.`,
  },
  {
    id: 8, category: 'ordering',
    question: 'What payment methods do you accept?',
    answer: `We accept all major payment methods:\n\n• **UPI** — PhonePe, Google Pay, Paytm, BHIM\n• **Cards** — Visa, Mastercard, RuPay (credit and debit)\n• **Net Banking** — All major Indian banks\n• **EMI** — No-cost EMI on orders above ₹2,000 with select cards\n• **Cash on Delivery** — Available for orders up to ₹5,000 in serviceable areas\n• **Huelo Points** — Redeem loyalty points earned from previous purchases\n\nAll payments are secured with 256-bit SSL encryption.`,
  },
  {
    id: 9, category: 'ordering',
    question: 'Can I modify or cancel my order after placing it?',
    answer: `You can modify or cancel your order **within 2 hours** of placing it, before it enters our mixing queue. Since every can is mixed to order, we cannot cancel or modify orders once mixing has begun.\n\nTo cancel or modify, contact us immediately via:\n• **Live Chat** on the website (fastest)\n• **Email**: support@huelopaints.com\n• **Phone**: +91 98765 43210 (9am–6pm IST, Mon–Sat)\n\nFor orders already dispatched, please see our Returns policy.`,
  },
  {
    id: 10, category: 'ordering',
    question: 'Do you have a loyalty programme?',
    answer: `Yes! The **Huelo Points** programme rewards every purchase:\n\n• Earn **1 point per ₹10 spent**\n• Write a verified review → earn **200 bonus points**\n• Refer a friend who makes a purchase → earn **500 points**\n• Points are redeemable at ₹1 per point at checkout\n• Points never expire as long as your account is active\n\nSign up for a free account to start earning. Existing orders can be linked retroactively up to 30 days after purchase.`,
  },

  // Shipping
  {
    id: 11, category: 'shipping',
    question: 'How fast will my paint arrive?',
    answer: `We ship all orders from our Mumbai blending facility:\n\n• **Metro cities** (Mumbai, Delhi, Bengaluru, Chennai, Hyderabad, Pune, Kolkata): **Next-day delivery** for orders placed before 2pm IST.\n• **Tier-2 cities**: 2–3 business days.\n• **Other areas**: 3–5 business days.\n• **Remote/PIN-restricted areas**: 5–7 business days.\n\nAll orders receive a tracking link via SMS and email as soon as they are dispatched. Live tracking is available on the courier partner's website.`,
  },
  {
    id: 12, category: 'shipping',
    question: 'What are the shipping charges?',
    answer: `Shipping is calculated at checkout based on weight and destination:\n\n• **Free shipping** on all orders above ₹2,500.\n• **₹99 flat fee** for orders under ₹2,500 in metro cities.\n• **₹149** for tier-2 cities on orders under ₹2,500.\n• **₹199** for other areas on orders under ₹2,500.\n\nBulk orders (50+ litres) may incur additional freight charges — contact us for a freight quote before ordering.`,
  },
  {
    id: 13, category: 'shipping',
    question: 'How is the paint packaged for delivery?',
    answer: `Paint tins are packed in custom-designed double-walled corrugated cartons with foam inserts to prevent movement. Each tin is sealed with a tamper-evident security cap and wrapped in protective film.\n\nFor orders with multiple tins, tins are secured against each other and the outer box is reinforced. In 4+ years of shipping, our damage-in-transit rate is under 0.3%. If your order arrives damaged, we replace it at no charge — see our Returns policy.`,
  },
  {
    id: 14, category: 'shipping',
    question: 'Do you ship internationally?',
    answer: `Currently we ship within India only. We are actively working on international shipping to UAE, Singapore, UK, and USA — expected to launch in late 2026.\n\nIf you are an overseas Indian interested in our products, please register your interest via the Contact page and we will notify you as soon as international shipping is available in your country.`,
  },

  // Returns
  {
    id: 15, category: 'returns',
    question: 'What is your return policy?',
    answer: `We offer a **30-day hassle-free returns policy** with the following conditions:\n\n✅ **Eligible for return:**\n• Unopened, sealed tins in original condition\n• Wrong item shipped by us\n• Damaged or defective product\n• Colour significantly different from what was ordered\n\n❌ **Not eligible for return:**\n• Opened or used tins (unless defective)\n• Custom colour-matched orders (unless we made an error)\n• Products not purchased directly from huelopaints.com\n\nTo initiate a return, contact us within 30 days of delivery with your order number and photos of the product.`,
  },
  {
    id: 16, category: 'returns',
    question: 'How long do refunds take?',
    answer: `Once we receive and inspect your return:\n\n• **UPI / Net Banking / Debit Card**: Refund in 3–5 business days.\n• **Credit Card**: Refund in 5–7 business days (depends on your bank's processing time).\n• **Cash on Delivery**: Refund via bank transfer in 5–7 business days (you'll need to provide your bank details).\n• **Huelo Points**: Instantly credited to your account.\n\nYou will receive an email confirmation as soon as the refund is initiated. If you haven't received your refund after 10 business days, please contact us.`,
  },
  {
    id: 17, category: 'returns',
    question: 'What if my paint arrives damaged?',
    answer: `We are sorry if your order arrived damaged! Here's what to do:\n\n1. **Do not use the damaged product.**\n2. **Photograph the damage** — take clear photos of the packaging, tin, and any spilled paint.\n3. **Contact us within 48 hours** of delivery via email or live chat, attaching the photos.\n4. We will arrange a **free replacement** shipped the next business day, or a **full refund** — your choice.\n\nWe cover return shipping costs for all damaged or defective items. You do not need to return damaged tins — we'll dispose of them responsibly.`,
  },

  // Colour Help
  {
    id: 18, category: 'colour',
    question: 'How accurate are the colours on your website?',
    answer: `We work hard to represent our colours as accurately as possible, but screen calibration varies between devices. The same colour can look noticeably different on an uncalibrated laptop versus a colour-accurate professional display.\n\n**Our recommendation:**\n1. Use our website colours as a starting guide.\n2. **Order a physical sample** — 100ml sample pots cost ₹99 (first 5 are free).\n3. Test the sample on your actual wall and observe it in both natural and artificial light before committing to a full order.\n\nWall colour also looks different depending on the size of the painted area — small samples can appear darker than a full wall.`,
  },
  {
    id: 19, category: 'colour',
    question: 'How do I choose the right colour for my space?',
    answer: `Here are our colour-selection principles used by our in-house designers:\n\n• **Consider the light** — North-facing rooms get cool/blue light; south-facing rooms get warm/yellow light. Compensate accordingly.\n• **Rule of 60-30-10** — 60% dominant wall colour, 30% secondary (furniture/curtains), 10% accent.\n• **Test before committing** — Always paint a 30×30cm sample and live with it for 24–48 hours.\n• **Think about flow** — If your rooms are open-plan, choose colours from the same temperature family.\n• **Ceiling trick** — A white or near-white ceiling always makes a room feel taller.\n\nOur colour consultants are available free of charge — book a 30-minute video consultation via the Contact page.`,
  },
  {
    id: 20, category: 'colour',
    question: 'What colour goes well with my existing decor?',
    answer: `Share a photo of your room with us via the Contact page or email and our colour specialists will personally recommend 3–5 suitable shades within 24 hours — completely free.\n\nAlternatively, here are some popular pairings that work beautifully in Indian homes:\n\n• **Teal Harbor** pairs beautifully with warm wood tones and brass fixtures.\n• **Marigold Dusk** is stunning with white trim and natural cotton textiles.\n• **Midnight Navy** creates drama when paired with gold accents and cream furnishings.\n• **Sage Mist** works perfectly with terracotta pots and rattan furniture.\n\nWe also offer in-home colour consultations in Mumbai, Delhi, and Bengaluru — contact us to book.`,
  },

  // Technical
  {
    id: 21, category: 'technical',
    question: 'How should I prepare my walls before painting?',
    answer: `Proper preparation makes a huge difference to the final result. Follow these steps:\n\n1. **Clean** — Wash walls with a mild detergent solution to remove grease, dust, and mould.\n2. **Repair** — Fill any cracks or holes with filler. Sand smooth when dry.\n3. **Sand** — Lightly sand glossy surfaces to improve adhesion.\n4. **Mask** — Apply masking tape to trim, switches, and edges for clean lines.\n5. **Prime** — Apply a coat of Huelo primer on bare plaster, new drywall, or stain-prone surfaces.\n6. **Allow to dry** — Primer should be fully dry (at least 4 hours) before topcoat.\n\nSkipping prep is the #1 cause of poor paint results. Spend time here and your topcoat will look professional.`,
  },
  {
    id: 22, category: 'technical',
    question: 'How many coats of paint do I need?',
    answer: `For most situations:\n\n• **Over a similar colour** (e.g., repainting a white wall white): 1 coat is usually sufficient with our premium formula.\n• **Changing colour** (e.g., white to teal): 2 coats for full opacity and true colour.\n• **Dark over light or light over dark**: 2–3 coats for best results.\n• **New plaster or drywall**: Always prime first, then 2 coats of topcoat.\n• **Textured or porous surfaces**: 2 coats minimum.\n\nAlways let each coat dry fully before applying the next. Rushing between coats is the most common cause of blotchy finishes.`,
  },
  {
    id: 23, category: 'technical',
    question: 'What is the drying time between coats?',
    answer: `Drying times depend on the product, temperature, and humidity:\n\n| Product | Touch Dry | Recoat After |\n|---|---|---|\n| Interior Matte | 30–60 min | 2–4 hours |\n| Interior Satin/Eggshell | 1 hour | 4 hours |\n| Exterior Satin | 2 hours | 6–8 hours |\n| Gloss (Wood/Metal) | 2 hours | 8–12 hours |\n| Primer (Water-Based) | 30 min | 1–2 hours |\n| Primer (Oil-Based) | 4 hours | 8 hours |\n\n**In high humidity** (above 80%, common during Indian monsoon): add 50–100% to all recoat times. Painting in high humidity can cause blistering and poor adhesion.`,
  },
  {
    id: 24, category: 'technical',
    question: 'Can I paint over existing paint without stripping it?',
    answer: `Yes, in most cases — with a few conditions:\n\n✅ **Paint over directly if:**\n• The existing paint is sound and well-adhered\n• You're applying a similar sheen level or higher\n• The existing colour is light (if going darker)\n\n⚠️ **Sand or prime first if:**\n• The existing surface is glossy (scuff-sand with 180-grit)\n• You're going from dark to light (prime with a tinted primer)\n• There are stains, watermarks, or smoke damage (use our Stain Shield Pro primer)\n\n❌ **Strip or re-skim if:**\n• The existing paint is peeling or flaking\n• There are deep cracks or structural issues\n• The existing paint is a textured finish you want to go smooth\n\nContact us if you're unsure — we're happy to advise.`,
  },
  {
    id: 25, category: 'technical',
    question: 'What is the shelf life of unused paint?',
    answer: `Properly stored, Huelo paints have the following shelf lives:\n\n• **Water-based paints** (interior, most exterior): 2–5 years unopened; 1–2 years once opened.\n• **Oil-based paints** (gloss, some exterior): 5–10 years unopened; 2–3 years once opened.\n• **Primers**: 2–3 years unopened; 1 year once opened.\n\n**Storage tips:**\n• Store at 10–30°C (avoid freezing and extreme heat)\n• Keep lids tightly sealed — cover the opening with cling film before pressing the lid down\n• Store upside down for 24 hours to create an airtight seal, then right-side up\n• Keep away from direct sunlight\n\nAlways stir thoroughly before use. If the paint has separated but stirs back to a smooth consistency, it is still usable.`,
  },

  // Eco & Safety
  {
    id: 26, category: 'eco',
    question: 'Are Huelo paints safe for children and pets?',
    answer: `Yes. Our interior range is specifically formulated with family safety in mind:\n\n• **Zero-VOC formula** — Less than 5g/L VOC, well below the industry "low-VOC" threshold of 50g/L.\n• **Non-toxic pigments** — All pigments are certified free of lead, cadmium, chromium, and other heavy metals.\n• **Odour-free when dry** — The faint smell during application dissipates within 1–2 hours.\n• **Safe to re-occupy** — Children and pets can safely re-enter rooms once the paint is touch-dry (30–60 minutes).\n\nAll our interior products carry the **GreenGuard Gold certification** — the most stringent indoor air quality standard for products used in schools and healthcare facilities.`,
  },
  {
    id: 27, category: 'eco',
    question: 'What does Zero-VOC actually mean?',
    answer: `VOC stands for **Volatile Organic Compounds** — carbon-based chemicals that evaporate at room temperature and contribute to indoor air pollution and "paint smell".\n\nTraditional paints can contain 250–400g/L of VOCs. By contrast:\n\n• **Low-VOC**: under 50g/L\n• **Zero-VOC**: under 5g/L (our interior range)\n\nVOCs are linked to headaches, dizziness, and in long-term exposure, respiratory issues. Our Zero-VOC formula means you can paint your bedroom and sleep in it the same night with the windows open — no fumes, no headaches.\n\nOur exterior paints are low-VOC (15–25g/L) due to the durability requirements of outdoor formulations.`,
  },
  {
    id: 28, category: 'eco',
    question: 'How do you dispose of leftover paint responsibly?',
    answer: `Please never pour paint down the drain or into the soil — it is harmful to waterways and ecosystems. Here's what to do:\n\n**For small amounts (under 500ml):**\n• Leave the tin open in a well-ventilated area to air-dry completely. The dried paint can then go in regular household waste.\n\n**For larger quantities:**\n• Contact your local municipal body for hazardous waste collection days.\n• Many Huelo-authorised dealers have paint collection points.\n• We run a **Paint Take-Back programme** — return unused paint to any partner dealer and we'll blend it into our donation programme for community painting projects.\n\n**Tin recycling:** All our metal tins are 100% recyclable. Clean and dry tins can go in your metal recycling.`,
  },
  {
    id: 29, category: 'eco',
    question: 'Are your paints and packaging sustainable?',
    answer: `Sustainability is central to our production philosophy:\n\n🌱 **Formulation:**\n• Zero-VOC water-based formulas (interior range)\n• Plant-derived binders where technically viable\n• No added biocides beyond functional necessity\n\n📦 **Packaging:**\n• All metal tins are made from at least 50% recycled steel\n• Outer cartons are FSC-certified recycled cardboard\n• We have eliminated all single-use plastic from our packing process\n• Water-soluble inner wrapping on sample pots\n\n🏭 **Operations:**\n• Solar-powered blending facility (70% renewable energy)\n• Zero-liquid-discharge water treatment at our plant\n• Carbon-offset domestic logistics\n\nWe publish an annual sustainability report on our website.`,
  },
]

/* ─────────────────────────────────────────────
   ACCORDION ITEM
───────────────────────────────────────────── */
function AccordionItem({ faq, isOpen, onToggle, index }) {
  /* Render simple markdown-like bold and bullets */
  const renderAnswer = (text) => {
    const lines = text.split('\n')
    return lines.map((line, i) => {
      if (!line.trim()) return <span key={i} className="block h-3" />

      // Replace **bold**
      const parts = line.split(/\*\*(.*?)\*\*/g)
      const rendered = parts.map((part, j) =>
        j % 2 === 1 ? <strong key={j} className="font-bold text-charcoal">{part}</strong> : part
      )

      // Bullet points
      if (line.startsWith('• ') || line.startsWith('✅') || line.startsWith('⚠️') || line.startsWith('❌') || line.startsWith('🌱') || line.startsWith('📦') || line.startsWith('🏭')) {
        return (
          <span key={i} className="flex items-start gap-2 mt-1.5">
            <span className="shrink-0 mt-0.5 text-sm">{line.startsWith('• ') ? '•' : ''}</span>
            <span className="text-sm leading-relaxed text-charcoal/75">{rendered.map((r, j) => <span key={j}>{r}</span>)}</span>
          </span>
        )
      }

      // Numbered lines
      if (/^\d+\./.test(line.trim())) {
        return (
          <span key={i} className="flex items-start gap-2 mt-1.5">
            <span className="shrink-0 mt-0.5 text-sm text-charcoal/40 w-4">{line.split('.')[0]}.</span>
            <span className="text-sm leading-relaxed text-charcoal/75">{rendered.map((r, j) => <span key={j}>{r}</span>)}</span>
          </span>
        )
      }

      return (
        <span key={i} className="block text-sm leading-relaxed text-charcoal/75 mt-1">
          {rendered.map((r, j) => <span key={j}>{r}</span>)}
        </span>
      )
    })
  }

  return (
    <div
      className={`rounded-2xl border-2 transition-all duration-300 overflow-hidden ${
        isOpen
          ? 'border-charcoal shadow-chunky bg-white'
          : 'border-charcoal/15 bg-white hover:border-charcoal/40 hover:shadow-chunky-sm'
      }`}
    >
      <button
        id={`faq-btn-${faq.id}`}
        aria-expanded={isOpen}
        aria-controls={`faq-panel-${faq.id}`}
        onClick={onToggle}
        className="w-full flex items-start gap-4 p-6 text-left group"
      >
        {/* Number badge */}
        <span className={`shrink-0 w-8 h-8 rounded-full border-2 grid place-items-center text-xs font-bold mt-0.5 transition-all duration-300 ${
          isOpen ? 'bg-charcoal text-cream border-charcoal' : 'bg-cream border-charcoal/20 text-charcoal/40 group-hover:border-charcoal/50'
        }`}>
          {String(index + 1).padStart(2, '0')}
        </span>

        <span className="flex-1 font-display font-bold text-base md:text-lg leading-snug pr-2">
          {faq.question}
        </span>

        <span className={`shrink-0 w-8 h-8 rounded-full border-2 grid place-items-center transition-all duration-300 mt-0.5 ${
          isOpen
            ? 'bg-marigold border-marigold rotate-180'
            : 'border-charcoal/20 group-hover:border-charcoal/50 group-hover:bg-charcoal/5'
        }`}>
          <ChevronDown size={15} className={isOpen ? 'text-charcoal' : 'text-charcoal/50'} />
        </span>
      </button>

      {/* Answer panel */}
      <div
        id={`faq-panel-${faq.id}`}
        role="region"
        aria-labelledby={`faq-btn-${faq.id}`}
        className={`transition-all duration-300 ${isOpen ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}
      >
        <div className="px-6 pb-6 pl-[4.5rem]">
          <div className="h-px bg-charcoal/10 mb-5" />
          <div className="space-y-0.5">
            {renderAnswer(faq.answer)}
          </div>

          {/* Was this helpful */}
          <div className="flex items-center gap-3 mt-6 pt-4 border-t border-charcoal/8">
            <span className="text-xs text-charcoal/40 font-medium">Was this helpful?</span>
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border-2 border-charcoal/15 text-xs font-semibold text-charcoal/50 hover:border-teal hover:text-teal hover:bg-teal/5 transition-all">
              👍 Yes
            </button>
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border-2 border-charcoal/15 text-xs font-semibold text-charcoal/50 hover:border-cherry hover:text-cherry hover:bg-cherry/5 transition-all">
              👎 No
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────────
   SUPPORT CONTACT CARD
───────────────────────────────────────────── */
function SupportCard({ icon: Icon, title, description, action, href, color }) {
  return (
    <Link
      to={href}
      className="group flex flex-col gap-5 p-7 rounded-3xl border-2 border-charcoal bg-white shadow-chunky-sm hover:shadow-chunky hover:-translate-y-1.5 transition-all duration-300"
    >
      <div
        className="w-14 h-14 rounded-2xl border-2 border-charcoal grid place-items-center shadow-chunky-sm group-hover:scale-110 transition-transform"
        style={{ backgroundColor: color }}
      >
        <Icon size={24} className="text-cream" />
      </div>
      <div>
        <h3 className="font-display font-bold text-xl mb-2">{title}</h3>
        <p className="text-charcoal/60 text-sm leading-relaxed">{description}</p>
      </div>
      <span className="mt-auto flex items-center gap-2 text-sm font-bold text-charcoal group-hover:gap-3 transition-all">
        {action} <ArrowRight size={15} />
      </span>
    </Link>
  )
}

/* ─────────────────────────────────────────────
   MAIN PAGE
───────────────────────────────────────────── */
export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [search, setSearch]                 = useState('')
  const [openId, setOpenId]                 = useState(null)

  const filtered = useMemo(() => {
    let list = ALL_FAQS
    if (activeCategory !== 'all') list = list.filter(f => f.category === activeCategory)
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(f =>
        f.question.toLowerCase().includes(q) ||
        f.answer.toLowerCase().includes(q)
      )
    }
    return list
  }, [activeCategory, search])

  const toggle = (id) => setOpenId(o => o === id ? null : id)

  return (
    <div className="min-h-screen bg-cream overflow-x-hidden">

      {/* ── HERO ── */}
      <section className="relative overflow-hidden bg-charcoal text-cream py-20 md:py-28 section-pad">
        {/* Blobs */}
        <div className="pointer-events-none absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full bg-marigold/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 right-0 w-96 h-96 rounded-full bg-teal/20 blur-3xl" />
        <div className="pointer-events-none absolute top-1/2 left-1/3 w-64 h-64 rounded-full bg-cherry/10 blur-3xl" />
        {/* Paint drips */}
        <div className="pointer-events-none absolute top-0 right-24 w-1.5 h-20 bg-marigold/60 rounded-b-full" />
        <div className="pointer-events-none absolute top-0 right-40 w-1  h-14 bg-cherry/50 rounded-b-full" />
        <div className="pointer-events-none absolute top-0 right-56 w-1.5 h-28 bg-teal/40  rounded-b-full" />
        <div className="pointer-events-none absolute top-0 right-72 w-1  h-10 bg-marigold/30 rounded-b-full" />

        <div className="relative max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-cream/40 text-sm mb-8">
            <Link to="/" className="hover:text-cream transition-colors">Home</Link>
            <span>/</span>
            <span className="text-cream">FAQ</span>
          </nav>

          <div className="max-w-3xl">
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-marigold/20 border border-marigold/40 text-marigold text-xs font-bold uppercase tracking-wider">
                <HelpCircle size={11} /> {ALL_FAQS.length} Questions Answered
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal/20 border border-teal/40 text-teal text-xs font-bold uppercase tracking-wider">
                <CheckCircle2 size={11} /> Expert-Written
              </span>
            </div>

            <h1 className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl leading-[1.05] mb-6">
              Got a{' '}
              <span className="relative inline-block">
                <span className="text-marigold">question?</span>
                <svg className="absolute -bottom-2 left-0 w-full" height="10" viewBox="0 0 300 10" preserveAspectRatio="none">
                  <path d="M0 7 Q75 2 150 7 T300 7" stroke="#F2B705" strokeWidth="3.5" fill="none" strokeLinecap="round" />
                </svg>
              </span>
            </h1>

            <p className="text-cream/65 text-lg md:text-xl leading-relaxed mb-10">
              Everything you need to know about Huelo paints — from choosing the right finish to safe disposal. Can't find what you're looking for? Our team is one message away.
            </p>

            {/* Search */}
            <div className="relative">
              <Search size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-cream/40 pointer-events-none" />
              <input
                id="faq-search"
                type="text"
                placeholder="Search questions — e.g. 'how many coats', 'VOC', 'return'…"
                value={search}
                onChange={e => { setSearch(e.target.value); setActiveCategory('all') }}
                className="w-full pl-12 pr-12 py-4 rounded-2xl bg-white/10 border-2 border-cream/20 text-cream placeholder-cream/40 font-medium focus:outline-none focus:border-marigold/60 focus:bg-white/15 transition-all backdrop-blur-sm"
              />
              {search && (
                <button
                  onClick={() => setSearch('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white/20 grid place-items-center hover:bg-cream/30 transition-colors"
                >
                  <X size={13} className="text-cream" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── QUICK STATS STRIP ── */}
      <div className="border-y-2 border-charcoal bg-marigold overflow-hidden py-4">
        <div className="flex gap-8 animate-marquee whitespace-nowrap">
          {[
            'Zero-VOC Interior Range ✓',
            '30-Day Hassle-Free Returns ✓',
            '150+ Shades In Stock ✓',
            'Next-Day Metro Delivery ✓',
            'Free Colour Matching ✓',
            'GreenGuard Gold Certified ✓',
            '10-Year Exterior Warranty ✓',
            '40,000+ Happy Painters ✓',
          ].flatMap(s => [s, s]).map((s, i) => (
            <span key={i} className="flex items-center gap-3 text-sm font-bold text-charcoal shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-charcoal/40 shrink-0" />
              {s}
            </span>
          ))}
        </div>
      </div>

      {/* ── MAIN CONTENT ── */}
      <section className="section-pad max-w-7xl mx-auto py-14 md:py-20">
        <div className="flex flex-col lg:flex-row gap-12 items-start">

          {/* ── SIDEBAR CATEGORIES ── */}
          <aside className="w-full lg:w-60 shrink-0 lg:sticky lg:top-28">
            <p className="text-xs font-bold uppercase tracking-widest text-charcoal/40 mb-4">Browse by Topic</p>
            <nav className="flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0">
              {FAQ_CATEGORIES.map(cat => {
                const Icon = cat.icon
                const count = cat.id === 'all'
                  ? ALL_FAQS.length
                  : ALL_FAQS.filter(f => f.category === cat.id).length
                return (
                  <button
                    key={cat.id}
                    onClick={() => { setActiveCategory(cat.id); setSearch('') }}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl border-2 text-sm font-semibold whitespace-nowrap transition-all ${
                      activeCategory === cat.id
                        ? 'bg-charcoal text-cream border-charcoal shadow-chunky-sm'
                        : 'bg-white border-charcoal/15 text-charcoal/70 hover:border-charcoal/40 hover:bg-charcoal/5'
                    }`}
                  >
                    <Icon size={15} className="shrink-0" />
                    <span className="flex-1 text-left">{cat.label}</span>
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                      activeCategory === cat.id
                        ? 'bg-white/20 text-cream'
                        : 'bg-charcoal/8 text-charcoal/50'
                    }`}>
                      {count}
                    </span>
                  </button>
                )
              })}
            </nav>

            {/* Mini contact card */}
            <div className="hidden lg:block mt-8 rounded-2xl border-2 border-charcoal bg-marigold p-5 shadow-chunky-sm">
              <Sparkles size={20} className="text-charcoal mb-3" />
              <p className="font-display font-bold text-base mb-1">Still stuck?</p>
              <p className="text-sm text-charcoal/70 mb-4 leading-relaxed">Our paint experts reply within 2 hours.</p>
              <Link
                to="/contact"
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-full bg-charcoal text-cream text-sm font-bold border-2 border-charcoal hover:bg-cherry hover:border-cherry transition-all shadow-chunky-sm"
              >
                Ask a question <ArrowRight size={13} />
              </Link>
            </div>
          </aside>

          {/* ── ACCORDION PANEL ── */}
          <div className="flex-1 min-w-0">
            {/* Results header */}
            <div className="flex items-center justify-between gap-4 mb-8">
              <div>
                <h2 className="font-display font-bold text-3xl sm:text-4xl">
                  {search
                    ? <>Results for "<span className="text-cherry">{search}</span>"</>
                    : activeCategory === 'all'
                      ? 'All Questions'
                      : FAQ_CATEGORIES.find(c => c.id === activeCategory)?.label
                  }
                </h2>
                <p className="text-charcoal/50 text-sm mt-1">
                  {filtered.length} question{filtered.length !== 1 ? 's' : ''} found
                </p>
              </div>
              {openId !== null && (
                <button
                  onClick={() => setOpenId(null)}
                  className="text-xs font-semibold text-charcoal/50 hover:text-charcoal transition-colors shrink-0"
                >
                  Collapse all
                </button>
              )}
            </div>

            {filtered.length > 0 ? (
              <div className="grid gap-3">
                {filtered.map((faq, idx) => (
                  <AccordionItem
                    key={faq.id}
                    faq={faq}
                    index={idx}
                    isOpen={openId === faq.id}
                    onToggle={() => toggle(faq.id)}
                  />
                ))}
              </div>
            ) : (
              <div className="py-20 text-center rounded-3xl border-2 border-dashed border-charcoal/20">
                <HelpCircle size={48} className="mx-auto text-charcoal/20 mb-4" />
                <p className="font-display font-bold text-xl text-charcoal/40 mb-2">No results found</p>
                <p className="text-sm text-charcoal/30 mb-6">
                  Try different keywords, or ask us directly
                </p>
                <div className="flex flex-wrap gap-3 justify-center">
                  <button
                    onClick={() => { setSearch(''); setActiveCategory('all') }}
                    className="px-6 py-3 rounded-full bg-charcoal text-cream font-semibold text-sm hover:bg-cherry transition-all shadow-chunky-sm"
                  >
                    Clear search
                  </button>
                  <Link
                    to="/contact"
                    className="px-6 py-3 rounded-full border-2 border-charcoal bg-white font-semibold text-sm hover:bg-charcoal hover:text-cream transition-all shadow-chunky-sm"
                  >
                    Ask our team
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── SUPPORT CONTACT SECTION ── */}
      <section className="bg-charcoal/[0.03] border-y-2 border-charcoal/10 py-16 md:py-20 section-pad">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-charcoal/10 border border-charcoal/15 text-charcoal text-xs font-bold uppercase tracking-wider mb-4">
              <MessageCircle size={11} /> Still Need Help?
            </span>
            <h2 className="font-display font-bold text-4xl sm:text-5xl mb-3">Our team is here</h2>
            <p className="text-charcoal/55 max-w-lg mx-auto leading-relaxed">
              Can't find the answer above? Our paint experts are available six days a week — pick the channel that suits you best.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
            <SupportCard
              icon={MessageCircle}
              title="Live Chat"
              description="Chat with a paint expert right now. Average first response: under 3 minutes during business hours."
              action="Start a chat"
              href="/contact"
              color="#177E89"
            />
            <SupportCard
              icon={Mail}
              title="Email Support"
              description="Send us your question any time. We reply to every email within 2 hours — even on Sundays."
              action="Send an email"
              href="/contact"
              color="#E5484D"
            />
            <SupportCard
              icon={Phone}
              title="Phone Advice"
              description="Speak directly with a colour specialist. Available Mon–Sat, 9am–6pm IST: +91 98765 43210"
              action="Book a call"
              href="/contact"
              color="#6A4C93"
            />
          </div>

          {/* Response time promise */}
          <div className="rounded-3xl border-2 border-charcoal bg-charcoal text-cream p-8 md:p-12 flex flex-wrap items-center justify-between gap-8">
            <div className="pointer-events-none absolute" />
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Clock size={28} className="text-marigold" />
                <p className="font-display font-bold text-2xl sm:text-3xl">Our response promise</p>
              </div>
              <div className="grid sm:grid-cols-3 gap-6">
                {[
                  { channel: 'Live Chat',  time: '< 3 min',   icon: MessageCircle },
                  { channel: 'Email',      time: '< 2 hours', icon: Mail          },
                  { channel: 'Callback',   time: '< 1 hour',  icon: Phone         },
                ].map(({ channel, time, icon: Icon }) => (
                  <div key={channel} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 grid place-items-center shrink-0">
                      <Icon size={16} className="text-marigold" />
                    </div>
                    <div>
                      <p className="font-bold text-lg leading-none">{time}</p>
                      <p className="text-cream/50 text-xs mt-0.5">{channel}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <Link
              to="/contact"
              className="shrink-0 flex items-center gap-2 px-8 py-4 rounded-full bg-marigold text-charcoal font-display font-bold border-2 border-cream/20 shadow-chunky hover:translate-y-0.5 hover:shadow-chunky-sm transition-all"
            >
              Contact us now <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── POPULAR TOPICS QUICK LINKS ── */}
      <section className="section-pad max-w-7xl mx-auto py-14">
        <div className="text-center mb-10">
          <p className="text-xs font-bold uppercase tracking-widest text-charcoal/40 mb-2 flex items-center justify-center gap-2">
            <Star size={13} className="text-marigold" fill="currentColor" /> Most popular topics
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl">Frequently asked</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {[
            { q: 'How many coats do I need?',         cat: 'technical' },
            { q: 'Are your paints safe for children?', cat: 'eco'       },
            { q: 'What is your return policy?',        cat: 'returns'   },
            { q: 'How fast will my paint arrive?',     cat: 'shipping'  },
            { q: 'Can I get a custom colour?',         cat: 'products'  },
            { q: 'What does Zero-VOC mean?',           cat: 'eco'       },
          ].map(({ q, cat }) => {
            const faq = ALL_FAQS.find(f => f.question === q)
            return (
              <button
                key={q}
                onClick={() => {
                  setActiveCategory(cat)
                  setSearch('')
                  if (faq) {
                    setOpenId(faq.id)
                    setTimeout(() => document.getElementById(`faq-btn-${faq.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 100)
                  }
                }}
                className="group flex items-center gap-3 p-5 rounded-2xl border-2 border-charcoal/15 bg-white text-left hover:border-charcoal hover:shadow-chunky-sm hover:-translate-y-0.5 transition-all duration-200"
              >
                <span className="w-8 h-8 rounded-full bg-marigold/15 border border-marigold/30 grid place-items-center shrink-0 group-hover:bg-marigold group-hover:border-marigold transition-all">
                  <HelpCircle size={14} className="text-marigold group-hover:text-charcoal" />
                </span>
                <span className="text-sm font-semibold text-charcoal/80 group-hover:text-charcoal flex-1 leading-snug">{q}</span>
                <ArrowRight size={13} className="text-charcoal/30 group-hover:text-charcoal group-hover:translate-x-1 transition-all shrink-0" />
              </button>
            )
          })}
        </div>
      </section>
    </div>
  )
}
