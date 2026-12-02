import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { api } from '../services/api'
import { useSiteSettings } from '../context/SiteSettingsContext'
import { useAuth } from '../context/AuthContext'
import { breadcrumbSchema, serviceSchema } from '../data/seo'

const today = new Date().toISOString().slice(0, 10)
const emptyForm = {
  customer_name: '', mobile: '', pickup_location: '', destination: '',
  date: '', time: '', vehicle_type: 'Sedan', instructions: '',
}

export default function DriverBooking() {
  const { user } = useAuth()
  const settings = useSiteSettings()
  const [form, setForm] = useState({
    ...emptyForm,
    customer_name: user?.full_name || '',
    mobile: user?.phone || '',
  })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [booking, setBooking] = useState(null)

  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value })

  async function submit(event) {
    event.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const data = await api.createDriverBooking(form)
      setBooking(data)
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
        eyebrow="Driver service"
        title="Book a Driver for Your Own Car"
        description="Book a professional driver in Kozhikode, Calicut, Kottakkal, Malappuram or nearby Kerala areas. Tell us where and when you need a driver and we will confirm availability."
        canonicalPath="/driver-booking"
        keywords="Book a Driver in Kozhikode, Hire a Driver in Kozhikode, Call Driver Calicut, Driver in Kottakkal, Driver for Own Car, Driver for Outstation Travel"
        schema={[
          serviceSchema('Driver booking for your own car', 'Professional driver-on-call service for your own car in Kozhikode, Kottakkal, Malappuram, Tirur and nearby Kerala areas.', '/driver-booking'),
          breadcrumbSchema([['Home', '/'], ['Driver Booking', '/driver-booking']]),
        ]}
      />

      <section className="section booking-section">
        <div className="container booking-layout">
          <div className="booking-form-card">
            {booking ? (
              <div className="success-panel">
                <span className="success-icon" aria-hidden="true">✓</span>
                <h2>Booking request received</h2>
                <p>Your reference number is <strong>{booking.reference}</strong>. Our team will contact you to confirm the details.</p>
                <div className="success-summary">
                  <span>Status</span><strong>{booking.status}</strong>
                  <span>Minimum base amount</span><strong>₹{booking.base_amount}</strong>
                </div>
                <div className="hero-actions">
                  <Link to="/dashboard" className="button button-primary">View My Bookings</Link>
                  <button type="button" className="button button-outline" onClick={() => setBooking(null)}>Book Another Driver</button>
                </div>
              </div>
            ) : (
              <form className="form-grid" onSubmit={submit}>
                <div className="form-head">
                  <h2>Driver booking details</h2>
                  <p>All fields marked * are required. We provide drivers for your own car.</p>
                </div>

                <label className="field">
                  <span>Customer name *</span>
                  <input name="customer_name" value={form.customer_name} onChange={update} required placeholder="Your full name" />
                </label>
                <label className="field">
                  <span>Mobile number *</span>
                  <input name="mobile" value={form.mobile} onChange={update} required inputMode="tel" placeholder="10-digit mobile number" pattern="[0-9+\s-]{7,15}" />
                </label>
                <label className="field">
                  <span>Pickup location *</span>
                  <input name="pickup_location" value={form.pickup_location} onChange={update} required placeholder="Kozhikode, Kottakkal, landmark or address" />
                </label>
                <label className="field">
                  <span>Destination *</span>
                  <input name="destination" value={form.destination} onChange={update} required placeholder="Where are you going?" />
                </label>
                <label className="field">
                  <span>Date *</span>
                  <input type="date" name="date" min={today} value={form.date} onChange={update} required />
                </label>
                <label className="field">
                  <span>Time *</span>
                  <input type="time" name="time" value={form.time} onChange={update} required />
                </label>
                <label className="field field-full">
                  <span>Vehicle type *</span>
                  <select name="vehicle_type" value={form.vehicle_type} onChange={update} required>
                    {['Hatchback', 'Sedan', 'SUV', 'Other'].map((type) => <option key={type}>{type}</option>)}
                  </select>
                </label>
                <label className="field field-full">
                  <span>Additional instructions</span>
                  <textarea name="instructions" rows="4" value={form.instructions} onChange={update} placeholder="Anything else we should know?" />
                </label>

                {error && <div className="form-error" role="alert">{error}</div>}

                <div className="form-actions field-full">
                  <button className="button button-primary" type="submit" disabled={submitting}>
                    {submitting ? 'Submitting…' : 'Submit Booking Request'}
                  </button>
                  <p>By submitting, you agree to be contacted about this booking.</p>
                </div>
              </form>
            )}
          </div>

          <aside className="booking-aside">
            <div className="aside-card price-aside">
              <span className="eyebrow">Pricing</span>
              <h3>₹{Number(settings.minimumDriverBooking || 500).toLocaleString('en-IN')}</h3>
              <p>Minimum base booking amount</p>
              <ul>
                <li><span aria-hidden="true">✓</span> Simple base pricing</li>
                <li><span aria-hidden="true">✓</span> No kilometre-rate options</li>
                <li><span aria-hidden="true">✓</span> Availability confirmed before trip</li>
              </ul>
            </div>
            <div className="aside-card">
              <h3>Popular routes & areas</h3>
              <p>Kottakkal to Kozhikode, Calicut city, Malappuram, Tirur and nearby enquiry areas.</p>
              <Link to="/service-areas" className="inline-link">View service areas <span aria-hidden="true">→</span></Link>
            </div>
            <div className="aside-card">
              <h3>Need help?</h3>
              <p>{settings.phone}</p>
              <p>{settings.location}</p>
              <Link to="/contact" className="inline-link">Contact us <span aria-hidden="true">→</span></Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
