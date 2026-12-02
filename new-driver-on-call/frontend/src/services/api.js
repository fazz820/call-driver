const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8001/api'

async function request(path, options = {}) {
  const token = localStorage.getItem('doc_token')
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Token ${token}` } : {}),
    ...(options.headers || {}),
  }

  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers,
  })

  let data = null
  try {
    data = await response.json()
  } catch {
    data = null
  }

  if (!response.ok) {
    const message = data?.detail || data?.error || Object.values(data || {}).flat().join(' ') || 'Something went wrong. Please try again.'
    throw new Error(message)
  }

  return data
}

function formRequest(path, formData, options = {}) {
  const token = localStorage.getItem('doc_token')
  return fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      ...(token ? { Authorization: `Token ${token}` } : {}),
      ...(options.headers || {}),
    },
    body: formData,
  }).then(async (response) => {
    let data = null
    try { data = await response.json() } catch { data = null }
    if (!response.ok) {
      const message = data?.detail || data?.error || Object.values(data || {}).flat().join(' ') || 'Upload failed.'
      throw new Error(message)
    }
    return data
  })
}

export const api = {
  getSiteSettings: () => request('/site-settings/'),
  sendEnquiry: (payload) => request('/enquiries/', { method: 'POST', body: JSON.stringify(payload) }),
  register: (payload) => request('/auth/register/', { method: 'POST', body: JSON.stringify(payload) }),
  login: (payload) => request('/auth/login/', { method: 'POST', body: JSON.stringify(payload) }),
  me: () => request('/auth/me/'),
  getVehicles: () => request('/vehicles/'),
  getVehicle: (id) => request(`/vehicles/${id}/`),
  createVehicle: (formData) => formRequest('/vehicles/', formData, { method: 'POST' }),
  updateVehicle: (id, formData) => formRequest(`/vehicles/${id}/`, formData, { method: 'PATCH' }),
  deleteVehicle: (id) => request(`/vehicles/${id}/`, { method: 'DELETE' }),
  createDriverBooking: (payload) => request('/driver-bookings/', { method: 'POST', body: JSON.stringify(payload) }),
  createRentalBooking: (payload) => request('/rental-bookings/', { method: 'POST', body: JSON.stringify(payload) }),
  getDriverBookings: () => request('/driver-bookings/'),
  getRentalBookings: () => request('/rental-bookings/'),
  updateDriverBooking: (id, payload) => request(`/driver-bookings/${id}/`, { method: 'PATCH', body: JSON.stringify(payload) }),
  updateRentalBooking: (id, payload) => request(`/rental-bookings/${id}/`, { method: 'PATCH', body: JSON.stringify(payload) }),
  getCustomers: () => request('/auth/customers/'),
  getDrivers: () => request('/drivers/'),
  createDriver: (payload) => request('/drivers/', { method: 'POST', body: JSON.stringify(payload) }),
  updateDriver: (id, payload) => request(`/drivers/${id}/`, { method: 'PATCH', body: JSON.stringify(payload) }),
  getEnquiries: () => request('/enquiries/'),
  updateSiteSettings: (payload) => request('/site-settings/update/', { method: 'PATCH', body: JSON.stringify(payload) }),
}
