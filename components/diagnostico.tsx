import Image from 'next/image'
import { Check, Gauge, Video, X } from 'lucide-react'

const tools = [
  {
    icon: Gauge,
    image: '/images/equipo-detector-gas.webp',
    alt: 'Detector electrónico de fugas de gas con cuello flexible junto a una cañería de gas',
    title: 'Detección Digital de Fugas de Gas',
    description:
      'Rastreo con detector electrónico ZL-73B de cuello flexible en cañerías, llaves y artefactos.',
    symptoms: [
      'Olor a gas leve o intermitente',
      'Pruebas de hermeticidad con columna de agua',
      'Rehabilitación de medidores cortados por MetroGAS',
    ],
  },
  {
    icon: Video,
    image: '/images/equipo-camara-inspeccion.webp',
    alt: 'Cámara endoscópica con monitor LCD mostrando el interior de un desagüe',
    title: 'Videoinspección de Cañerías y Desagües',
    description:
      'Cámara endoscópica con monitor LCD para revisar el interior de cloacas, pluviales y desagües sin obra civil.',
    symptoms: [
      'Obstrucciones que vuelven a aparecer',
      'Roturas o raíces dentro de la cañería',
      'Filtraciones entre departamentos',
    ],
  },
]

const comparison = [
  { label: 'Cómo se ubica el problema', bad: 'Picar a ojo, probando', good: 'Detección con instrumental' },
  { label: 'Rotura en la propiedad', bad: 'Paredes y pisos abiertos de más', good: 'Abertura puntual y mínima' },
  { label: 'Presupuesto', bad: 'Abierto, “se ve sobre la marcha”', good: 'Cerrado antes de empezar' },
  { label: 'Respaldo', bad: 'Sin nada por escrito', good: 'Informe técnico matriculado' },
]

export function Diagnostico() {
  return (
    <section id="diagnostico" aria-labelledby="diagnostico-title" className="border-y border-border bg-card">
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-4 py-20 sm:px-6 lg:py-28">
        <header className="flex max-w-3xl flex-col gap-4">
          <p className="text-sm font-semibold tracking-wider text-primary">TECNOLOGÍA DE DIAGNÓSTICO SIN ROMPER</p>
          <h2 id="diagnostico-title" className="text-balance text-3xl font-bold text-foreground sm:text-5xl">
            Detectar con precisión o romper a ciegas
          </h2>
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
            Antes de tocar una pared o levantar un piso, ubicamos el punto exacto de la pérdida.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          {tools.map(({ icon: Icon, image, alt, title, description, symptoms }) => (
            <article
              key={title}
              className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-background"
            >
              <div className="relative aspect-[3/2] overflow-hidden">
                <Image
                  src={image}
                  alt={alt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col gap-5 p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-xl font-bold text-foreground sm:text-2xl">{title}</h3>
                </div>
                <p className="leading-relaxed text-muted-foreground">{description}</p>
                <ul className="flex flex-col gap-2.5">
                  {symptoms.map((s) => (
                    <li key={s} className="flex items-start gap-2.5 text-sm font-medium text-foreground">
                      <Check className="mt-0.5 size-4 shrink-0 text-trust" aria-hidden="true" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="overflow-hidden rounded-3xl border border-border">
          <table className="w-full text-left text-sm sm:text-base">
            <caption className="sr-only">Comparación entre el método tradicional y el método del Equipo Oroño</caption>
            <thead>
              <tr className="border-b border-border">
                <th scope="col" className="hidden bg-background p-5 font-semibold text-muted-foreground sm:table-cell">
                  <span className="sr-only">Aspecto</span>
                </th>
                <th scope="col" className="bg-background p-4 font-heading font-bold text-muted-foreground sm:p-5">
                  Método tradicional
                </th>
                <th scope="col" className="bg-primary p-4 font-heading font-bold text-primary-foreground sm:p-5">
                  Equipo Oroño
                </th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.label} className="border-b border-border last:border-0">
                  <th
                    scope="row"
                    className="hidden bg-background p-5 font-medium text-foreground sm:table-cell"
                  >
                    {row.label}
                  </th>
                  <td className="bg-background p-4 align-top text-muted-foreground sm:p-5">
                    <span className="block pb-1 text-xs font-semibold text-foreground sm:hidden">{row.label}</span>
                    <span className="flex items-start gap-2">
                      <X className="mt-1 size-4 shrink-0 text-emergency" aria-hidden="true" />
                      {row.bad}
                    </span>
                  </td>
                  <td className="bg-primary-soft p-4 align-top font-medium text-foreground sm:p-5">
                    <span className="block pb-1 text-xs font-semibold text-primary sm:hidden">{row.label}</span>
                    <span className="flex items-start gap-2">
                      <Check className="mt-1 size-4 shrink-0 text-trust" aria-hidden="true" />
                      {row.good}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
