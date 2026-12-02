import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { breadcrumbSchema, serviceSchema } from '../data/seo'

const AREAS = [
  {
    label: 'Primary focus',
    title: 'Kottakkal driver service',
    text: 'Kottakkal is our key service area. Request a driver for local trips, family visits, hospital appointments, or the popular Kottakkal to Kozhikode route. Availability is confirmed before travel.',
  },
  {
    label: 'Kozhikode / Calicut',
    title: 'Kozhikode driver on call',
    text: 'Need a driver in Kozhikode or Calicut? We handle city travel, station or airport connections, business trips and return journeys. Share pickup, destination and timing for confirmation.',
  },
  {
    label: 'Malappuram district',
    title: 'Malappuram driver service',
    text: 'Professional drivers for your own car in Malappuram for one-way, return and outstation trips. We confirm driver availability based on your route and schedule.',
  },
  {
    label: 'Tirur',
    title: 'Tirur driver service',
    text: 'For Tirur pickups, family functions, hospital visits and longer Kerala trips, send your trip details. We will confirm whether a driver is available for your requested time.',
  },
  {
    label: 'Nearby enquiry areas',
    title: 'Feroke, Ramanattukara, Kondotty, Kunnamangalam, Beypore',
    text: 'We take driver-on-call enquiries in these nearby areas around Kozhikode and Malappuram. These are handled as availability-based enquiries, not guaranteed coverage claims.',
  },
  {
    label: 'Ernakulam / Kochi',
    title: 'Ernakulam driver service',
    text: 'We take enquiries for Ernakulam and Kochi trips, including city travel and airport connections, subject to driver availability and trip schedule.',
  },
]

export default function ServiceAreas() {
  return (
    <>
      <PageHero
        eyebrow="Service areas"
        title="Driver Service Areas in Kerala"
        description="Driver on call service areas in Kerala. Primary focus Kottakkal to Kozhikode, with enquiries in Malappuram, Tirur, Feroke, Ramanattukara, Kondotty, Kunnamangalam, Beypore and Ernakulam. Coverage is confirmed before every trip."
        canonicalPath="/service-areas"
        keywords="Driver on Call Kozhikode, Call Driver Calicut, Driver in Kottakkal, Driver Service Malappuram, Driver in Tirur, Driver in Feroke, Driver in Ramanattukara, Driver in Kondotty, Driver in Kunnamangalam, Driver in Beypore"
        schema={[
          serviceSchema('Driver on call service areas in Kerala', 'Professional driver for your own car in Kottakkal, Kozhikode, Malappuram, Tirur and nearby Kerala locations. Availability confirmed for each trip.', '/service-areas'),
          breadcrumbSchema([['Home', '/'], ['Service Areas', '/service-areas']]),
        ]}
      />
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Kerala coverage</span>
            <h2>Professional drivers for your own car across central and north Kerala</h2>
            <p>Call Driver Agency provides drivers for your own car. Our primary focus is the Kottakkal to Kozhikode route. We also take enquiries in nearby Kerala areas, with availability confirmed before every trip.</p>
          </div>
          <div className="area-grid">
            {AREAS.map((area) => (
              <article key={area.title} className="area-card">
                <span className="service-tag">{area.label}</span>
                <h3>{area.title}</h3>
                <p>{area.text}</p>
              </article>
            ))}
          </div>
          <div className="section-cta-row">
            <p>Need a driver in Kozhikode, Calicut, Kottakkal or a nearby town? Send your route and timing so we can confirm availability.</p>
            <div className="hero-actions">
              <Link to="/driver-booking" className="button button-primary">Request a Driver</Link>
              <Link to="/kottakkal-to-kozhikode-driver" className="button button-outline">Kottakkal to Kozhikode Route</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
