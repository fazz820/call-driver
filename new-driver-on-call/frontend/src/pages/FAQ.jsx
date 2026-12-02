import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { FAQ_ITEMS, breadcrumbSchema, faqSchema } from '../data/seo'

const items = FAQ_ITEMS

export default function FAQ() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Driver Service FAQs"
        description="Answers about driver-on-call service in Kottakkal, Kozhikode, Calicut, Malappuram, Tirur and nearby Kerala areas: how booking works, using your own car, availability and fares."
        canonicalPath="/faq"
        keywords="driver service FAQ Kozhikode, call driver Kottakkal FAQ, driver for own car Kerala, Kottakkal to Kozhikode driver questions"
        schema={[
          faqSchema(items),
          breadcrumbSchema([['Home', '/'], ['FAQ', '/faq']]),
        ]}
      />
      <section className="section">
        <div className="container">
          <div className="seo-faq-list">
            {items.map((item) => (
              <article key={item.question} className="seo-faq-item">
                <h2>{item.question}</h2>
                <p>{item.answer}</p>
              </article>
            ))}
          </div>
          <div className="section-cta-row">
            <p>Need help with a specific trip? Our team can confirm availability before you book.</p>
            <div className="hero-actions">
              <Link to="/driver-booking" className="button button-primary">Book a Driver</Link>
              <Link to="/contact" className="button button-outline">Contact Us</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
