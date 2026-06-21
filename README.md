# Huelo Paints — Premium Paint E-Commerce Home Page

A modern, colorful, fully responsive paint e-commerce landing page built with **React (Vite)** and **Tailwind CSS**.

## Structure

```
frontend/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── public/
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── Categories.jsx
        ├── Products.jsx
        ├── OfferBanner.jsx
        ├── Reviews.jsx
        ├── Brands.jsx
        └── Footer.jsx
```

## Getting started

```bash
cd frontend
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

To build for production:

```bash
npm run build
npm run preview
```

## Design notes

- **Palette:** cream (#FBF7EF) base, charcoal (#201D1A) ink, with cherry red, marigold yellow, teal, and plum as paint-swatch accents.
- **Type:** Space Grotesk for headings, Inter for body copy.
- **Signature element:** chunky black-bordered cards with hard drop shadows ("paint can" cards), paint-swatch dots, and a drippy underline on the hero headline — all echoing a hardware-store paint aisle.
- Fully responsive: mobile nav drawer, fluid grid breakpoints (sm/md/lg), and `prefers-reduced-motion` support.

## Sections included

1. **Navbar** — sticky, logo, links, search/wishlist/cart icons, mobile drawer
2. **Hero** — headline, CTA, stats, floating product image
3. **Categories** — 6 swatch-style category cards
4. **Products** — trending product grid with ratings & pricing
5. **Offer Banner** — bold promotional callout
6. **Reviews** — customer testimonial cards
7. **Brands** — trusted-ingredient brand strip
8. **Footer** — link columns, social icons, legal row
