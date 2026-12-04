import { contact, zonas } from '@/lib/site'

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div className="flex flex-col gap-3">
          <p className="font-heading text-xl font-bold">Equipo Oroño</p>
          <p className="text-sm leading-relaxed text-ink-foreground/70">
            Obras, Gas Matriculado e Instalaciones Sanitarias. Un equipo familiar de oficio.
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <p className="text-xs font-semibold tracking-wider text-ink-foreground/50">MATRÍCULAS</p>
          <ul className="flex flex-col gap-1.5 text-sm text-ink-foreground/80">
            <li>Gasista Matriculado MetroGAS 1ª Cat.</li>
            <li>Maestros Mayores de Obras CPIC</li>
          </ul>
        </div>
        <div className="flex flex-col gap-3">
          <p className="text-xs font-semibold tracking-wider text-ink-foreground/50">ZONAS</p>
          <p className="text-sm leading-relaxed text-ink-foreground/80">
            {zonas.caba}. GBA Zona Sur: {zonas.gba.join(', ')}.
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <p className="text-xs font-semibold tracking-wider text-ink-foreground/50">CONTACTO</p>
          <ul className="flex flex-col gap-1.5 text-sm text-ink-foreground/80">
            <li>
              <a href={`tel:${contact.presupuesto1.tel}`} className="hover:text-ink-foreground">
                Presupuestos: {contact.presupuesto1.label}
              </a>
            </li>
            <li>
              <a href={`tel:${contact.presupuesto2.tel}`} className="hover:text-ink-foreground">
                Presupuestos: {contact.presupuesto2.label}
              </a>
            </li>
            <li>
              <a href={`tel:${contact.emergencia.tel}`} className="font-semibold text-ink-foreground hover:underline">
                Urgencias 24 hs: {contact.emergencia.label}
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} className="break-all hover:text-ink-foreground">
                {contact.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-foreground/10">
        <p className="mx-auto max-w-7xl px-4 py-5 text-xs text-ink-foreground/50 sm:px-6">
          © {new Date().getFullYear()} Equipo Oroño · CABA y Gran Buenos Aires, Argentina
        </p>
      </div>
    </footer>
  )
}
