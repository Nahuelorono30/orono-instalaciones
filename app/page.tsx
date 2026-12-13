import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { Diagnostico } from '@/components/diagnostico'
import { Especialidades } from '@/components/especialidades'
import { Equipo } from '@/components/equipo'
import { CoberturaFaq } from '@/components/cobertura-faq'
import { Contacto } from '@/components/contacto'
import { SiteFooter } from '@/components/site-footer'
import { WhatsappFloat } from '@/components/whatsapp-float'
import { contact, faqs, zonas } from '@/lib/site'

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['HomeAndConstructionBusiness', 'Plumber'],
      url: 'https://plomerogasistaba.com.ar',
      name: 'Equipo Oroño — Obras, Gas Matriculado e Instalaciones Sanitarias',
      description:
        'Gasista matriculado MetroGAS 1ª categoría y Maestros Mayores de Obras CPIC. Detección de fugas sin romper y videoinspección de cañerías.',
      telephone: '+5491133964609',
      email: contact.email,
      image: 'https://plomerogasistaba.com.ar/images/hero-diagnostico.webp',
      areaServed: ['Ciudad Autónoma de Buenos Aires', ...zonas.caba, ...zonas.zonaSur, ...zonas.zonaNorte],
      address: { '@type': 'PostalAddress', addressRegion: 'Buenos Aires', addressCountry: 'AR' },
      founder: [
        { '@type': 'Person', name: 'Miguel Ángel Oroño', jobTitle: 'Gasista Matriculado 1ª Categoría · Maestro Mayor de Obras' },
        { '@type': 'Person', name: 'Liliana B. Rodríguez', jobTitle: 'Maestra Mayor de Obras' },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <SiteHeader />
      <main>
        <Hero />
        <Diagnostico />
        <Especialidades />
        <Equipo />
        <CoberturaFaq />
        <Contacto />
      </main>
      <SiteFooter />
      <WhatsappFloat />
    </>
  )
}
