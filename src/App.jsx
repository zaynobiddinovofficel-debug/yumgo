import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import AppShell from './components/layout/AppShell.jsx'
import BottomNav from './components/layout/BottomNav.jsx'
import Welcome from './pages/Welcome.jsx'
import Home from './pages/Home.jsx'
import Categories from './pages/Categories.jsx'
import Search from './pages/Search.jsx'
import ProductDetails from './pages/ProductDetails.jsx'
import Favorites from './pages/Favorites.jsx'
import Cart from './pages/Cart.jsx'
import Checkout from './pages/Checkout.jsx'
import OrderSuccess from './pages/OrderSuccess.jsx'
import TrackOrder from './pages/TrackOrder.jsx'
import Orders from './pages/Orders.jsx'
import Offers from './pages/Offers.jsx'
import Feedback from './pages/Feedback.jsx'
import Profile from './pages/Profile.jsx'
import RestaurantInfo from './pages/RestaurantInfo.jsx'
import Notifications from './pages/Notifications.jsx'
import { useCartStore } from './store/useCartStore.js'
import { useLanguageStore } from './store/useLanguageStore.js'

const navItems = [
  { id: 'home', label: 'Bosh sahifa', path: '/home' },
  { id: 'categories', label: 'Menyu', path: '/categories' },
  { id: 'cart', label: 'Savat', path: '/cart' },
  { id: 'orders', label: 'Buyurtmalar', path: '/orders' },
  { id: 'profile', label: 'Profil', path: '/profile' },
]

export default function App() {
  const location = useLocation()
  useLanguageStore.getState().boot()
  const hideNav = ['/welcome', '/product', '/search', '/checkout', '/success', '/track', '/feedback', '/restaurant', '/notifications'].some((p) =>
    location.pathname.startsWith(p),
  )
  const { totalCount } = useCartStore()

  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<Navigate to="/welcome" replace />} />
        <Route path="/welcome" element={<Welcome />} />
        <Route path="/home" element={<Home />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/search" element={<Search />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/success" element={<OrderSuccess />} />
        <Route path="/track" element={<TrackOrder />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/offers" element={<Offers />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/restaurant" element={<RestaurantInfo />} />
        <Route path="/notifications" element={<Notifications />} />
      </Routes>

      {!hideNav && <BottomNav items={navItems} cartCount={totalCount()} />}
    </AppShell>
  )
}
