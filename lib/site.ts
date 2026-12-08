export const contact = {
  presupuesto1: { label: '11 3396-4609', wa: '5491133964609', tel: '+5491133964609' },
  presupuesto2: { label: '11 2628-3934', wa: '5491126283934', tel: '+5491126283934' },
  emergencia: { label: '11 3393-8444', wa: '5491133938444', tel: '+5491133938444' },
  email: 'oronomiguelangel6@gmail.com',
} as const

export function waLink(number: string, text?: string) {
  const base = `https://wa.me/${number}`
  return text ? `${base}?text=${encodeURIComponent(text)}` : base
}

export const navLinks = [
  { href: '#diagnostico', label: 'Diagnóstico' },
  { href: '#especialidades', label: 'Especialidades' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#zonas', label: 'Zonas' },
  { href: '#faq', label: 'Preguntas Frecuentes' },
] as const

export const zonas = {
  caba: [
    'Palermo',
    'Belgrano',
    'Recoleta',
    'Caballito',
    'Almagro',
    'Villa Urquiza',
    'Villa Devoto',
    'Flores',
    'Nuñez',
    'Colegiales',
    'Villa Crespo',
    'San Telmo',
    'Puerto Madero',
    'Boedo',
    'Barrio Norte y toda CABA',
  ],
  zonaSur: [
    'Berazategui',
    'Quilmes',
    'Florencio Varela',
    'Avellaneda',
    'Lanús',
    'Lomas de Zamora',
    'Almirante Brown',
    'Esteban Echeverría',
    'La Plata y alrededores',
  ],
  zonaNorte: [
    'Vicente López',
    'Olivos',
    'Florida',
    'Munro',
    'San Isidro',
    'Martínez',
    'Acassuso',
    'Boulogne',
    'San Fernando',
    'Tigre',
    'Nordelta',
    'General Pacheco',
    'Don Torcuato',
    'San Martín',
    'Villa Ballester',
    'Pilar',
    'Escobar',
    'Malvinas Argentinas',
    'José C. Paz',
    'San Miguel',
  ],
}

export const faqs = [
  {
    q: '¿Quién puede rehabilitar un medidor de gas cortado por MetroGAS?',
    a: 'Solo un gasista matriculado ante la distribuidora puede tramitar la rehabilitación. Miguel Ángel Oroño es Gasista Matriculado de 1ª Categoría en MetroGAS: revisamos la instalación, corregimos lo que la distribuidora observó, hacemos la prueba de hermeticidad reglamentaria y presentamos la documentación para que te reconecten el servicio.',
  },
  {
    q: '¿Cómo detectan una pérdida de gas o agua sin romper toda la casa?',
    a: 'Para gas usamos un detector electrónico ZL-73B de cuello flexible que recorre cañerías, llaves y artefactos, y confirmamos con prueba de hermeticidad por columna de agua. Para desagües y cloacas usamos una cámara endoscópica con monitor que entra por la cañería y nos muestra el punto exacto. Así abrimos solo donde hace falta.',
  },
  {
    q: '¿Realizan planos municipales y regularizaciones de obra en CABA y Provincia?',
    a: 'Sí. Liliana B. Rodríguez y Miguel Ángel Oroño son Maestros Mayores de Obras matriculados en el CPIC. Confeccionamos planos municipales, planos ante DGROC y AySA, y regularizaciones de construcciones existentes tanto en CABA como en la Provincia de Buenos Aires.',
  },
  {
    q: '¿Emiten informes técnicos por filtraciones entre departamentos o para compra de propiedades?',
    a: 'Sí. Hacemos informes técnicos documentados con fotos, videoinspección y firma profesional matriculada. Sirven para resolver filtraciones entre vecinos o con el consorcio, y como informe de precompra para saber el estado real de una propiedad antes de firmar.',
  },
  {
    q: '¿Trabajan tanto en casas particulares como en consorcios y salas de máquinas?',
    a: 'Trabajamos en casas, departamentos, PH, comercios y consorcios. En edificios nos ocupamos de salas de máquinas, bombas, tanques, montantes, cloacas y pluviales, y de las instalaciones de gas de las unidades y espacios comunes.',
  },
  {
    q: '¿Atienden urgencias de gas o agua fuera de horario?',
    a: 'Sí, tenemos una línea exclusiva de emergencias al 11 3393-8444 para pérdidas de gas o roturas que no pueden esperar. Si sentís olor a gas: cerrá la llave general, ventilá, no accionés interruptores ni enciendas fuego, y llamanos.',
  },
] as const
