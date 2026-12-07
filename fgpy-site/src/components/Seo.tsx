import { useEffect, type ReactNode } from 'react'

const BASE = 'https://forestalparaguay.com'
const OG_IMAGE = `${BASE}/img/og.jpg`

type SeoProps = {
  title: string
  description: string
  /** Ruta canónica, con barra final: "/" o "/servicios/<slug>/" */
  path: string
  noindex?: boolean
  jsonLd?: Record<string, unknown>[]
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

// Los metadatos se actualizan a mano: React 19 los sube al <head>, pero no
// reemplaza los de la ruta anterior y quedaban duplicados al navegar.
// El JSON-LD queda en el body, que es válido para Google.
export default function Seo({ title, description, path, noindex = false, jsonLd = [] }: SeoProps): ReactNode {
  const url = BASE + path

  useEffect(() => {
    document.title = title
    upsertMeta('name', 'description', description)
    upsertMeta('name', 'robots', noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large')
    upsertMeta('property', 'og:type', 'website')
    upsertMeta('property', 'og:locale', 'es_PY')
    upsertMeta('property', 'og:site_name', 'Forestal Paraguay')
    upsertMeta('property', 'og:url', url)
    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:image', OG_IMAGE)
    upsertMeta('property', 'og:image:type', 'image/jpeg')
    upsertMeta('property', 'og:image:width', '1200')
    upsertMeta('property', 'og:image:height', '630')
    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', title)
    upsertMeta('name', 'twitter:description', description)
    upsertMeta('name', 'twitter:image', OG_IMAGE)
    upsertCanonical(url)
  }, [title, description, url, noindex])

  return (
    <>
      {jsonLd.map((node, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(node) }} />
      ))}
    </>
  )
}
