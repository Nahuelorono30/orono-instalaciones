import { ClipboardCheck, MessageCircle } from 'lucide-react'
import { contact, waLink } from '@/lib/site'

const people = [
  {
    initials: 'MO',
    name: 'Miguel Ángel Oroño',
    role: 'Gasista Matriculado 1ª Cat. MetroGAS · Maestro Mayor de Obras CPIC',
  },
  {
    initials: 'LR',
    name: 'Liliana B. Rodríguez',
    role: 'Maestra Mayor de Obras CPIC · Planos y regularizaciones',
  },
  {
    initials: 'HO',
    name: 'Nuestro hijo',
    role: 'En obra y a cargo de la tecnología de diagnóstico',
  },
]

export function Equipo() {
  return (
    <section id="nosotros" aria-labelledby="nosotros-title" className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:py-28">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <p className="text-sm font-semibold tracking-wider text-ink-foreground/60">NOSOTROS</p>
            <h2 id="nosotros-title" className="text-balance text-3xl font-bold sm:text-5xl">
              Un equipo familiar que responde por cada trabajo
            </h2>
          </div>
          <div className="flex flex-col gap-4 text-pretty text-lg leading-relaxed text-ink-foreground/80">
            <p>
              Somos Miguel Ángel y Liliana, y trabajamos junto a nuestro hijo, que nos acompaña en obra y se ocupa de la
              tecnología de diagnóstico. Llevamos más de 30 años en el oficio y seguimos yendo a cada casa como si fuera
              la nuestra.
            </p>
            <p>
              Sin intermediarios ni vendedores: te atiende y ejecuta quien firma. Si algo no está bien, sabés a quién
              llamar.
            </p>
          </div>

          <ul className="flex flex-col divide-y divide-ink-foreground/10 border-y border-ink-foreground/10">
            {people.map((p) => (
              <li key={p.name} className="flex items-center gap-4 py-4">
                <span
                  className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary font-heading font-bold text-primary-foreground"
                  aria-hidden="true"
                >
                  {p.initials}
                </span>
                <div className="flex flex-col">
                  <span className="font-heading font-bold">{p.name}</span>
                  <span className="text-sm text-ink-foreground/70">{p.role}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-6">
          <figure className="overflow-hidden rounded-3xl border border-ink-foreground/10">
            <video
              className="aspect-video w-full bg-foreground object-cover"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster="/images/video-soldadura-poster.webp"
              aria-label="Video de soldadura en el taller del Equipo Oroño"
            >
              <source src="/videos/video-soldadura.mp4" type="video/mp4" />
            </video>
            <figcaption className="bg-ink-foreground/5 px-5 py-3 text-sm text-ink-foreground/70">
              Oficio real, en taller y en obra.
            </figcaption>
          </figure>

          <aside className="flex flex-col gap-4 rounded-3xl bg-card p-6 text-card-foreground sm:p-8">
            <span className="flex size-11 items-center justify-center rounded-xl bg-trust-soft text-trust">
              <ClipboardCheck className="size-5" aria-hidden="true" />
            </span>
            <h3 className="text-balance text-2xl font-bold">¿Ya vino otro técnico y el problema sigue?</h3>
            <p className="leading-relaxed text-muted-foreground">
              Brindamos segunda opinión técnica e informes documentados con validez profesional.
            </p>
            <a
              href={waLink(contact.presupuesto1.wa, 'Hola Equipo Oroño, necesito una segunda opinión técnica.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-lg bg-trust px-5 py-3 text-sm font-semibold text-trust-foreground transition-opacity hover:opacity-90"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              Pedir segunda opinión
            </a>
          </aside>
        </div>
      </div>
    </section>
  )
}
