import { Link, useLocation } from 'react-router-dom'
import SEO from '../components/SEO'

export default function ComingSoon() {
  const { pathname } = useLocation()
  const label = pathname.split('/').filter(Boolean).join(' ').replace(/-/g, ' ') || 'Page'

  return (
    <section className="section coming-soon">
      <SEO title={label} description="This page is being prepared for the new Driver On Call Agency website." canonicalPath={pathname} />
      <div className="container coming-soon-card">
        <span className="eyebrow">Coming in the next build phase</span>
        <h1>{label.replace(/\b\w/g, (char) => char.toUpperCase())}</h1>
        <p>This page is part of the new website build. The homepage preview is ready first.</p>
        <Link to="/" className="button button-primary">Back to Home</Link>
      </div>
    </section>
  )
}
