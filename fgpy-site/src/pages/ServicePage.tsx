import { Link, useParams } from 'react-router-dom'
import Seo from '../components/Seo'
import { serviceDetails } from '../content/serviceDetails'
import { services } from '../content/services'
import { site } from '../content/site'

const BASE = 'https://forestalparaguay.com'

const steps = [
  { t: 'Apeo y trozado', d: 'Garra trozadora en monte' },
  { t: 'Chipeado', d: 'Biomasa en origen' },
  { t: 'Carga y transporte', d: 'Flota propia' },
  { t: 'Entrega en planta', d: 'Descarga con garra' },
]

export default function ServicePage() {
  const { slug = '' } = useParams()
  const service = services.find((s) => s.slug === slug)
  const detail = service ? serviceDetails[service.slug] : undefined

  if (!service || !detail) {
    return (
      <section className="flex min-h-svh flex-col justify-end gap-10 px-6 pb-16 pt-32 md:px-12">
        <Seo
          title="Servicio no encontrado | Forestal Paraguay"
          description="El servicio que buscás no existe. Volvé al inicio para ver los servicios forestales y los chips de biomasa de Forestal Paraguay."
          path={`/servicios/${slug}/`}
          noindex
        />
        <p className="label text-ink-muted">Error 404</p>
        <h1 className="max-w-3xl text-[clamp(2.5rem,7vw,6rem)] font-medium leading-[0.92] tracking-[-0.015em] text-balance">
          Este servicio no existe.
        </h1>
        <Link to="/#servicios" className="btn-primary self-start">
          Ver todos los servicios
        </Link>
      </section>
    )
  }

  const path = `/servicios/${service.slug}/`
  const url = BASE + path
  const others = services.filter((s) => s.slug !== service.slug)

  const serviceLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.short,
    url,
    image: `${BASE}${service.img}`,
    serviceType: service.title,
    areaServed: { '@type': 'AdministrativeArea', name: 'Itapúa, Paraguay' },
    provider: { '@id': `${BASE}/#business` },
  }

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${BASE}/` },
      { '@type': 'ListItem', position: 2, name: 'Servicios', item: `${BASE}/#servicios` },
      { '@type': 'ListItem', position: 3, name: service.title, item: url },
    ],
  }

  return (
    <>
      <Seo title={detail.metaTitle} description={detail.metaDescription} path={path} jsonLd={[serviceLd, breadcrumbLd]} />

      <article className="px-6 pt-32 pb-24 md:px-12 md:pt-40 md:pb-32">
        <nav aria-label="Ruta de navegación" className="mb-12">
          <ol className="flex flex-wrap items-center gap-x-3 gap-y-1 label text-ink-muted">
            <li>
              <Link to="/" className="transition-colors hover:text-brand-soft">Inicio</Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link to="/#servicios" className="transition-colors hover:text-brand-soft">Servicios</Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-ink">{service.title}</li>
          </ol>
        </nav>

        <div className="grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="label mb-4 text-brand-soft">Servicio {service.n}</p>
            <h1 data-anim="lines" className="max-w-3xl text-[clamp(2.5rem,6vw,5rem)] font-medium leading-[0.95] tracking-[-0.01em]">
              {service.title}
            </h1>
            <p data-anim="fade" className="mt-8 max-w-2xl text-xl leading-snug text-ink-muted">{detail.lead}</p>
            <ul data-anim="stagger" className="mt-8 flex flex-wrap gap-2 label text-ink-muted">
              {service.tags.map((t) => (
                <li key={t} className="border border-line px-2.5 py-1">{t}</li>
              ))}
            </ul>
            <div data-anim="fade" className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
              <Link to={`/?servicio=${service.slug}#cotizar`} className="btn-primary">
                Pedir cotización
              </Link>
              <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="link text-ink">
                {site.phone}
              </a>
            </div>
          </div>

          <figure data-anim="media" className="overflow-hidden lg:col-span-5">
            <img
              src={service.img}
              alt={detail.imageAlt}
              width={1200}
              height={1500}
              className="aspect-[4/5] w-full object-cover"
            />
          </figure>
        </div>

        <div className="mt-20 grid gap-12 border-t border-line pt-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="space-y-6 text-lg leading-relaxed text-ink-muted">
              {detail.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <h2 className="mt-14 text-2xl font-medium tracking-[-0.005em]">Qué incluye</h2>
            <ul className="mt-6 border-t border-line">
              {detail.includes.map((item) => (
                <li key={item} className="flex items-start gap-4 border-b border-line py-4 leading-snug">
                  <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-soft" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <h2 className="text-2xl font-medium tracking-[-0.005em]">Cómo trabajamos</h2>
            <ol className="mt-6 space-y-5">
              {steps.map((step, i) => (
                <li key={step.t} className="flex gap-4 border-t border-line pt-4">
                  <span className="font-mono text-xs text-brand-soft">0{i + 1}</span>
                  <span>
                    <span className="block font-medium leading-tight">{step.t}</span>
                    <span className="label text-ink-muted">{step.d}</span>
                  </span>
                </li>
              ))}
            </ol>

            <div className="mt-10 border-t border-line pt-6">
              <p className="label mb-3 text-ink-muted">Contacto directo</p>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href={`mailto:${site.email}`} className="transition-colors hover:text-brand-soft">{site.email}</a>
                </li>
                <li>
                  <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="tabular-nums transition-colors hover:text-brand-soft">{site.phone}</a>
                </li>
              </ul>
              <p className="mt-4 text-sm leading-snug text-ink-muted">Lunes a viernes, de 8 a 18 h.</p>
            </div>
          </aside>
        </div>
      </article>

      <section aria-labelledby="otros-servicios" className="border-t border-line px-6 py-20 md:px-12 md:py-24">
        <h2 id="otros-servicios" className="mb-8 label text-ink-muted">Otros servicios</h2>
        <ul className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {others.map((other) => (
            <li key={other.slug} className="bg-surface">
              <Link
                to={`/servicios/${other.slug}/`}
                className="group flex h-full items-baseline gap-4 p-6 transition-colors duration-300 hover:bg-surface-raised"
              >
                <span className="font-mono text-xs text-ink-muted">{other.n}</span>
                <span className="flex-1 text-lg font-medium leading-tight transition-colors duration-300 group-hover:text-brand-soft">
                  {other.title}
                </span>
                <span aria-hidden className="text-ink-muted transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
