import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import StatusBadge from '../components/StatusBadge'
import { api } from '../services/api'
import { demoVehicles } from '../data/demoVehicles'
import { useAuth } from '../context/AuthContext'
import { breadcrumbSchema } from '../data/seo'

const today = new Date().toISOString().slice(0, 10)
const emptyForm = {
  customer_name: '', mobile: '', pickup_location: '', start_date: '',
  rental_type: 'weekly', duration: '1', notes: '',
}

export default function CarRental() {
  const { user } = useAuth()
  const [vehicles, setVehicles] = useState(demoVehicles)
  const [usingDemo, setUsingDemo] = useState(true)
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)
  const [form, setForm] = useState({
    ...emptyForm,
    customer_name: user?.full_name || '',
    mobile: user?.phone || '',
  })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [booking, setBooking] = useState(null)

  useEffect(() => {
    api.getVehicles()
      .then((data) => {
        const list = Array.isArray(data) ? data : data.results || []
        if (list.length) {
          setVehicles(list)
          setUsingDemo(false)
        }
      })
      .catch(() => {})
  }, [])

  const visible = filter === 'All' ? vehicles : vehicles.filter((vehicle) => vehicle.category === filter)

  function openRequest(vehicle) {
    setSelected(vehicle)
    setForm({ ...form, vehicle: vehicle.id })
    setError('')
    setBooking(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function submit(event) {
    event.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const payload = {
        ...form,
        duration: Number(form.duration),
        vehicle: String(selected.id).startsWith('demo-') ? null : selected.id,
        vehicle_name: selected.name,
      }
      const data = await api.createRentalBooking(payload)
      setBooking(data)
      setSelected(null)
      setForm(emptyForm)
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <PageHero
        eyebrow="Car rental preview"
        title="Weekly & Monthly Car Rental Preview"
        description="Car rental preview for NRIs, visiting families and long stays in Kerala. Our primary service is driver-on-call for your own car; rental availability and pricing are confirmed by the team."
        canonicalPath="/car-rental"
        keywords="car rental Kottakkal, weekly car rental Kerala, monthly car rental Kerala, driver on call Kozhikode"
        schema={[breadcrumbSchema([['Home', '/'], ['Car Rental', '/car-rental']])]}
      />

      <section className="section rental-page-section">
        <div className="container">
          {booking ? (
            <div className="success-panel rental-success">
              <span className="success-icon" aria-hidden="true">✓</span>
              <h2>Rental request received</h2>
              <p>Reference: <strong>{booking.reference}</strong>. We will confirm vehicle availability and final pricing with you.</p>
              <div className="success-summary">
                <span>Status</span><StatusBadge status={booking.status} />
                <span>Vehicle</span><strong>{booking.vehicle_name}</strong>
              </div>
              <button type="button" className="button button-primary" onClick={() => setBooking(null)}>Make Another Request</button>
            </div>
          ) : selected ? (
            <div className="rental-request-card">
              <div className="rental-request-head">
                <div>
                  <span className="eyebrow">Rental request</span>
                  <h2>Request the {selected.name}</h2>
                  <p>We will contact you to confirm availability and the final quote.</p>
                </div>
                <button type="button" className="button button-outline button-small" onClick={() => setSelected(null)}>Back to cars</button>
              </div>
              <form className="form-grid" onSubmit={submit}>
                <label className="field"><span>Customer name *</span><input name="customer_name" required value={form.customer_name} onChange={(e) => setForm({ ...form, customer_name: e.target.value })} /></label>
                <label className="field"><span>Mobile number *</span><input name="mobile" required inputMode="tel" pattern="[0-9+\s-]{7,15}" value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} /></label>
                <label className="field"><span>Pickup location *</span><input name="pickup_location" required placeholder="Kottakkal, Malappuram or other location" value={form.pickup_location} onChange={(e) => setForm({ ...form, pickup_location: e.target.value })} /></label>
                <label className="field"><span>Start date *</span><input type="date" name="start_date" min={today} required value={form.start_date} onChange={(e) => setForm({ ...form, start_date: e.target.value })} /></label>
                <label className="field"><span>Rental period *</span><select name="rental_type" value={form.rental_type} onChange={(e) => setForm({ ...form, rental_type: e.target.value })}><option value="weekly">Weekly</option><option value="monthly">Monthly</option></select></label>
                <label className="field"><span>How many weeks/months? *</span><input type="number" name="duration" min="1" max="52" required value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} /></label>
                <label className="field field-full"><span>Additional instructions</span><textarea rows="3" name="notes" placeholder="Flight details, pickup point, driver preference..." value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} /></label>
                {error && <div className="form-error field-full" role="alert">{error}</div>}
                <div className="form-actions field-full">
                  <button className="button button-primary" type="submit" disabled={submitting}>{submitting ? 'Submitting…' : 'Send Rental Request'}</button>
                </div>
              </form>
            </div>
          ) : (
            <>
              <div className="rental-notice">
                <strong>{usingDemo ? 'Sample / demo data' : 'Current fleet'}</strong>
                <p>{usingDemo ? 'These vehicles, images and prices are illustrative only and will be replaced with real details before launch. Our primary service is driver-on-call for your own car.' : 'Prices and availability are set by the agency.'}</p>
              </div>
              <div className="filter-row" role="group" aria-label="Filter vehicles by category">
                {['All', 'Hatchback', 'Sedan', 'SUV'].map((category) => (
                  <button key={category} type="button" className={filter === category ? 'filter-button active' : 'filter-button'} onClick={() => setFilter(category)}>{category}</button>
                ))}
              </div>
              <div className="vehicle-grid">
                {visible.map((vehicle) => (
                  <article className="vehicle-card" key={vehicle.id}>
                    <div className="vehicle-image">
                      <img src={vehicle.image || '/images/hero-fallback.svg'} alt={`${vehicle.name} for weekly and monthly rental preview`} loading="lazy" onError={(e) => { e.currentTarget.src = '/images/hero-fallback.svg' }} />
                      {usingDemo && <span className="vehicle-demo">DEMO</span>}
                    </div>
                    <div className="vehicle-body">
                      <span className="vehicle-category">{vehicle.category}</span>
                      <h3>{vehicle.name}</h3>
                      <div className="vehicle-specs">
                        <span><strong>{vehicle.seating_capacity}</strong> seats</span>
                        <span><strong>{vehicle.transmission}</strong></span>
                        <span><strong>{vehicle.fuel_type}</strong></span>
                      </div>
                      <div className="vehicle-prices">
                        <div><span>Weekly {usingDemo ? '(sample)' : ''}</span><strong>₹{Number(vehicle.weekly_price || 0).toLocaleString('en-IN')}</strong></div>
                        <div><span>Monthly {usingDemo ? '(sample)' : ''}</span><strong>₹{Number(vehicle.monthly_price || 0).toLocaleString('en-IN')}</strong></div>
                      </div>
                      <p className="availability-line"><span aria-hidden="true">●</span> {vehicle.availability ? 'Available' : 'Currently unavailable'}</p>
                      <button type="button" className="button button-outline button-full" disabled={!vehicle.availability} onClick={() => openRequest(vehicle)}>Request Booking</button>
                    </div>
                  </article>
                ))}
              </div>
              {visible.length === 0 && <p className="empty-state">No vehicles in this category yet.</p>}
              <div className="rental-help">
                <h2>Looking for a driver for your own car instead?</h2>
                <p>Our primary service is professional driver-on-call in Kozhikode, Kottakkal and nearby Kerala areas.</p>
                <Link className="button button-primary" to="/driver-booking">Book a Driver</Link>
              </div>
            </>
          )}
        </div>
      </section>
    </>
  )
}
