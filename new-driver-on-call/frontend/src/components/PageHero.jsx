import SEO from './SEO'

export default function PageHero({ title, description, eyebrow, canonicalPath }) {
  return (
    <>
      <SEO title={title} description={description} canonicalPath={canonicalPath} />
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
      </section>
    </>
  )
}
