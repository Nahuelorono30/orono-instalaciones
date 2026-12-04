import { ChevronDown, MapPin } from 'lucide-react'
import { faqs, zonas } from '@/lib/site'

export function CoberturaFaq() {
  return (
    <section aria-label="Zonas de trabajo y preguntas frecuentes">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:py-28">
        <div id="zonas" className="flex flex-col gap-6 lg:col-span-5">
          <p className="text-sm font-semibold tracking-wider text-primary">ZONAS DE TRABAJO</p>
          <h2 className="text-balance text-3xl font-bold text-foreground sm:text-4xl">
            CABA y Gran Buenos Aires
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            Vamos a domicilio con todo el instrumental. Si tu localidad no figura, escribinos igual: seguramente
            llegamos.
          </p>

          <div className="flex flex-col gap-4 rounded-3xl border border-border bg-card p-6">
            <div className="flex items-center gap-3">
              <MapPin className="size-5 text-primary" aria-hidden="true" />
              <h3 className="font-heading text-lg font-bold text-foreground">{zonas.caba}</h3>
            </div>
            <div className="flex flex-col gap-3 border-t border-border pt-4">
              <div className="flex items-center gap-3">
                <MapPin className="size-5 text-trust" aria-hidden="true" />
                <h3 className="font-heading text-lg font-bold text-foreground">Gran Buenos Aires · Zona Sur</h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {zonas.gba.map((z) => (
                  <li
                    key={z}
                    className="rounded-full border border-border bg-background px-3 py-1.5 text-sm font-medium text-foreground"
                  >
                    {z}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div id="faq" className="flex flex-col gap-6 lg:col-span-7">
          <p className="text-sm font-semibold tracking-wider text-primary">PREGUNTAS FRECUENTES</p>
          <h2 className="text-balance text-3xl font-bold text-foreground sm:text-4xl">Lo que más nos consultan</h2>

          <div className="flex flex-col gap-3">
            {faqs.map((f, i) => (
              <details
                key={f.q}
                name="faq"
                open={i === 0}
                className="group rounded-2xl border border-border bg-card open:border-primary/30 open:shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-5 font-heading text-base font-bold text-foreground marker:hidden sm:text-lg [&::-webkit-details-marker]:hidden">
                  <h3>{f.q}</h3>
                  <ChevronDown
                    className="mt-1 size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180 group-open:text-primary"
                    aria-hidden="true"
                  />
                </summary>
                <p className="px-5 pb-5 leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
