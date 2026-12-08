import Image from 'next/image'
import { ArrowUpRight, Droplets, Flame, Hammer, Ruler } from 'lucide-react'
import { contact, waLink } from '@/lib/site'

const services = [
    {
    icon: Flame,
    image: '/images/servicio-gas-termotanque.webp',
    alt: 'Termotanque a gas recién instalado con cañería y llave de paso',
    title: 'Gasista Matriculado (1ª Categoría)',
    description:
      'Confección y presentación de planos reglamentarios de gas, instalaciones nuevas y reformas, cortes de suministro, rehabilitación de medidores MetroGAS, estufas, cocinas, termotanques y pruebas de hermeticidad.',
  },
  {
    icon: Droplets,
    image: '/images/servicio-sala-maquinas.webp',
    alt: 'Sala de máquinas con bombas de agua y cañerías de termofusión',
    title: 'Instalaciones Sanitarias y Destapaciones',
    description:
      'Agua fría y caliente (termofusión, hidrobronz, cañerías antiguas en latón/plomo), salas de máquinas, bombas, cloacas, pluviales y destapaciones mecánicas.',
  },
  {
    icon: Ruler,
    image: '/images/servicio-planos-obra.webp',
    alt: 'Planos de obra sobre una mesa con regla y lápiz en una obra en construcción',
    title: 'Obras, Planos e Informes Técnicos (MMO CPIC)',
    description:
      'Dirección y construcción de viviendas, refacciones integrales, planos municipales DGROC / AySA, regularizaciones e informes técnicos de precompra o filtraciones.',
  },
  {
    icon: Hammer,
    image: '/images/servicio-bano-terminado.webp',
    alt: 'Baño refaccionado con azulejos blancos, vanitory y mampara',
    title: 'Puesta a Punto y Mantenimiento de Predios',
    description:
      'Refacción de baños y cocinas, impermeabilización de techos, arreglo de frentes y mantenimiento integral de parques y terrenos (contamos con equipo propio de desmalezado, poda y motosierra).',
  },
]

export function Especialidades() {
  return (
    <section id="especialidades" aria-labelledby="especialidades-title">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 py-20 sm:px-6 lg:py-28">
        <header className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex max-w-2xl flex-col gap-4">
            <p className="text-sm font-semibold tracking-wider text-primary">ESPECIALIDADES Y SERVICIOS</p>
            <h2 id="especialidades-title" className="text-balance text-3xl font-bold text-foreground sm:text-5xl">
              Un solo equipo para gas, agua, obra y mantenimiento
            </h2>
          </div>
          <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">
            Sin subcontratar ni pasar tu casa de mano en mano: el mismo equipo diagnostica, presupuesta, ejecuta y
            firma.
          </p>
        </header>

        <div className="grid gap-6 sm:grid-cols-2">
          {services.map(({ icon: Icon, image, alt, title, description }) => (
            <article
              key={title}
              className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card transition-shadow hover:shadow-xl hover:shadow-foreground/5"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={image}
                  alt={alt}
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute top-4 left-4 flex size-11 items-center justify-center rounded-xl bg-card text-primary shadow-md">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-4 p-6 sm:p-7">
                <h3 className="text-xl font-bold text-foreground">{title}</h3>
                <p className="flex-1 leading-relaxed text-muted-foreground">{description}</p>
                <a
                  href={waLink(contact.presupuesto1.wa, `Hola Equipo Oroño, quería consultar por: ${title}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline"
                >
                  Consultar este servicio
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                  <span className="sr-only">(abre WhatsApp)</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
