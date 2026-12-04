import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  display: 'swap',
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Equipo Oroño — Gasista Matriculado, Sanitarias y Obras en CABA y GBA',
  description:
    'Gasista matriculado MetroGAS 1ª categoría y Maestros Mayores de Obras CPIC. Detección de fugas sin romper, videoinspección de cañerías, planos e informes técnicos en CABA y Gran Buenos Aires. Presupuesto cerrado.',
  keywords: [
    'gasista matriculado',
    'rehabilitación medidor MetroGAS',
    'detección de fugas sin romper',
    'videoinspección cañerías',
    'maestro mayor de obras CPIC',
    'planos municipales CABA',
    'plomero CABA',
    'destapaciones',
    'Quilmes',
    'Berazategui',
  ],
  generator: 'v0.app',
  openGraph: {
    title: 'Equipo Oroño — Obras, Gas Matriculado e Instalaciones Sanitarias',
    description:
      'Encontramos el problema antes de picar. Gas matriculado, sanitarias y obras en CABA y GBA.',
    locale: 'es_AR',
    type: 'website',
    images: ['/images/hero-diagnostico.webp'],
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#FAFAF7',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es-AR" className={`${bricolage.variable} ${jakarta.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
