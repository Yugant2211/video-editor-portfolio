import { useEffect } from 'react'
import { siteData } from '@/data/siteData'

function setMeta(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

/** Keeps <head> metadata and JSON-LD in sync with siteData so there is one place to edit. */
export function useSeo() {
  useEffect(() => {
    const { seo, brand, contact } = siteData
    document.title = seo.title
    setMeta('meta[name="description"]', 'name', 'description', seo.description)
    setMeta('meta[property="og:title"]', 'property', 'og:title', seo.title)
    setMeta('meta[property="og:description"]', 'property', 'og:description', seo.description)
    if (seo.ogImage) {
      setMeta('meta[property="og:image"]', 'property', 'og:image', seo.ogImage)
      setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', seo.ogImage)
    }

    // Replace the static JSON-LD from index.html rather than duplicating it.
    document.head.querySelectorAll('script[type="application/ld+json"]').forEach((n) => n.remove())
    const ld = document.createElement('script')
    ld.type = 'application/ld+json'
    ld.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: brand.name,
      jobTitle: brand.role,
      description: seo.description,
      email: `mailto:${contact.email}`,
      telephone: contact.phone.tel,
      sameAs: contact.socials.map((s) => s.url),
    })
    document.head.appendChild(ld)
    return () => {
      ld.remove()
    }
  }, [])
}
