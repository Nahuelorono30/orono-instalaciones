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

          <div className="flex flex-col gap-5 rounded-3xl border border-border bg-card p-6">
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center gap-2.5">
                <MapPin className="size-5 text-primary" aria-hidden="true" />
                <h3 className="font-heading text-lg font-bold text-foreground">CABA (Todos los barrios)</h3>
              </div>
              <ul className="flex flex-wrap gap-1.5">
                {zonas.caba.map((z) => (
                  <li
                    key={z}
                    className="rounded-full border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground"
                  >
                    {z}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-2.5 border-t border-border pt-4">
              <div className="flex items-center gap-2.5">
                <MapPin className="size-5 text-trust" aria-hidden="true" />
                <h3 className="font-heading text-lg font-bold text-foreground">GBA · Zona Sur</h3>
              </div>
              <ul className="flex flex-wrap gap-1.5">
                {zonas.zonaSur.map((z) => (
                  <li
                    key={z}
                    className="rounded-full border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground"
                  >
                    {z}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-2.5 border-t border-border pt-4">
              <div className="flex items-center gap-2.5">
                <MapPin className="size-5 text-primary" aria-hidden="true" />
                <h3 className="font-heading text-lg font-bold text-foreground">GBA · Zona Norte</h3>
              </div>
              <ul className="flex flex-wrap gap-1.5">
                {zonas.zonaNorte.map((z) => (
                  <li
                    key={z}
                    className="rounded-full border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground"
                  >
                    {z}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div id="preguntas" className="flex flex-col gap-6 lg:col-span-7">
          <p className="text-sm font-semibold tracking-wider text-primary">PREGUNTAS FRECUENTES</p>
          <h2 className="text-balance text-3xl font-bold text-foreground sm:text-4xl">
            Dudas habituales antes de llamarnos
          </h2>

          <div className="flex flex-col divide-y divide-border rounded-3xl border border-border bg-card px-6">
            {faqs.map((item) => (
              <details key={item.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-bold text-foreground sm:text-lg [&::-webkit-details-marker]:hidden">
                  <span>{item.q}</span>
                  <ChevronDown
                    className="size-5 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 leading-relaxed text-muted-foreground">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}