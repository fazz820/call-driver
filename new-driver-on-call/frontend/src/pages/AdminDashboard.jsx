import { useEffect, useState } from 'react'
import PageHero from '../components/PageHero'
import StatusBadge from '../components/StatusBadge'
import { api } from '../services/api'

const tabs = [
  { id: 'overview', label: 'Overview' },
  { id: 'driver-bookings', label: 'Driver Bookings' },
  { id: 'rental-bookings', label: 'Rental Requests' },
  { id: 'vehicles', label: 'Vehicles' },
  { id: 'customers', label: 'Customers' },
  { id: 'drivers', label: 'Drivers' },
  { id: 'settings', label: 'Site Settings' },
]

const emptyVehicle = {
  name: '', category: 'Hatchback', seating_capacity: 5, transmission: 'Manual',
  fuel_type: 'Petrol', weekly_price: '', monthly_price: '', availability: true, description: '',
}

export default function AdminDashboard() {
  const [tab, setTab] = useState('overview')
  const [driverBookings, setDriverBookings] = useState([])
  const [rentalBookings, setRentalBookings] = useState([])
  const [vehicles, setVehicles] = useState([])
  const [customers, setCustomers] = useState([])
  const [drivers, setDrivers] = useState([])
  const [settings, setSettings] = useState({ phone: '', whatsapp_number: '', email: '', address: '', min_driver_booking: 500 })
  const [vehicleForm, setVehicleForm] = useState(emptyVehicle)
  const [vehicleImage, setVehicleImage] = useState(null)
  const [editingVehicle, setEditingVehicle] = useState(null)
  const [driverForm, setDriverForm] = useState({ name: '', mobile: '', experience_years: 0, status: 'available', notes: '' })
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  function load() {
    Promise.all([
      api.getDriverBookings(), api.getRentalBookings(), api.getVehicles(),
      api.getCustomers(), api.getDrivers(), api.getSiteSettings(),
    ])
      .then(([d, r, v, c, dr, s]) => {
        setDriverBookings(Array.isArray(d) ? d : d.results || [])
        setRentalBookings(Array.isArray(r) ? r : r.results || [])
        setVehicles(Array.isArray(v) ? v : v.results || [])
        setCustomers(Array.isArray(c) ? c : c.results || [])
        setDrivers(Array.isArray(dr) ? dr : dr.results || [])
        setSettings(s)
      })
      .catch((err) => setError(err.message))
  }

  useEffect(load, [])

  async function updateBooking(type, id, status) {
    try {
      const update = type === 'driver' ? api.updateDriverBooking : api.updateRentalBooking
      await update(id, { status })
      setMessage('Booking status updated.')
      load()
    } catch (err) { setError(err.message) }
  }

  async function submitVehicle(event) {
    event.preventDefault()
    setError('')
    const data = new FormData()
    Object.entries(vehicleForm).forEach(([key, value]) => data.append(key, value))
    if (vehicleImage) data.append('image', vehicleImage)
    try {
      if (editingVehicle) await api.updateVehicle(editingVehicle, data)
      else await api.createVehicle(data)
      setVehicleForm(emptyVehicle)
      setVehicleImage(null)
      setEditingVehicle(null)
      setMessage(editingVehicle ? 'Vehicle updated.' : 'Vehicle added.')
      load()
    } catch (err) { setError(err.message) }
  }

  function editVehicle(vehicle) {
    setEditingVehicle(vehicle.id)
    setVehicleForm({
      name: vehicle.name, category: vehicle.category, seating_capacity: vehicle.seating_capacity,
      transmission: vehicle.transmission, fuel_type: vehicle.fuel_type,
      weekly_price: vehicle.weekly_price, monthly_price: vehicle.monthly_price,
      availability: vehicle.availability, description: vehicle.description || '',
    })
    setTab('vehicles')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function submitDriver(event) {
    event.preventDefault()
    try {
      await api.createDriver(driverForm)
      setDriverForm({ name: '', mobile: '', experience_years: 0, status: 'available', notes: '' })
      setMessage('Driver added.')
      load()
    } catch (err) { setError(err.message) }
  }

  async function submitSettings(event) {
    event.preventDefault()
    try {
      await api.updateSiteSettings(settings)
      setMessage('Website contact information updated.')
      load()
    } catch (err) { setError(err.message) }
  }

  return (
    <>
      <PageHero eyebrow="Admin" title="Admin Dashboard" description="Manage bookings, vehicles, drivers and website information." canonicalPath="/admin" noindex />
      <section className="section dashboard-section admin-section">
        <div className="container">
          {message && <div className="form-success">{message}</div>}
          {error && <div className="form-error">{error}</div>}

          <div className="admin-tabs" role="tablist">
            {tabs.map((item) => (
              <button key={item.id} type="button" role="tab" aria-selected={tab === item.id} className={tab === item.id ? 'admin-tab active' : 'admin-tab'} onClick={() => setTab(item.id)}>{item.label}</button>
            ))}
          </div>

          {tab === 'overview' && (
            <div className="dashboard-cards">
              <div className="stat-card"><span>Driver bookings</span><strong>{driverBookings.length}</strong></div>
              <div className="stat-card"><span>Rental requests</span><strong>{rentalBookings.length}</strong></div>
              <div className="stat-card"><span>Vehicles</span><strong>{vehicles.length}</strong></div>
              <div className="stat-card"><span>Customers</span><strong>{customers.length}</strong></div>
            </div>
          )}

          {tab === 'driver-bookings' && (
            <div className="dashboard-panel">
              <h2>Driver bookings</h2>
              <div className="table-wrap">
                <table>
                  <thead><tr><th>Ref</th><th>Customer</th><th>Journey</th><th>Date / Time</th><th>Status</th><th>Update</th></tr></thead>
                  <tbody>
                    {driverBookings.map((item) => (
                      <tr key={item.id}>
                        <td>{item.reference}</td>
                        <td>{item.customer_name}<small>{item.mobile}</small></td>
                        <td>{item.pickup_location} → {item.destination}</td>
                        <td>{item.date} · {item.time}</td>
                        <td><StatusBadge status={item.status} /></td>
                        <td><select value={item.status} onChange={(e) => updateBooking('driver', item.id, e.target.value)}>{['pending', 'confirmed', 'completed', 'cancelled'].map((s) => <option key={s}>{s}</option>)}</select></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === 'rental-bookings' && (
            <div className="dashboard-panel">
              <h2>Car rental requests</h2>
              <div className="table-wrap">
                <table>
                  <thead><tr><th>Ref</th><th>Customer</th><th>Vehicle</th><th>Period</th><th>Status</th><th>Update</th></tr></thead>
                  <tbody>
                    {rentalBookings.map((item) => (
                      <tr key={item.id}>
                        <td>{item.reference}</td>
                        <td>{item.customer_name}<small>{item.mobile}</small></td>
                        <td>{item.vehicle_name || item.vehicle_details?.name}</td>
                        <td>{item.rental_type} · {item.duration}</td>
                        <td><StatusBadge status={item.status} /></td>
                        <td><select value={item.status} onChange={(e) => updateBooking('rental', item.id, e.target.value)}>{['pending', 'confirmed', 'completed', 'cancelled'].map((s) => <option key={s}>{s}</option>)}</select></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === 'vehicles' && (
            <div className="admin-split">
              <div className="dashboard-panel">
                <h2>Fleet ({vehicles.length})</h2>
                <div className="table-wrap">
                  <table>
                    <thead><tr><th>Vehicle</th><th>Category</th><th>Weekly</th><th>Monthly</th><th>Available</th><th></th></tr></thead>
                    <tbody>
                      {vehicles.map((vehicle) => (
                        <tr key={vehicle.id}>
                          <td>{vehicle.name}</td>
                          <td>{vehicle.category}</td>
                          <td>₹{Number(vehicle.weekly_price).toLocaleString('en-IN')}</td>
                          <td>₹{Number(vehicle.monthly_price).toLocaleString('en-IN')}</td>
                          <td>{vehicle.availability ? 'Yes' : 'No'}</td>
                          <td><button type="button" className="table-link" onClick={() => editVehicle(vehicle)}>Edit</button></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {vehicles.length === 0 && <p className="empty-state">No real vehicles added yet. The public page shows sample data.</p>}
              </div>
              <div className="dashboard-panel">
                <h2>{editingVehicle ? 'Edit vehicle' : 'Add vehicle'}</h2>
                <form className="form-grid compact-form" onSubmit={submitVehicle}>
                  <label className="field field-full"><span>Name *</span><input required value={vehicleForm.name} onChange={(e) => setVehicleForm({ ...vehicleForm, name: e.target.value })} /></label>
                  <label className="field"><span>Category *</span><select value={vehicleForm.category} onChange={(e) => setVehicleForm({ ...vehicleForm, category: e.target.value })}>{['Hatchback', 'Sedan', 'SUV'].map((c) => <option key={c}>{c}</option>)}</select></label>
                  <label className="field"><span>Seats *</span><input type="number" min="2" max="10" required value={vehicleForm.seating_capacity} onChange={(e) => setVehicleForm({ ...vehicleForm, seating_capacity: e.target.value })} /></label>
                  <label className="field"><span>Transmission *</span><select value={vehicleForm.transmission} onChange={(e) => setVehicleForm({ ...vehicleForm, transmission: e.target.value })}>{['Manual', 'Automatic'].map((c) => <option key={c}>{c}</option>)}</select></label>
                  <label className="field"><span>Fuel type *</span><select value={vehicleForm.fuel_type} onChange={(e) => setVehicleForm({ ...vehicleForm, fuel_type: e.target.value })}>{['Petrol', 'Diesel', 'Hybrid', 'Electric'].map((c) => <option key={c}>{c}</option>)}</select></label>
                  <label className="field"><span>Weekly price (₹) *</span><input type="number" min="0" required value={vehicleForm.weekly_price} onChange={(e) => setVehicleForm({ ...vehicleForm, weekly_price: e.target.value })} /></label>
                  <label className="field"><span>Monthly price (₹) *</span><input type="number" min="0" required value={vehicleForm.monthly_price} onChange={(e) => setVehicleForm({ ...vehicleForm, monthly_price: e.target.value })} /></label>
                  <label className="field field-full"><span>Availability</span><select value={vehicleForm.availability ? 'true' : 'false'} onChange={(e) => setVehicleForm({ ...vehicleForm, availability: e.target.value === 'true' })}><option value="true">Available</option><option value="false">Unavailable</option></select></label>
                  <label className="field field-full"><span>Image</span><input type="file" accept="image/*" onChange={(e) => setVehicleImage(e.target.files?.[0] || null)} /></label>
                  <label className="field field-full"><span>Description</span><textarea rows="2" value={vehicleForm.description} onChange={(e) => setVehicleForm({ ...vehicleForm, description: e.target.value })} /></label>
                  <div className="form-actions field-full">
                    <button className="button button-primary" type="submit">{editingVehicle ? 'Save Changes' : 'Add Vehicle'}</button>
                    {editingVehicle && <button type="button" className="button button-outline" onClick={() => { setEditingVehicle(null); setVehicleForm(emptyVehicle) }}>Cancel</button>}
                  </div>
                </form>
              </div>
            </div>
          )}

          {tab === 'customers' && (
            <div className="dashboard-panel">
              <h2>Customers ({customers.length})</h2>
              <div className="table-wrap">
                <table>
                  <thead><tr><th>Name</th><th>Username</th><th>Phone</th><th>Email</th><th>Joined</th></tr></thead>
                  <tbody>
                    {customers.map((customer) => (
                      <tr key={customer.id}>
                        <td>{customer.full_name || '—'}</td>
                        <td>{customer.username}</td>
                        <td>{customer.phone || '—'}</td>
                        <td>{customer.email || '—'}</td>
                        <td>{new Date(customer.date_joined).toLocaleDateString('en-IN')}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === 'drivers' && (
            <div className="admin-split">
              <div className="dashboard-panel">
                <h2>Drivers ({drivers.length})</h2>
                <div className="table-wrap">
                  <table>
                    <thead><tr><th>Name</th><th>Mobile</th><th>Experience</th><th>Status</th></tr></thead>
                    <tbody>
                      {drivers.map((driver) => (
                        <tr key={driver.id}>
                          <td>{driver.name}</td>
                          <td>{driver.mobile}</td>
                          <td>{driver.experience_years} years</td>
                          <td><StatusBadge status={driver.status} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="dashboard-panel">
                <h2>Add a driver</h2>
                <form className="form-grid compact-form" onSubmit={submitDriver}>
                  <label className="field field-full"><span>Name *</span><input required value={driverForm.name} onChange={(e) => setDriverForm({ ...driverForm, name: e.target.value })} /></label>
                  <label className="field field-full"><span>Mobile *</span><input required value={driverForm.mobile} onChange={(e) => setDriverForm({ ...driverForm, mobile: e.target.value })} /></label>
                  <label className="field"><span>Experience (years)</span><input type="number" min="0" value={driverForm.experience_years} onChange={(e) => setDriverForm({ ...driverForm, experience_years: e.target.value })} /></label>
                  <label className="field"><span>Status</span><select value={driverForm.status} onChange={(e) => setDriverForm({ ...driverForm, status: e.target.value })}>{['available', 'on_trip', 'inactive'].map((s) => <option key={s}>{s}</option>)}</select></label>
                  <label className="field field-full"><span>Notes</span><textarea rows="2" value={driverForm.notes} onChange={(e) => setDriverForm({ ...driverForm, notes: e.target.value })} /></label>
                  <div className="form-actions field-full"><button className="button button-primary" type="submit">Add Driver</button></div>
                </form>
              </div>
            </div>
          )}

          {tab === 'settings' && (
            <div className="dashboard-panel settings-panel">
              <h2>Website contact information</h2>
              <form className="form-grid" onSubmit={submitSettings}>
                <label className="field"><span>Phone</span><input value={settings.phone || ''} onChange={(e) => setSettings({ ...settings, phone: e.target.value })} /></label>
                <label className="field"><span>WhatsApp number</span><input value={settings.whatsapp_number || ''} onChange={(e) => setSettings({ ...settings, whatsapp_number: e.target.value })} /></label>
                <label className="field field-full"><span>Email</span><input type="email" value={settings.email || ''} onChange={(e) => setSettings({ ...settings, email: e.target.value })} /></label>
                <label className="field field-full"><span>Address</span><textarea rows="2" value={settings.address || ''} onChange={(e) => setSettings({ ...settings, address: e.target.value })} /></label>
                <label className="field"><span>Minimum driver booking (₹) *</span><input type="number" min="0" required value={settings.min_driver_booking ?? 500} onChange={(e) => setSettings({ ...settings, min_driver_booking: e.target.value })} /></label>
                <div className="form-actions field-full"><button className="button button-primary" type="submit">Save Settings</button></div>
              </form>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
