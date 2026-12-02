import { useEffect } from 'react'

function setMeta(selector, attribute, value, tag = 'meta') {
  let element = document.head.querySelector(selector)
  if (!element) {
    element = document.createElement(tag)
    const name = selector.match(/name="([^"]+)"/)?.[1]
    const property = selector.match(/property="([^"]+)"/)?.[1]
    if (name) element.setAttribute('name', name)
    if (property) element.setAttribute('property', property)
    document.head.appendChild(element)
  }
  element.setAttribute(attribute, value)
}

export default function SEO({ title, description, canonicalPath = '/' }) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | Driver On Call Agency`
      : 'Driver On Call Agency | Driver Booking & Car Rental in Kottakkal, Kerala'
    document.title = fullTitle
    setMeta('meta[name="description"]', 'content', description || 'Reliable driver services and flexible car rentals in Kottakkal and across Kerala.')
    setMeta('link[rel="canonical"]', 'href', `https://driveroncall.online${canonicalPath}`, 'link')
    setMeta('meta[property="og:title"]', 'content', fullTitle)
    setMeta('meta[property="og:url"]', 'content', `https://driveroncall.online${canonicalPath}`)
  }, [title, description, canonicalPath])

  return null
}
