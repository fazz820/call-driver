import { useEffect, useState } from 'react'
import PageHero from '../components/PageHero'
import StatusBadge from '../components/StatusBadge'
import { api } from '../services/api'

export default function BookingHistory() {
  const [driver, setDriver] = useState([])
  const [rental, setRental] = useState([])
  const [tab, setTab] = useState('driver')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    Promise.all([api.getDriverBookings(), api.getRentalBookings()])
      .then(([driverData, rentalData]) => {
        setDriver(Array.isArray(driverData) ? driverData : driverData.results || [])
        setRental(Array.isArray(rentalData) ? rentalData : rentalData.results || [])
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  const rows = tab === 'driver' ? driver : rental

  return (
    <>
      <PageHero eyebrow="Customer account" title="Booking History" description="View the details and current status of every booking request." canonicalPath="/booking-history" noindex />
      <section className="section dashboard-section">
        <div className="container">
          {error && <div className="form-error">{error}</div>}
          <div className="tabs">
            <button type="button" className={tab === 'driver' ? 'tab active' : 'tab'} onClick={() => setTab('driver')}>Driver bookings ({driver.length})</button>
            <button type="button" className={tab === 'rental' ? 'tab active' : 'tab'} onClick={() => setTab('rental')}>Rental requests ({rental.length})</button>
          </div>
          <div className="dashboard-panel">
            {loading ? <p>Loading…</p> : rows.length === 0 ? <p className="empty-state">No records found.</p> : (
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Reference</th>
                      {tab === 'driver' ? <><th>Pickup → Destination</th><th>Date / Time</th><th>Vehicle</th></> : <><th>Vehicle</th><th>Period</th><th>Start date</th></>}
                      <th>Status</th>
                      <th>Submitted</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((item) => (
                      <tr key={item.id}>
                        <td><strong>{item.reference}</strong></td>
                        {tab === 'driver' ? (
                          <>
                            <td>{item.pickup_location} → {item.destination}</td>
                            <td>{item.date} · {item.time}</td>
                            <td>{item.vehicle_type}</td>
                          </>
                        ) : (
                          <>
                            <td>{item.vehicle_name || item.vehicle_details?.name || 'Vehicle to be confirmed'}</td>
                            <td>{item.rental_type} · {item.duration}</td>
                            <td>{item.start_date}</td>
                          </>
                        )}
                        <td><StatusBadge status={item.status} /></td>
                        <td>{new Date(item.created_at).toLocaleDateString('en-IN')}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
