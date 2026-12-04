import Image from 'next/image'
import { ArrowDown, BadgeCheck, FileCheck2, Flame, MessageCircle, ScanSearch, ShieldCheck } from 'lucide-react'
import { contact, waLink } from '@/lib/site'

const badges = [
  { icon: Flame, label: 'Matrícula MetroGAS 1ª Cat.' },
  { icon: ShieldCheck, label: 'Matrícula CPIC CABA y GBA' },
  { icon: FileCheck2, label: 'Presupuesto cerrado antes de empezar' },
]

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pt-12 pb-16 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:pt-20 lg:pb-24">
        <div className="flex flex-col gap-7 lg:col-span-7">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-primary-soft px-3 py-1.5 text-xs font-semibold tracking-wider text-primary">
            <BadgeCheck className="size-4" aria-hidden="true" />
            MATRICULADOS CPIC · METROGAS 1ª CATEGORÍA
          </p>

          <h1 className="text-balance text-4xl font-bold leading-[1.05] text-foreground sm:text-5xl lg:text-6xl">
            Gas matriculado, instalaciones sanitarias y obras.{' '}
            <span className="text-primary">Encontramos el problema antes de picar.</span>
          </h1>

          <p className="max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Somos Miguel Ángel Oroño y Liliana B. Rodríguez, Maestros Mayores de Obras y Gasista Matriculado.
            Trabajamos en familia combinando más de 30 años de oficio con cámaras de videoinspección y detección
            digital para cuidar tu propiedad.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={waLink(contact.presupuesto1.wa, 'Hola Equipo Oroño, quería hacer una consulta.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-trust px-6 py-4 text-base font-semibold text-trust-foreground shadow-lg shadow-trust/20 transition-transform hover:-translate-y-0.5"
            >
              <MessageCircle className="size-5" aria-hidden="true" />
              Escribir por WhatsApp ({contact.presupuesto1.label})
            </a>
            <a
              href="#especialidades"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-6 py-4 text-base font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary"
            >
              Ver especialidades
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
          </div>

          <ul className="flex flex-wrap gap-x-6 gap-y-3 border-t border-border pt-6">
            {badges.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2 text-sm font-medium text-foreground">
                <Icon className="size-4 text-trust" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border bg-card shadow-xl shadow-foreground/5">
            <Image
              src="/images/hero-diagnostico.webp"
              alt="Miguel Ángel Oroño revisando una llave de gas con un detector electrónico de fugas"
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="absolute -bottom-6 left-4 right-4 rounded-2xl border border-border bg-card p-4 shadow-xl shadow-foreground/10 sm:right-auto sm:-left-6 sm:w-80 lg:-left-10">
            <div className="flex items-start gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                <ScanSearch className="size-5" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-1">
                <p className="font-heading text-sm font-bold text-foreground">Respaldo técnico matriculado</p>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Detector ZL-73B, cámara de videoinspección e informe firmado por quien hace el trabajo.
                </p>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2 rounded-lg bg-trust-soft px-3 py-2 text-xs font-semibold text-trust">
              <BadgeCheck className="size-4" aria-hidden="true" />
              Abrimos solo donde está el problema
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
