import PageHero from '../components/PageHero'
import { Link } from 'react-router-dom'
import { useSiteSettings } from '../context/SiteSettingsContext'
import { breadcrumbSchema } from '../data/seo'

export default function About() {
  const settings = useSiteSettings()
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="About Driver On Call Agency"
        description="A Kottakkal-based driver-on-call agency helping customers across Kozhikode, Calicut, Malappuram, Tirur and nearby Kerala areas with dependable drivers for their own cars."
        canonicalPath="/about"
        keywords="Driver on Call Kottakkal, Driver Service Kozhikode, Call Driver Calicut, professional driver Kerala, driver for own car"
        schema={[breadcrumbSchema([['Home', '/'], ['About', '/about']])]}
      />
      <section className="section about-section">
        <div className="container about-grid">
          <div>
            <span className="eyebrow">Our story</span>
            <h2>Travel should feel simple, safe and well organised.</h2>
            <p>Driver On Call Agency is based in {settings.location}. We help customers who need a professional driver for their own vehicle, including trips between Kottakkal and Kozhikode and enquiries in nearby Kerala areas.</p>
            <p>Our focus is straightforward: clear information, simple booking and reliable support before and during your journey. We provide drivers for customers' own cars and confirm availability before every trip.</p>
            <div className="hero-actions">
              <Link to="/driver-booking" className="button button-primary">Book a Driver</Link>
              <Link to="/service-areas" className="button button-outline">View Service Areas</Link>
            </div>
          </div>
          <div className="about-card">
            <h3>What we offer</h3>
            <ul>
              <li><span aria-hidden="true">✓</span> Professional drivers for your own vehicle</li>
              <li><span aria-hidden="true">✓</span> Driver bookings starting at ₹{Number(settings.minimumDriverBooking || 500).toLocaleString('en-IN')}</li>
              <li><span aria-hidden="true">✓</span> Kottakkal to Kozhikode route enquiries</li>
              <li><span aria-hidden="true">✓</span> Support for local families, visitors and NRIs</li>
            </ul>
            <small>Coverage depends on trip details and driver availability. We confirm availability before booking.</small>
          </div>
        </div>
      </section>
    </>
  )
}
