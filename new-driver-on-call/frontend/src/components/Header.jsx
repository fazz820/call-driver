import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home' },
  { to: '/driver-booking', label: 'Driver Booking' },
  { to: '/car-rental', label: 'Car Rental' },
  { to: '/service-areas', label: 'Service Areas' },
  { to: '/kottakkal-to-kozhikode-driver', label: 'Kottakkal-Kozhikode' },
  { to: '/faq', label: 'FAQ' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
]

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)} aria-label="Driver On Call Agency home">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none">
              <path d="M5 19h22l-2.6-7A4 4 0 0 0 20.6 10H11.4a4 4 0 0 0-3.8 2L5 19Z" fill="currentColor" />
              <path d="M7 18h18" stroke="#0b1f3a" strokeWidth="1.6" strokeLinecap="round" />
              <circle cx="10" cy="21" r="2.2" fill="#0b1f3a" />
              <circle cx="22" cy="21" r="2.2" fill="#0b1f3a" />
            </svg>
          </span>
          <span className="brand-text">
            <strong>Driver On Call</strong>
            <small>AGENCY</small>
          </span>
        </Link>

        <nav className={`main-nav ${open ? 'is-open' : ''}`} aria-label="Main navigation">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
          <div className="mobile-nav-actions">
            <Link to="/login" className="text-link" onClick={() => setOpen(false)}>Login</Link>
            <Link to="/driver-booking" className="button button-primary" onClick={() => setOpen(false)}>Book a Driver</Link>
          </div>
        </nav>

        <div className="header-actions">
          <Link to="/login" className="text-link">Login</Link>
          <Link to="/driver-booking" className="button button-primary button-small">Book a Driver</Link>
        </div>

        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
