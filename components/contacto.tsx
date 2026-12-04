import { AlertTriangle, Mail, MessageCircle, Phone } from 'lucide-react'
import { contact, waLink } from '@/lib/site'
import { ContactForm } from '@/components/contact-form'

const channels = [
  { label: 'WhatsApp Presupuestos 1', value: contact.presupuesto1.label, href: waLink(contact.presupuesto1.wa), icon: MessageCircle },
  { label: 'WhatsApp Presupuestos 2', value: contact.presupuesto2.label, href: waLink(contact.presupuesto2.wa), icon: MessageCircle },
  { label: 'Correo electrónico', value: contact.email, href: `mailto:${contact.email}`, icon: Mail },
]

export function Contacto() {
  return (
    <section id="contacto" aria-labelledby="contacto-title" className="border-t border-border bg-card">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 py-20 sm:px-6 lg:py-28">
        <header className="flex max-w-3xl flex-col gap-4">
          <p className="text-sm font-semibold tracking-wider text-primary">CONTACTO DIRECTO</p>
          <h2 id="contacto-title" className="text-balance text-3xl font-bold text-foreground sm:text-5xl">
            Contanos qué pasa y te respondemos nosotros
          </h2>
        </header>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-8 rounded-3xl border border-border bg-background p-6 sm:p-8 lg:col-span-8">
            <div className="flex flex-col gap-1">
              <h3 className="text-2xl font-bold text-foreground">Presupuestos y consultas programadas</h3>
              <p className="text-muted-foreground">Escribinos directo o completá el formulario.</p>
            </div>

            <ul className="grid gap-3 sm:grid-cols-3">
              {channels.map(({ label, value, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="flex h-full flex-col gap-2 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-trust/50"
                  >
                    <Icon className="size-5 text-trust" aria-hidden="true" />
                    <span className="text-xs font-medium text-muted-foreground">{label}</span>
                    <span className="break-all font-heading font-bold text-foreground">{value}</span>
                  </a>
                </li>
              ))}
            </ul>

            <ContactForm />
          </div>

          <aside
            aria-labelledby="emergencia-title"
            className="flex flex-col gap-6 rounded-3xl border border-emergency/30 bg-emergency-soft p-6 sm:p-8 lg:col-span-4"
          >
            <span className="flex size-12 items-center justify-center rounded-xl bg-emergency text-emergency-foreground">
              <AlertTriangle className="size-6" aria-hidden="true" />
            </span>
            <div className="flex flex-col gap-2">
              <h3 id="emergencia-title" className="text-2xl font-bold text-foreground">
                Línea de Emergencias
              </h3>
              <p className="leading-relaxed text-muted-foreground">
                Exclusiva para pérdidas de gas o roturas urgentes.
              </p>
            </div>
            <a
              href={`tel:${contact.emergencia.tel}`}
              className="font-heading text-3xl font-bold text-emergency underline-offset-4 hover:underline"
            >
              {contact.emergencia.label}
            </a>
            <div className="flex flex-col gap-2">
              <a
                href={`tel:${contact.emergencia.tel}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emergency px-5 py-3.5 font-semibold text-emergency-foreground transition-opacity hover:opacity-90"
              >
                <Phone className="size-4" aria-hidden="true" />
                Llamar ahora
              </a>
              <a
                href={waLink(contact.emergencia.wa, 'URGENCIA: necesito asistencia inmediata.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-emergency/40 bg-card px-5 py-3.5 font-semibold text-emergency transition-colors hover:bg-emergency-soft"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                WhatsApp de urgencia
              </a>
            </div>
            <div className="mt-auto rounded-2xl bg-card p-4 text-sm leading-relaxed text-muted-foreground">
              <strong className="text-foreground">Si sentís olor a gas:</strong> cerrá la llave general, abrí ventanas
              y no accionés interruptores ni enciendas fuego.
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
