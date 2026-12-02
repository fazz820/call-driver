import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { useAuth } from '../context/AuthContext'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ username: '', full_name: '', email: '', phone: '', password: '', confirm_password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function submit(event) {
    event.preventDefault()
    setError('')
    if (form.password !== form.confirm_password) {
      setError('Passwords do not match.')
      return
    }
    setLoading(true)
    try {
      await register(form)
      navigate('/dashboard')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <PageHero eyebrow="Customer account" title="Customer Registration" description="Create an account to book drivers, request rental cars and track your bookings." canonicalPath="/register" noindex />
      <section className="section auth-section">
        <div className="auth-card">
          <form className="form-grid" onSubmit={submit}>
            <div className="form-head"><h2>Create your account</h2><p>It only takes a minute.</p></div>
            <label className="field"><span>Full name *</span><input required value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} /></label>
            <label className="field"><span>Mobile number *</span><input required inputMode="tel" pattern="[0-9+\s-]{7,15}" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></label>
            <label className="field"><span>Username *</span><input required autoComplete="username" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} /></label>
            <label className="field"><span>Email</span><input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
            <label className="field"><span>Password *</span><input required type="password" minLength="6" autoComplete="new-password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></label>
            <label className="field"><span>Confirm password *</span><input required type="password" minLength="6" autoComplete="new-password" value={form.confirm_password} onChange={(e) => setForm({ ...form, confirm_password: e.target.value })} /></label>
            {error && <div className="form-error field-full" role="alert">{error}</div>}
            <div className="form-actions field-full">
              <button className="button button-primary button-full" type="submit" disabled={loading}>{loading ? 'Creating account…' : 'Create Account'}</button>
              <p>Already registered? <Link to="/login" className="inline-small">Login here</Link></p>
            </div>
          </form>
        </div>
      </section>
    </>
  )
}
