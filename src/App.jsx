import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import MenuSection from './components/MenuSection.jsx'
import Story from './components/Story.jsx'
import HoursSection from './components/HoursSection.jsx'
import Reservation from './components/Reservation.jsx'
import Footer from './components/Footer.jsx'
import Catalog from './components/shop/Catalog.jsx'
import ProductDetail from './components/shop/ProductDetail.jsx'
import Checkout from './components/shop/Checkout.jsx'
import CartDrawer from './components/shop/CartDrawer.jsx'
import ChatWidget from './components/shop/ChatWidget.jsx'
import Toasts from './components/shop/Toasts.jsx'
import AdminPanel from './components/admin/AdminPanel.jsx'
import { ShopProvider } from './context/ShopContext.jsx'
import { useRoute } from './hooks/useRoute.js'

function Home() {
  return (
    <>
      <Hero />
      <MenuSection />
      <Story />
      <HoursSection />
      <Reservation />
    </>
  )
}

function Storefront({ route }) {
  return (
    <>
      <Navbar />
      <main>
        {route.page === 'home' && <Home />}
        {route.page === 'catalog' && <Catalog key={`${route.category}-${route.q}`} />}
        {route.page === 'product' && <ProductDetail key={route.id} id={route.id} />}
        {route.page === 'checkout' && <Checkout />}
      </main>
      <Footer />
      <CartDrawer />
      <ChatWidget />
    </>
  )
}

function Router() {
  const route = useRoute()
  if (route.page === 'admin') return <AdminPanel />
  return <Storefront route={route} />
}

export default function App() {
  return (
    <ShopProvider>
      <Router />
      <Toasts />
    </ShopProvider>
  )
}
