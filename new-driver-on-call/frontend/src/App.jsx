import { Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import DriverBooking from './pages/DriverBooking'
import CarRental from './pages/CarRental'
import About from './pages/About'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Register from './pages/Register'
import CustomerDashboard from './pages/CustomerDashboard'
import BookingHistory from './pages/BookingHistory'
import AdminDashboard from './pages/AdminDashboard'
import ServiceAreas from './pages/ServiceAreas'
import KottakkalToKozhikode from './pages/KottakkalToKozhikode'
import FAQ from './pages/FAQ'
import { AuthProvider } from './context/AuthContext'
import { SiteSettingsProvider } from './context/SiteSettingsContext'

export default function App() {
  return (
    <AuthProvider>
      <SiteSettingsProvider>
        <div className="site-shell">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/driver-booking" element={<DriverBooking />} />
              <Route path="/car-rental" element={<CarRental />} />
              <Route path="/service-areas" element={<ServiceAreas />} />
              <Route path="/kottakkal-to-kozhikode-driver" element={<KottakkalToKozhikode />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/dashboard" element={<ProtectedRoute><CustomerDashboard /></ProtectedRoute>} />
              <Route path="/booking-history" element={<ProtectedRoute><BookingHistory /></ProtectedRoute>} />
              <Route path="/admin" element={<ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>} />
              <Route path="*" element={<Home />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </SiteSettingsProvider>
    </AuthProvider>
  )
}
