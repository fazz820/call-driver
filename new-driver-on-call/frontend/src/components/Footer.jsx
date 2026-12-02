import { Link } from 'react-router-dom'
import { useSiteSettings } from '../context/SiteSettingsContext'

const groups = [
  {
    title: 'Services',
    links: [
      { to: '/driver-booking', label: 'Book a Driver' },
      { to: '/car-rental', label: 'Car Rental' },
      { to: '/about', label: 'How It Works' },
    ],
  },
  {
    title: 'Company',
    links: [
      { to: '/about', label: 'About Us' },
      { to: '/contact', label: 'Contact Us' },
      { to: '/register', label: 'Customer Registration' },
      { to: '/dashboard', label: 'Customer Dashboard' },
    ],
  },
]

export default function Footer() {
  const settings = useSiteSettings()
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-intro">
          <div className="brand brand-footer">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 32 32" fill="none">
                <path d="M5 19h22l-2.6-7A4 4 0 0 0 20.6 10H11.4a4 4 0 0 0-3.8 2L5 19Z" fill="currentColor" />
                <circle cx="10" cy="21" r="2.2" fill="#0b1f3a" />
                <circle cx="22" cy="21" r="2.2" fill="#0b1f3a" />
              </svg>
            </span>
            <span className="brand-text">
              <strong>Driver On Call</strong>
              <small>AGENCY</small>
            </span>
          </div>
          <p>Reliable driver services and flexible car rentals in Kottakkal and across Kerala.</p>
          <p className="footer-location">{settings.location}</p>
        </div>

        {groups.map((group) => (
          <div key={group.title} className="footer-group">
            <h3>{group.title}</h3>
            <ul>
              {group.links.map((link) => (
                <li key={link.to + link.label}><Link to={link.to}>{link.label}</Link></li>
              ))}
            </ul>
          </div>
        ))}

        <div className="footer-group">
          <h3>Get in Touch</h3>
          <ul className="footer-contact">
            <li>{settings.phone}</li>
            <li>{settings.email}</li>
          </ul>
          <Link to="/contact" className="footer-cta">Contact / WhatsApp <span aria-hidden="true">→</span></Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} Driver On Call Agency. All rights reserved.</p>
        <p>Serving Kottakkal, Malappuram & Kerala.</p>
      </div>
    </footer>
  )
}
