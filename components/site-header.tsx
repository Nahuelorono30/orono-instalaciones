'use client'

import { useState } from 'react'
import { Menu, MessageCircle, Phone, X } from 'lucide-react'
import { contact, navLinks, waLink } from '@/lib/site'

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <div className="bg-ink text-ink-foreground">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-1 px-4 py-2 text-xs sm:flex-row sm:px-6 sm:text-sm">
          <p className="text-center text-ink-foreground/80">
            Atención en CABA y GBA · Diagnóstico sin romper · Presupuestos claros
          </p>
          <a
            href={`tel:${contact.emergencia.tel}`}
            className="flex items-center gap-1.5 font-semibold text-ink-foreground underline-offset-4 hover:underline"
          >
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emergency opacity-75 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-emergency" />
            </span>
            Urgencias 24 hs: {contact.emergencia.label}
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-3 sm:px-6">
          <a href="#inicio" className="flex items-center gap-3" aria-label="Equipo Oroño, ir al inicio">
            <span
              className="flex size-10 items-center justify-center rounded-lg bg-primary font-heading text-lg font-bold text-primary-foreground"
              aria-hidden="true"
            >
              EO
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-heading text-lg font-bold text-foreground">Equipo Oroño</span>
              <span className="text-xs font-medium text-muted-foreground">Obras · Gas · Sanitarias</span>
            </span>
          </a>

          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={waLink(contact.presupuesto1.wa, 'Hola Equipo Oroño, quería pedir un presupuesto.')}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-lg bg-trust px-4 py-2.5 text-sm font-semibold text-trust-foreground shadow-sm transition-opacity hover:opacity-90 sm:inline-flex"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              Pedir Presupuesto
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              className="inline-flex size-10 items-center justify-center rounded-lg border border-border bg-card text-foreground lg:hidden"
            >
              {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
              <span className="sr-only">{open ? 'Cerrar menú' : 'Abrir menú'}</span>
            </button>
          </div>
        </div>

        {open && (
          <nav id="mobile-nav" aria-label="Móvil" className="border-t border-border bg-background lg:hidden">
            <ul className="mx-auto flex max-w-7xl flex-col px-4 py-2 sm:px-6">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block border-b border-border py-3 text-base font-medium text-foreground last:border-0"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="flex flex-col gap-2 py-3">
                <a
                  href={waLink(contact.presupuesto1.wa, 'Hola Equipo Oroño, quería pedir un presupuesto.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-lg bg-trust px-4 py-3 text-sm font-semibold text-trust-foreground"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  Pedir Presupuesto
                </a>
                <a
                  href={`tel:${contact.emergencia.tel}`}
                  className="flex items-center justify-center gap-2 rounded-lg border border-emergency/40 bg-emergency-soft px-4 py-3 text-sm font-semibold text-emergency"
                >
                  <Phone className="size-4" aria-hidden="true" />
                  Urgencias: {contact.emergencia.label}
                </a>
              </li>
            </ul>
          </nav>
        )}
      </header>
    </>
  )
}
