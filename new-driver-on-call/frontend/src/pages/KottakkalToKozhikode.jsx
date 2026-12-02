import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { FAQ_ITEMS, breadcrumbSchema, faqSchema, serviceSchema } from '../data/seo'

const routeFaqs = FAQ_ITEMS.slice(0, 4)

export default function KottakkalToKozhikode() {
  return (
    <>
      <PageHero
        eyebrow="Kottakkal · Tirur · Malappuram · Kozhikode"
        title="Kottakkal to Kozhikode Driver Service"
        description="Book a professional driver for the Kottakkal to Kozhikode route. Driver-on-call service for your own car, with availability confirmed for Kottakkal, Tirur, Malappuram and Kozhikode."
        canonicalPath="/kottakkal-to-kozhikode-driver"
        keywords="Kottakkal to Kozhikode driver, Driver on Call Kozhikode, Call Driver Kottakkal, Driver Service Calicut, driver for own car Kottakkal to Kozhikode"
        schema={[
          serviceSchema('Kottakkal to Kozhikode driver service', 'Professional driver for your own car on the Kottakkal to Kozhikode route. Availability confirmed before every trip.', '/kottakkal-to-kozhikode-driver'),
          faqSchema(routeFaqs),
          breadcrumbSchema([['Home', '/'], ['Kottakkal to Kozhikode Driver Service', '/kottakkal-to-kozhikode-driver']]),
        ]}
      />

      <section className="section">
        <div className="container route-layout">
          <div>
            <span className="eyebrow">A commonly requested route</span>
            <h2>Travel between Kottakkal and Kozhikode with a driver for your own car</h2>
            <p>If you need to travel from Kottakkal to Kozhikode — or the other way around — a driver-on-call service lets you use your own car without driving yourself.</p>
            <p>This is a practical option for business travel, family visits, airport connections, hospital appointments and one-way trips. You choose the car you are comfortable with, and a professional driver handles the journey. Our team coordinates availability for pickups in Kottakkal, Tirur, Malappuram and Kozhikode, and confirms the details before the trip.</p>
            <ul className="check-list">
              <li><span aria-hidden="true">✓</span> Driver for your own car — you keep your vehicle</li>
              <li><span aria-hidden="true">✓</span> Pickup and destination details confirmed in advance</li>
              <li><span aria-hidden="true">✓</span> Listed services with prices shown before booking</li>
              <li><span aria-hidden="true">✓</span> Support for nearby towns across Malappuram and Kozhikode</li>
            </ul>
            <div className="hero-actions">
              <Link to="/driver-booking" className="button button-primary">Request a Driver</Link>
              <Link to="/service-areas" className="button button-outline">View Service Areas</Link>
            </div>
          </div>

          <aside className="route-snapshot">
            <span className="eyebrow">Route snapshot</span>
            <h3>Kottakkal → Kozhikode</h3>
            <dl>
              <div><dt>Service type</dt><dd>Driver for your own car</dd></div>
              <div><dt>Common pickups</dt><dd>Kottakkal, Tirur, Malappuram</dd></div>
              <div><dt>Common drop-offs</dt><dd>Kozhikode, Calicut city</dd></div>
              <div><dt>Trip types</dt><dd>One-way, return, airport, outstation</dd></div>
              <div><dt>Booking</dt><dd>Online request or phone</dd></div>
            </dl>
            <p className="snapshot-note">Availability depends on the date, time and driver coverage for your trip.</p>
          </aside>
        </div>
      </section>

      <section className="section light-section">
        <div className="container">
          <div className="section-heading heading-center">
            <span className="eyebrow">How it works</span>
            <h2>Requesting a driver for this route</h2>
          </div>
          <div className="steps-grid">
            <article className="step-card"><span>01</span><h3>Pick a service</h3><p>Choose the service that matches your one-way, return or outstation trip.</p></article>
            <article className="step-card"><span>02</span><h3>Add route details</h3><p>Enter Kottakkal or Kozhikode as pickup and destination, plus your preferred time.</p></article>
            <article className="step-card"><span>03</span><h3>Confirm availability</h3><p>Our team reviews the request and confirms the driver and details with you.</p></article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Nearby coverage</span>
            <h2>Driver service around Kottakkal and Kozhikode</h2>
            <p>We also take enquiries from nearby towns. Coverage depends on the trip and driver availability.</p>
          </div>
          <div className="area-grid compact-areas">
            <article className="area-card"><h3>Kottakkal</h3><p>Pickups for Kottakkal town, nearby homes and local landmarks.</p></article>
            <article className="area-card"><h3>Kozhikode / Calicut</h3><p>Drop-offs and pickups in Kozhikode and Calicut city areas.</p></article>
            <article className="area-card"><h3>Tirur</h3><p>Convenient for trips starting near Tirur and the coastal belt.</p></article>
            <article className="area-card"><h3>Malappuram</h3><p>Enquiries for Malappuram town and surrounding areas.</p></article>
          </div>
        </div>
      </section>

      <section className="section light-section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Common questions</span>
            <h2>Kottakkal to Kozhikode driver FAQs</h2>
          </div>
          <div className="seo-faq-list">
            {routeFaqs.map((item) => (
              <article key={item.question} className="seo-faq-item">
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </article>
            ))}
          </div>
          <p className="section-note">Have a different question? <Link to="/faq" className="inline-small">Read all FAQs</Link> or <Link to="/contact" className="inline-small">contact our team</Link>.</p>
        </div>
      </section>
    </>
  )
}
