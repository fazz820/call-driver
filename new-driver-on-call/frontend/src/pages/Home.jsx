import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import SectionHeading from '../components/SectionHeading'
import ServiceCard from '../components/ServiceCard'
import { useSiteSettings } from '../context/SiteSettingsContext'
import { FAQ_ITEMS, breadcrumbSchema, faqSchema, organizationSchema, serviceSchema, websiteSchema } from '../data/seo'
import { phoneLink, whatsappLink } from '../config/site'

const heroImage = 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80'
const interiorImage = 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1000&q=80'

const reasons = [
  { icon: '🕒', title: 'On-time pickup', text: 'We plan your driver around your schedule and confirm trip details before dispatch.' },
  { icon: '✓', title: 'Professional drivers', text: 'Experienced drivers for your own car for local, outstation and family travel.' },
  { icon: '₹', title: 'Simple, clear pricing', text: 'Driver bookings start at the minimum base amount. No complicated kilometre rates.' },
  { icon: '🛡', title: 'Made for Kerala families', text: 'Helpful service for local customers, visitors and NRIs who need a driver for their own vehicle.' },
]

const areas = [
  { title: 'Kottakkal', text: 'Primary local base for driver-on-call enquiries and Kozhikode trips.' },
  { title: 'Kozhikode / Calicut', text: 'City travel, drop-offs, pickups and return trips around Kozhikode.' },
  { title: 'Malappuram', text: 'One-way, return and outstation driver enquiries from Malappuram.' },
  { title: 'Tirur', text: 'Convenient pickups for coastal and central Kerala trips.' },
  { title: 'Feroke, Ramanattukara, Kondotty', text: 'Common nearby enquiry areas between Kottakkal, Calicut and Malappuram.' },
  { title: 'Kunnamangalam, Beypore & Ernakulam', text: 'Additional enquiry areas, subject to driver availability and trip schedule.' },
]

