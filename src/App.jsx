import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Categories from './components/Categories'
import Products from './components/Products'
import OfferBanner from './components/OfferBanner'
import Reviews from './components/Reviews'
import Brands from './components/Brands'
import Footer from './components/Footer'
import PaintCollectionPage from './components/PaintCollectionPage'
import ProductDetailPage from './components/ProductDetailPage'
import ContactPage from './components/ContactPage'
import ReviewsPage from './components/ReviewsPage'
import FAQPage from './components/FAQPage'
import InteriorPaintsPage from './components/InteriorPaintsPage'
import ExteriorPaintsPage from './components/ExteriorPaintsPage'

function Layout({ children }) {
  return (
    <div className="min-h-screen bg-cream overflow-x-hidden">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  )
}

function HomePage() {
  return (
    <Layout>
      <Hero />
      <Categories />
      <Products />
      <OfferBanner />
      <Reviews />
      <Brands />
    </Layout>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"                            element={<HomePage />} />
        <Route path="/collections/paints"          element={<Layout><PaintCollectionPage /></Layout>} />
        <Route path="/collections/interior-paints" element={<Layout><InteriorPaintsPage /></Layout>} />
        <Route path="/collections/exterior-paints" element={<Layout><ExteriorPaintsPage /></Layout>} />
        <Route path="/product/:id"                 element={<Layout><ProductDetailPage /></Layout>} />
        <Route path="/contact"                     element={<Layout><ContactPage /></Layout>} />
        <Route path="/reviews"                     element={<Layout><ReviewsPage /></Layout>} />
        <Route path="/faq"                         element={<Layout><FAQPage /></Layout>} />
      </Routes>
    </BrowserRouter>
  )
}
