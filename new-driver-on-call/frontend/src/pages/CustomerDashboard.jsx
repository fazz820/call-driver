import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import PageHero from '../components/PageHero'
import StatusBadge from '../components/StatusBadge'
import { api } from '../services/api'
import { useAuth } from '../context/AuthContext'

export default function CustomerDashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [driverBookings, setDriverBookings] = useState([])
  const [rentalBookings, setRentalBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    Promise.all([api.getDriverBookings(), api.getRentalBookings()])
      .then(([driver, rental]) => {
        setDriverBookings(Array.isArray(driver) ? driver : driver.results || [])
        setRentalBookings(Array.isArray(rental) ? rental : rental.results || [])
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  const all = [
    ...driverBookings.map((item) => ({ ...item, kind: 'Driver booking' })),
    ...rentalBookings.map((item) => ({ ...item, kind: 'Car rental' })),
  ].sort((a, b) => new Date(b.created_at) - new Date(a.created_at))

  return (
    <>
      <PageHero eyebrow="Customer dashboard" title={`Hello, ${user?.full_name || user?.username}`} description="Manage your driver bookings and rental requests from one place." canonicalPath="/dashboard" noindex />
      <section className="section dashboard-section">
        <div className="container dashboard-layout">
          <aside className="dashboard-sidebar">
            <div className="sidebar-profile">
              <span className="avatar" aria-hidden="true">{(user?.full_name || user?.username || 'U').slice(0, 1).toUpperCase()}</span>
              <strong>{user?.full_name || user?.username}</strong>
              <small>Customer account</small>
            </div>
            <nav aria-label="Dashboard navigation">
              <Link to="/dashboard" className="side-link active">Overview</Link>
              <Link to="/booking-history" className="side-link">Booking History</Link>
              <Link to="/driver-booking" className="side-link">Book a Driver</Link>
              <Link to="/car-rental" className="side-link">Rent a Car</Link>
              <button type="button" className="side-link side-button" onClick={() => { logout(); navigate('/') }}>Logout</button>
            </nav>
          </aside>

          <div className="dashboard-main">
            {error && <div className="form-error">{error}</div>}
            <div className="dashboard-cards">
              <div className="stat-card"><span>Driver bookings</span><strong>{driverBookings.length}</strong></div>
              <div className="stat-card"><span>Rental requests</span><strong>{rentalBookings.length}</strong></div>
              <div className="stat-card"><span>Pending</span><strong>{all.filter((item) => item.status === 'pending').length}</strong></div>
            </div>
            <div className="dashboard-panel">
              <div className="panel-head">
                <h2>Recent activity</h2>
                <Link to="/booking-history" className="inline-link">View all <span aria-hidden="true">→</span></Link>
              </div>
              {loading ? <p>Loading bookings…</p> : all.length === 0 ? (
                <div className="empty-state">
                  <p>You have no bookings yet.</p>
                  <Link to="/driver-booking" className="button button-primary">Book a Driver</Link>
                </div>
              ) : (
                <div className="table-wrap">
                  <table>
                    <thead><tr><th>Reference</th><th>Service</th><th>Date</th><th>Status</th><th></th></tr></thead>
                    <tbody>
                      {all.slice(0, 5).map((item) => (
                        <tr key={`${item.kind}-${item.id}`}>
                          <td>{item.reference}</td>
                          <td>{item.kind}</td>
                          <td>{item.date || item.start_date}</td>
                          <td><StatusBadge status={item.status} /></td>
                          <td><Link to="/booking-history" className="table-link">Details</Link></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
