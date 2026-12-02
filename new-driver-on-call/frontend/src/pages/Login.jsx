import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function submit(event) {
    event.preventDefault()
    setError('')
    setLoading(true)
    try {
      const user = await login(form)
      navigate(location.state?.from || (user.is_staff ? '/admin' : '/dashboard'), { replace: true })
    } catch (err) {
      setError('Unable to log in. Check your username and password.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <PageHero eyebrow="Customer account" title="Login" description="Log in to view your bookings and manage your details." canonicalPath="/login" noindex />
      <section className="section auth-section">
        <div className="auth-card">
          <form className="form-grid" onSubmit={submit}>
            <div className="form-head"><h2>Welcome back</h2><p>Enter your account details to continue.</p></div>
            <label className="field field-full"><span>Username *</span><input required autoComplete="username" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} /></label>
            <label className="field field-full"><span>Password *</span><input required type="password" autoComplete="current-password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></label>
            {error && <div className="form-error field-full" role="alert">{error}</div>}
            <div className="form-actions field-full">
              <button className="button button-primary button-full" type="submit" disabled={loading}>{loading ? 'Logging in…' : 'Login'}</button>
              <p>New here? <Link to="/register" className="inline-small">Create an account</Link></p>
            </div>
          </form>
        </div>
      </section>
    </>
  )
}
