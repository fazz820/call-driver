import { useState } from 'react'
import PageHero from '../components/PageHero'
import { api } from '../services/api'
import { useSiteSettings } from '../context/SiteSettingsContext'

export default function Contact() {
  const settings = useSiteSettings()
  const whatsappLink = settings.whatsapp_number ? `https://wa.me/${settings.whatsapp_number}` : '/contact'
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
        title="Contact & WhatsApp"
        description="Have a question about a driver booking or a long-term car rental? Send us a message."
        canonicalPath="/contact"
      />
      <section className="section contact-page-section">
        <div className="container contact-page-grid">
          <div className="contact-details">
            <h2>Reach us in Kottakkal</h2>
            <p>We are here to help you plan your journey across Malappuram and Kerala.</p>
            <div className="contact-detail-item"><span aria-hidden="true">📍</span><div><strong>Address</strong><p>{settings.address}</p></div></div>
            <div className="contact-detail-item"><span aria-hidden="true">☎</span><div><strong>Phone / WhatsApp</strong><p>{settings.phone}</p></div></div>
            <div className="contact-detail-item"><span aria-hidden="true">✉</span><div><strong>Email</strong><p>{settings.email}</p></div></div>
            <a className="button button-primary" href={whatsappLink}>Open WhatsApp</a>
            <p className="placeholder-note">Contact details are placeholders until the business confirms final values.</p>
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
