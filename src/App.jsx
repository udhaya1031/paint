import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Categories from './components/Categories'
import Products from './components/Products'
import OfferBanner from './components/OfferBanner'
import Reviews from './components/Reviews'
import Brands from './components/Brands'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-cream overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Categories />
        <Products />
        <OfferBanner />
        <Reviews />
        <Brands />
      </main>
      <Footer />
    </div>
  )
}
