import { faq } from '../content/faq'

// FAQ abierta con <details>: accesible, indexable y sin JS extra.
export default function Faq() {
  return (
    <section id="preguntas" data-chapter="Preguntas" aria-labelledby="faq-t" className="scroll-mt-24 px-6 py-28 md:px-12 md:py-40">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <header className="lg:col-span-4">
          <p className="label mb-4 text-brand-soft">Preguntas frecuentes</p>
          <h2
            id="faq-t"
            data-anim="lines"
            className="text-[clamp(2rem,4.5vw,4rem)] font-medium leading-[0.95] tracking-[-0.01em]"
          >
            Lo que suelen preguntarnos.
          </h2>
          <p data-anim="fade" className="mt-6 max-w-sm text-lg leading-snug text-ink-muted">
            Si queda algo por resolver, escribinos y lo vemos con el equipo de operación.
          </p>
          <a data-anim="fade" href="#cotizar" className="btn-primary mt-8">
            Pedir cotización
          </a>
        </header>

        <div data-anim="stagger" className="lg:col-span-8">
          {faq.map((item) => (
            <details key={item.q} className="group border-t border-line last:border-b">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-lg font-medium leading-snug transition-colors duration-300 hover:text-brand-soft [&::-webkit-details-marker]:hidden">
                {item.q}
                <span
                  aria-hidden
                  className="mt-1 shrink-0 font-mono text-xl leading-none text-ink-muted transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="max-w-2xl pb-6 leading-relaxed text-ink-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
