import PageHero from '../components/PageHero'
import { Link } from 'react-router-dom'
import { useSiteSettings } from '../context/SiteSettingsContext'

export default function About() {
  const settings = useSiteSettings()
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="About Driver On Call Agency"
        description="A Kottakkal-based agency helping customers across Kerala with dependable driving and flexible car rental."
        canonicalPath="/about"
      />
      <section className="section about-section">
        <div className="container about-grid">
          <div>
            <span className="eyebrow">Our story</span>
            <h2>Travel should feel simple, safe and well organised.</h2>
            <p>Driver On Call Agency is based in {settings.location}. We help customers who need a professional driver for their own vehicle, and we are building a car rental service for guests who need a car for a week or much longer.</p>
            <p>Our focus is straightforward: clear information, simple booking and reliable support before and during your journey.</p>
            <div className="hero-actions">
              <Link to="/driver-booking" className="button button-primary">Book a Driver</Link>
              <Link to="/car-rental" className="button button-outline">See Rental Cars</Link>
            </div>
          </div>
          <div className="about-card">
            <h3>What we offer</h3>
            <ul>
              <li><span aria-hidden="true">✓</span> Professional drivers for your own vehicle</li>
              <li><span aria-hidden="true">✓</span> Driver bookings starting at ₹{Number(settings.minimumDriverBooking || 500).toLocaleString('en-IN')}</li>
              <li><span aria-hidden="true">✓</span> Weekly and monthly rental planning</li>
              <li><span aria-hidden="true">✓</span> Support for local families, visitors and NRIs</li>
            </ul>
            <small>Rental fleet details and prices are being added and will be clearly marked until confirmed.</small>
          </div>
        </div>
      </section>
    </>
  )
}
