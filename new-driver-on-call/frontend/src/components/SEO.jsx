import { useEffect } from 'react'

const SITE_URL = 'https://driveroncall.online'
const SITE_NAME = 'Driver On Call Agency'
const DEFAULT_TITLE = 'Driver on Call Kozhikode & Kottakkal | Driver for Your Own Car in Kerala'
const DEFAULT_DESCRIPTION = 'Book a professional driver for your own car in Kozhikode, Calicut, Kottakkal, Malappuram, Tirur and nearby Kerala areas. Driver-on-call service with availability confirmed before every trip.'
const DEFAULT_IMAGE = `${SITE_URL}/images/hero-fallback.svg`

function upsertMeta(selector, attributes, tag = 'meta') {
  let element = document.head.querySelector(selector)
  if (!element) {
    element = document.createElement(tag)
    document.head.appendChild(element)
  }
  Object.entries(attributes).forEach(([key, value]) => {
    if (value === undefined || value === null || value === '') return
    element.setAttribute(key, value)
  })
  return element
}

function removeManagedSchemas() {
  document.head.querySelectorAll('script[data-seo-schema="true"]').forEach((node) => node.remove())
}

export default function SEO({
  title,
  description = DEFAULT_DESCRIPTION,
  keywords,
  canonicalPath = '/',
  ogTitle,
  ogDescription,
  ogImage = DEFAULT_IMAGE,
  ogType = 'website',
  twitterCard = 'summary_large_image',
  noindex = false,
  schema = [],
}) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${SITE_NAME}` : DEFAULT_TITLE
    const canonical = `${SITE_URL}${canonicalPath}`
    const socialTitle = ogTitle || fullTitle
    const socialDescription = ogDescription || description
    const robots = noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'

    document.title = fullTitle
    upsertMeta('meta[name="description"]', { name: 'description', content: description })
    if (keywords) upsertMeta('meta[name="keywords"]', { name: 'keywords', content: keywords })
    upsertMeta('meta[name="robots"]', { name: 'robots', content: robots })
    upsertMeta('link[rel="canonical"]', { rel: 'canonical', href: canonical }, 'link')

    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: socialTitle })
    upsertMeta('meta[property="og:description"]', { property: 'og:description', content: socialDescription })
    upsertMeta('meta[property="og:type"]', { property: 'og:type', content: ogType })
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonical })
    upsertMeta('meta[property="og:image"]', { property: 'og:image', content: ogImage })
    upsertMeta('meta[property="og:site_name"]', { property: 'og:site_name', content: SITE_NAME })
    upsertMeta('meta[property="og:locale"]', { property: 'og:locale', content: 'en_IN' })

    upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: twitterCard })
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: socialTitle })
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: socialDescription })
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: ogImage })

    removeManagedSchemas()
    const schemas = Array.isArray(schema) ? schema.filter(Boolean) : [schema].filter(Boolean)
    schemas.forEach((entry) => {
      const script = document.createElement('script')
      script.type = 'application/ld+json'
      script.setAttribute('data-seo-schema', 'true')
      script.text = JSON.stringify(entry)
      document.head.appendChild(script)
    })

    return () => {
      removeManagedSchemas()
    }
  }, [title, description, keywords, canonicalPath, ogTitle, ogDescription, ogImage, ogType, twitterCard, noindex, schema])

  return null
}
