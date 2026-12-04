import { MessageCircle } from 'lucide-react'
import { contact, waLink } from '@/lib/site'

export function WhatsappFloat() {
  return (
    <a
      href={waLink(contact.presupuesto1.wa, 'Hola Equipo Oroño, quería hacer una consulta.')}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed right-4 bottom-4 z-50 inline-flex items-center gap-2 rounded-full bg-trust p-4 text-trust-foreground shadow-xl shadow-trust/30 transition-transform hover:scale-105 sm:right-6 sm:bottom-6 sm:pr-5"
    >
      <MessageCircle className="size-6" aria-hidden="true" />
      <span className="hidden text-sm font-semibold sm:inline">WhatsApp</span>
      <span className="sr-only sm:hidden">Escribir por WhatsApp</span>
    </a>
  )
}
