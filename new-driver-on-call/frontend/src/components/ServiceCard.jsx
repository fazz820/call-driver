import { Link } from 'react-router-dom'

export default function ServiceCard({ icon, tag, title, description, points, cta, to, className = '' }) {
  return (
    <article className={`service-card ${className}`}>
      <div className="service-card-top">
        <span className="service-icon" aria-hidden="true">{icon}</span>
        {tag && <span className="service-tag">{tag}</span>}
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
      {points?.length > 0 && (
        <ul className="service-points">
          {points.map((point) => (
            <li key={point}><span aria-hidden="true">✓</span> {point}</li>
          ))}
        </ul>
      )}
      <Link to={to} className="service-link">
        {cta} <span aria-hidden="true">→</span>
      </Link>
    </article>
  )
}
