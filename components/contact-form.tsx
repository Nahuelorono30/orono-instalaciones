'use client'

import { type FormEvent, useState } from 'react'
import { Send } from 'lucide-react'
import { contact, waLink } from '@/lib/site'

const tipos = [
  'Gas (instalación, rehabilitación, pérdida)',
  'Sanitarias / destapación',
  'Videoinspección de cañerías',
  'Planos, regularización o informe técnico',
  'Obra o refacción',
  'Mantenimiento de predio / parque',
  'Segunda opinión técnica',
  'Otro',
]

const fieldClass =
  'w-full rounded-xl border border-input bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'

export function ContactForm() {
  const [error, setError] = useState<string | null>(null)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const nombre = String(data.get('nombre') ?? '').trim()
    const localidad = String(data.get('localidad') ?? '').trim()
    const tipo = String(data.get('tipo') ?? '').trim()
    const mensaje = String(data.get('mensaje') ?? '').trim()

    if (!nombre || !localidad || !tipo) {
      setError('Completá nombre, localidad y tipo de consulta.')
      return
    }
    setError(null)

    const text = [
      'Hola Equipo Oroño, les escribo desde la web.',
      `Nombre: ${nombre}`,
      `Localidad: ${localidad}`,
      `Consulta: ${tipo}`,
      mensaje ? `Mensaje: ${mensaje}` : null,
    ]
      .filter(Boolean)
      .join('\n')

    window.open(waLink(contact.presupuesto1.wa, text), '_blank', 'noopener,noreferrer')
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="nombre" className="text-sm font-semibold text-foreground">
            Nombre
          </label>
          <input id="nombre" name="nombre" required autoComplete="name" maxLength={80} className={fieldClass} placeholder="Tu nombre" />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="localidad" className="text-sm font-semibold text-foreground">
            Localidad
          </label>
          <input
            id="localidad"
            name="localidad"
            required
            autoComplete="address-level2"
            maxLength={80}
            className={fieldClass}
            placeholder="Ej: Quilmes, Palermo"
          />
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="tipo" className="text-sm font-semibold text-foreground">
          Tipo de consulta
        </label>
        <select id="tipo" name="tipo" required defaultValue="" className={fieldClass}>
          <option value="" disabled>
            Elegí una opción
          </option>
          {tipos.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="mensaje" className="text-sm font-semibold text-foreground">
          Mensaje <span className="font-normal text-muted-foreground">(opcional)</span>
        </label>
        <textarea
          id="mensaje"
          name="mensaje"
          rows={4}
          maxLength={800}
          className={`${fieldClass} resize-y`}
          placeholder="Contanos qué pasa: dónde, desde cuándo, si ya vino alguien…"
        />
      </div>

      <p role="alert" aria-live="polite" className="min-h-5 text-sm font-medium text-emergency">
        {error}
      </p>

      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-trust px-6 py-4 text-base font-semibold text-trust-foreground shadow-lg shadow-trust/20 transition-opacity hover:opacity-90"
      >
        <Send className="size-4" aria-hidden="true" />
        Enviar por WhatsApp
      </button>
      <p className="text-center text-xs text-muted-foreground">Se abre WhatsApp con tu mensaje listo para mandar.</p>
    </form>
  )
}
