import { useState } from 'react'
import PageHero from '../components/PageHero'
import { api } from '../services/api'
import { useSiteSettings } from '../context/SiteSettingsContext'
import { breadcrumbSchema } from '../data/seo'
import { phoneLink, whatsappLink } from '../config/site'

export default function Contact() {
  const settings = useSiteSettings()
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' })
  const [status, setStatus] = useState('')
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)

  async function submit(event) {
    event.preventDefault()
    setError('')
    setSending(true)
    try {
      await api.sendEnquiry(form)
      setStatus('Thank you. Your message has been received.')
      setForm({ name: '', phone: '', email: '', message: '' })
    } catch (err) {
      setError(err.message)
    } finally {
      setSending(false)
    }
  }

  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Contact Driver On Call Agency"
        description="Have a question about a driver booking in Kozhikode, Calicut, Kottakkal, Malappuram or nearby Kerala areas? Send us a message and we will confirm availability."
        canonicalPath="/contact"
        keywords="Contact call driver Kozhikode, driver on call Kottakkal contact, hire driver in Kozhikode, WhatsApp driver service Calicut"
        schema={[breadcrumbSchema([['Home', '/'], ['Contact', '/contact']])]}
      />
      <section className="section contact-page-section">
        <div className="container contact-page-grid">
          <div className="contact-details">
            <h2>Reach us for Kozhikode & Kottakkal driver enquiries</h2>
            <p>We help with driver-on-call requests for your own car. Coverage depends on trip details and driver availability.</p>
            <div className="contact-detail-item"><span aria-hidden="true">📍</span><div><strong>Address</strong><p>{settings.address}</p></div></div>
            <div className="contact-detail-item"><span aria-hidden="true">☎</span><div><strong>Phone</strong><p><a href={phoneLink}>{settings.phone}</a></p></div></div>
            <div className="contact-detail-item"><span aria-hidden="true">💬</span><div><strong>WhatsApp</strong><p><a href={whatsappLink} target="_blank" rel="noreferrer">{settings.phone}</a></p></div></div>
            <div className="contact-detail-item"><span aria-hidden="true">✉</span><div><strong>Email</strong><p><a href={`mailto:${settings.email}`}>{settings.email}</a></p></div></div>
            <div className="hero-actions">
              <a className="button button-primary" href={phoneLink}>Call Now</a>
              <a className="button button-outline" href={whatsappLink} target="_blank" rel="noreferrer">WhatsApp</a>
            </div>
          </div>
          <div className="booking-form-card">
            <form className="form-grid" onSubmit={submit}>
              <div className="form-head"><h2>Send a message</h2><p>Fill this form and our team will get back to you.</p></div>
              <label className="field"><span>Your name *</span><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
              <label className="field"><span>Mobile number *</span><input required inputMode="tel" pattern="[0-9+\s-]{7,15}" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></label>
              <label className="field field-full"><span>Email</span><input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
              <label className="field field-full"><span>Message *</span><textarea rows="5" required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="How can we help?" /></label>
              {error && <div className="form-error field-full" role="alert">{error}</div>}
              {status && <div className="form-success field-full" role="status">{status}</div>}
              <div className="form-actions field-full"><button className="button button-primary" type="submit" disabled={sending}>{sending ? 'Sending…' : 'Send Message'}</button></div>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
