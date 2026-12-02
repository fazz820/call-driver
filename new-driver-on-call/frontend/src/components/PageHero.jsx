import SEO from './SEO'

export default function PageHero({
  title,
  description,
  eyebrow,
  canonicalPath,
  keywords,
  schema,
  noindex,
  ogTitle,
  ogDescription,
  ogImage,
}) {
  return (
    <>
      <SEO
        title={title}
        description={description}
        canonicalPath={canonicalPath}
        keywords={keywords}
        schema={schema}
        noindex={noindex}
        ogTitle={ogTitle}
        ogDescription={ogDescription}
        ogImage={ogImage}
      />
      <section className="page-hero">
        <div className="container">
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
      </section>
    </>
  )
}
