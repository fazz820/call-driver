import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import SectionHeading from '../components/SectionHeading'
import ServiceCard from '../components/ServiceCard'
import { useSiteSettings } from '../context/SiteSettingsContext'

const heroImage = 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80'
const interiorImage = 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1000&q=80'

const demoVehicles = [
  { name: 'Hatchback', category: 'City-friendly', seats: '5 seats', image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=800&q=80', weekly: '₹10,000', monthly: '₹35,000' },
  { name: 'Sedan', category: 'Comfortable', seats: '5 seats', image: 'https://images.unsplash.com/photo-1554050857-c84a8abdb5e2?auto=format&fit=crop&w=800&q=80', weekly: '₹14,000', monthly: '₹50,000' },
  { name: 'SUV', category: 'Family & long trips', seats: '7 seats', image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80', weekly: '₹18,000', monthly: '₹65,000' },
]

const reasons = [
  { icon: '⏱', title: 'On-time pickup', text: 'We plan your driver and vehicle around your schedule.' },
  { icon: '✓', title: 'Professional drivers', text: 'Experienced drivers for your own vehicle or a rental car.' },
  { icon: '₹', title: 'Simple, clear pricing', text: 'Driver bookings start at the minimum base amount. No complicated kilometre rates.' },
  { icon: '♥', title: 'Made for Kerala families', text: 'Helpful service for local customers, visitors and NRIs.' },
]

export default function Home() {
  const settings = useSiteSettings()
  return (
    <>
      <SEO
        description="Reliable driver booking and flexible weekly/monthly car rental in Kottakkal, Malappuram and across Kerala. Your journey, our responsibility."
        canonicalPath="/"
      />

      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="hero-pill"><span className="pulse-dot" /> Driver service & car rental in Kerala</span>
            <h1>Your Journey, <em>Our Responsibility.</em></h1>
            <p className="hero-text">
              Reliable driver services and flexible car rentals in Kottakkal and across Kerala.
            </p>
            <div className="hero-actions">
              <Link to="/driver-booking" className="button button-primary">Book a Driver <span aria-hidden="true">→</span></Link>
              <Link to="/car-rental" className="button button-outline">Explore Car Rental</Link>
            </div>
            <div className="hero-meta">
              <span><span aria-hidden="true">📍</span> Based in Kottakkal, Malappuram</span>
              <span><span aria-hidden="true">•</span> Service across Kerala</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-wrap">
              <img
                src={heroImage}
                alt="A clean car ready for a journey with Driver On Call Agency"
                onError={(event) => { event.currentTarget.src = '/images/hero-fallback.svg' }}
              />
              <div className="hero-image-overlay" />
            </div>
            <div className="floating-card floating-card-top">
              <span className="floating-icon" aria-hidden="true">🚗</span>
              <div><strong>Your car, your driver</strong><small>Book by the hour or for the day</small></div>
            </div>
            <div className="floating-card floating-card-bottom">
              <span className="floating-icon gold" aria-hidden="true">↗</span>
              <div><strong>From ₹{Number(settings.minimumDriverBooking || 500).toLocaleString('en-IN')}</strong><small>Minimum driver booking</small></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section services-section">
        <div className="container">
          <SectionHeading
            eyebrow="What we do"
            title="Two simple ways to travel with confidence"
            description="Choose the service that fits your day. Both are designed to be easy to book and easy to understand."
            align="center"
          />
          <div className="service-grid">
            <ServiceCard
              icon="🧑‍✈️"
              tag="Driver service"
              title="Book a Driver"
              description="Need someone to drive your own vehicle? We provide professional drivers for local trips, airport runs, family visits and long journeys across Kerala."
              points={['Drive your own car', 'Pickup from your location', 'Minimum booking ₹500']}
              cta="Book a Driver"
              to="/driver-booking"
            />
            <ServiceCard
              icon="🚙"
              tag="Car rental"
              title="Rent a Car"
              description="Planning a stay in Kerala? Arrange a car for a week or a month. Ideal for returning NRIs, visiting families and extended holidays."
              points={['Hatchback, Sedan & SUV', 'Weekly and monthly rental', 'Sample prices shown for preview']}
              cta="Explore Rentals"
              to="/car-rental"
              className="service-card-accent"
            />
          </div>
        </div>
      </section>

      <section className="section why-section">
        <div className="container why-grid">
          <div className="why-image">
            <img
              src={interiorImage}
              alt="Driver inside a vehicle ready for a customer pickup"
              loading="lazy"
              onError={(event) => { event.currentTarget.src = '/images/hero-fallback.svg' }}
            />
          </div>
          <div className="why-content">
            <SectionHeading
              eyebrow="Why choose us"
              title="A dependable travel partner, right when you need one"
              description="From a short trip in Kottakkal to a longer journey across Kerala, we focus on making your travel simple and stress-free."
            />
            <div className="reason-grid">
              {reasons.map((reason) => (
                <div className="reason" key={reason.title}>
                  <span className="reason-icon" aria-hidden="true">{reason.icon}</span>
                  <div><h3>{reason.title}</h3><p>{reason.text}</p></div>
                </div>
              ))}
            </div>
            <Link to="/about" className="inline-link">Learn more about us <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      <section className="section driver-section">
        <div className="container driver-split">
          <div>
            <SectionHeading
              eyebrow="Driver service"
              title="You stay comfortable. We handle the driving."
              description="Share your pickup, destination, date and vehicle type. We will take care of the rest."
            />
            <ol className="steps">
              <li><span>01</span><div><strong>Tell us your journey</strong><p>Fill the simple booking form with your travel details.</p></div></li>
              <li><span>02</span><div><strong>We arrange the driver</strong><p>A professional driver is assigned for your vehicle and schedule.</p></div></li>
              <li><span>03</span><div><strong>Travel with peace of mind</strong><p>Track your booking status from your customer dashboard.</p></div></li>
            </ol>
            <Link to="/driver-booking" className="button button-primary">Book Your Driver <span aria-hidden="true">→</span></Link>
          </div>
          <div className="price-card">
            <span className="eyebrow">Transparent pricing</span>
            <h3>Starts at <strong>₹{Number(settings.minimumDriverBooking || 500).toLocaleString('en-IN')}</strong></h3>
            <p>Minimum base booking amount for driver service.</p>
            <ul>
              <li><span aria-hidden="true">✓</span> Simple base price</li>
              <li><span aria-hidden="true">✓</span> No kilometre-rate confusion</li>
              <li><span aria-hidden="true">✓</span> Final details confirmed before booking</li>
            </ul>
            <small>Prices are configurable by the agency in the admin panel.</small>
          </div>
        </div>
      </section>

      <section className="section rental-section">
        <div className="container">
          <div className="rental-head">
            <SectionHeading
              eyebrow="Car rental preview"
              title="Weekly & monthly cars for your Kerala stay"
              description="Made for NRIs returning home, families on holiday and anyone who needs a car for several weeks or months."
            />
            <span className="demo-badge">Sample / demo data — not final prices</span>
          </div>
          <div className="vehicle-grid">
            {demoVehicles.map((vehicle) => (
              <article className="vehicle-card" key={vehicle.name}>
                <div className="vehicle-image">
                  <img src={vehicle.image} alt={`Sample ${vehicle.name} available for weekly and monthly rental preview`} loading="lazy" onError={(event) => { event.currentTarget.src = '/images/hero-fallback.svg' }} />
                  <span className="vehicle-demo">DEMO</span>
                </div>
                <div className="vehicle-body">
                  <span className="vehicle-category">{vehicle.category}</span>
                  <h3>{vehicle.name}</h3>
                  <p className="vehicle-seats"><span aria-hidden="true">👥</span> {vehicle.seats}</p>
                  <div className="vehicle-prices">
                    <div><span>Weekly (sample)</span><strong>{vehicle.weekly}</strong></div>
                    <div><span>Monthly (sample)</span><strong>{vehicle.monthly}</strong></div>
                  </div>
                  <Link to="/car-rental" className="button button-outline button-full">Request This Car</Link>
                </div>
              </article>
            ))}
          </div>
          <p className="demo-note">Vehicle images, prices and availability above are sample data for preview only and will be replaced with real details.</p>
        </div>
      </section>

      <section className="section contact-section">
        <div className="container contact-panel">
          <div>
            <span className="eyebrow">Contact & WhatsApp</span>
            <h2>Need help choosing the right service?</h2>
            <p>Talk to our team in Kottakkal. We will help you plan your driver booking or long-term car rental.</p>
            <div className="hero-actions">
              <Link to="/contact" className="button button-gold">Contact Us <span aria-hidden="true">→</span></Link>
              <Link to="/contact" className="button button-light">WhatsApp Enquiry</Link>
            </div>
          </div>
          <div className="contact-side">
            <p><span aria-hidden="true">📍</span> {settings.location}</p>
            <p><span aria-hidden="true">☎</span> {settings.phone}</p>
            <p><span aria-hidden="true">✉</span> {settings.email}</p>
            <small>Phone, email and WhatsApp details are placeholders and will be updated before launch.</small>
          </div>
        </div>
      </section>
    </>
  )
}