export default function Home() {
  const settings = useSiteSettings()
  const homeFaqs = FAQ_ITEMS.slice(0, 3)

  return (
    <>
      <SEO
        title="Driver on Call Kozhikode & Kottakkal | Driver for Your Own Car"
        description="Book a professional driver for your own car in Kozhikode, Calicut, Kottakkal, Malappuram, Tirur and nearby Kerala areas. Kottakkal to Kozhikode driver service with availability confirmed before every trip."
        canonicalPath="/"
        keywords="Driver on Call Kozhikode, Call Driver Kozhikode, Driver Service Kozhikode, Personal Driver Kozhikode, Professional Driver Kozhikode, Car Driver Service Kozhikode, Driver on Call Calicut, Driver in Kottakkal, Driver Service Malappuram, Hire a Driver in Kozhikode, Driver for Own Car, Kottakkal to Kozhikode driver"
        schema={[
          organizationSchema(),
          websiteSchema(),
          serviceSchema('Driver on call for your own car', 'Professional driver-on-call service for your own car in Kozhikode, Kottakkal, Malappuram, Tirur and nearby Kerala areas.', '/'),
          faqSchema(homeFaqs),
          breadcrumbSchema([['Home', '/']]),
        ]}
      />

      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="hero-pill"><span className="pulse-dot" /> Driver service for your own car in Kerala</span>
            <h1>Driver on Call in Kozhikode, <em>Kottakkal & Nearby Kerala.</em></h1>
            <p className="hero-text">
              Need a call driver in Kozhikode, Calicut or Kottakkal? We provide professional drivers for your own car for local trips, family travel, airport connections and the Kottakkal to Kozhikode route. Availability is confirmed before every trip.
            </p>
            <div className="hero-actions">
              <Link to="/driver-booking" className="button button-primary">Book a Driver <span aria-hidden="true">→</span></Link>
              <Link to="/kottakkal-to-kozhikode-driver" className="button button-outline">Kottakkal to Kozhikode</Link>
            </div>
            <div className="hero-meta">
              <span><span aria-hidden="true">📍</span> Based in {settings.address}</span>
              <span><span aria-hidden="true">✓</span> Kozhikode, Calicut & nearby enquiries</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-wrap">
              <img
                src={heroImage}
                alt="Professional driver on call service in Kozhikode and Kottakkal for your own car"
                onError={(event) => { event.currentTarget.src = '/images/hero-fallback.svg' }}
              />
              <div className="hero-image-overlay" />
            </div>
            <div className="floating-card floating-card-top">
              <span className="floating-icon" aria-hidden="true">🚗</span>
              <div><strong>Your car, your driver</strong><small>Hire a driver for your own vehicle</small></div>
            </div>
            <div className="floating-card floating-card-bottom">
              <span className="floating-icon gold" aria-hidden="true">₹</span>
              <div><strong>From ₹{Number(settings.minimumDriverBooking || 500).toLocaleString('en-IN')}</strong><small>Minimum driver booking</small></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section services-section">
        <div className="container">
          <SectionHeading
            eyebrow="Driver services in Kozhikode & Calicut"
            title="Professional driver service for your own car"
            description="Choose the service that fits your day. We provide drivers to drive customers' own vehicles - we are not a car rental company."
            align="center"
          />
          <div className="service-grid">
            <ServiceCard
              icon="🚘"
              tag="Driver service"
              title="Book a Driver in Kozhikode"
              description="Need a personal driver in Kozhikode, Calicut or Kottakkal? We provide professional drivers for your own car for local trips, airport runs, family visits and outstation travel."
              points={['Drive your own car', 'Local and outstation trips', `Minimum booking ₹${Number(settings.minimumDriverBooking || 500).toLocaleString('en-IN')}`]}
              cta="Book a Driver"
              to="/driver-booking"
            />
            <ServiceCard
              icon="🗺️"
              tag="Route focus"
              title="Kottakkal to Kozhikode Driver"
              description="One of our most requested routes. Hire a call driver for your own car between Kottakkal, Tirur, Malappuram and Kozhikode with availability confirmed before travel."
              points={['One-way and return trips', 'Airport and family travel', 'Availability confirmed before booking']}
              cta="View Route Details"
              to="/kottakkal-to-kozhikode-driver"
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
              alt="Experienced driver providing safe driver service in Kerala"
              loading="lazy"
              onError={(event) => { event.currentTarget.src = '/images/hero-fallback.svg' }}
            />
          </div>
          <div className="why-content">
            <SectionHeading
              eyebrow="Why choose us"
              title="A dependable driver service in Kozhikode and Kottakkal"
              description="From a short trip in Kottakkal to a longer journey to Kozhikode or Calicut, we focus on making your travel simple and stress-free."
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
              eyebrow="Book a driver in Kozhikode"
              title="Hire a driver for your own car, without the stress"
              description="Share your pickup, destination, date and vehicle type. We will confirm availability and arrange a professional driver for your own vehicle."
            />
            <ol className="steps">
              <li><span>01</span><div><strong>Tell us your journey</strong><p>Fill the simple booking form with your travel details.</p></div></li>
              <li><span>02</span><div><strong>We confirm availability</strong><p>A professional driver is arranged for your vehicle and schedule, subject to availability.</p></div></li>
              <li><span>03</span><div><strong>Travel with peace of mind</strong><p>Use your own car while an experienced driver handles the road.</p></div></li>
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
          <SectionHeading
            eyebrow="Service areas near Kozhikode"
            title="Driver service enquiries across Kottakkal, Kozhikode and nearby Kerala"
            description="Our primary focus is the Kottakkal to Kozhikode route. We also take driver-on-call enquiries in nearby areas. Coverage depends on the trip and driver availability."
            align="center"
          />
          <div className="area-grid home-areas">
            {areas.map((area) => (
              <article key={area.title} className="area-card">
                <h3>{area.title}</h3>
                <p>{area.text}</p>
              </article>
            ))}
          </div>
          <div className="section-cta-row center">
            <Link to="/service-areas" className="button button-outline">View All Service Areas</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Common questions"
            title="Driver on call Kozhikode FAQs"
            description="Quick answers for customers looking to hire a driver for their own car in Kozhikode, Calicut, Kottakkal and nearby areas."
          />
          <div className="seo-faq-list">
            {homeFaqs.map((item) => (
              <article key={item.question} className="seo-faq-item">
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </article>
            ))}
          </div>
          <div className="section-cta-row">
            <p>Looking for more details about driver service in Kozhikode, Malappuram or nearby areas?</p>
            <Link to="/faq" className="inline-link">Read all FAQs <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      <section className="section contact-section">
        <div className="container contact-panel">
          <div>
            <span className="eyebrow">Contact & WhatsApp</span>
            <h2>Need a driver in Kozhikode, Calicut or Kottakkal?</h2>
            <p>Talk to our team. We will help you plan a driver booking for your own car and confirm availability before the trip.</p>
            <div className="hero-actions">
              <a href={phoneLink} className="button button-gold">Call +91 79092 51054</a>
              <a href={whatsappLink} className="button button-light" target="_blank" rel="noreferrer">WhatsApp Enquiry</a>
            </div>
          </div>
          <div className="contact-side">
            <p><span aria-hidden="true">📍</span> {settings.address}</p>
            <p><span aria-hidden="true">☎</span> <a href={phoneLink}>{settings.phone}</a></p>
            <p><span aria-hidden="true">✉</span> <a href={`mailto:${settings.email}`}>{settings.email}</a></p>
          </div>
        </div>
      </section>
    </>
  )
}
