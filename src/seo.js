// Datos para buscadores (Google). Salen de empresa.js para no repetir información.
// Solo se usa lo que ya está publicado en el sitio. Los años en el rubro no van
// acá porque todavía no están confirmados.
import { empresa, servicios } from './data/empresa';

export const SITIO = 'https://transportezafe.com.ar';

export function datosEstructurados() {
  const telefono = `+${empresa.whatsapp}`;
  const negocio = {
    '@type': 'LocalBusiness',
    '@id': `${SITIO}/#empresa`,
    name: empresa.nombre,
    description:
      'Empresa familiar de transporte de cargas con base en Tucumán. Limón en bins, caña de azúcar, azúcar en bolsas, cargas paletizadas, granel y áridos en el NOA y larga distancia a todo el país.',
    url: `${SITIO}/`,
    logo: `${SITIO}/img/logo.jpg`,
    image: [`${SITIO}/img/semilargo.jpg`, `${SITIO}/img/portada.jpg`, `${SITIO}/img/batea.jpg`],
    telephone: telefono,
    email: empresa.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Ingeniero La Florida',
      addressRegion: 'Tucumán',
      addressCountry: 'AR',
    },
    areaServed: [
      { '@type': 'State', name: 'Tucumán' },
      { '@type': 'Place', name: 'Noroeste Argentino (NOA)' },
      { '@type': 'Country', name: 'Argentina' },
    ],
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      telephone: telefono,
      email: empresa.email,
      availableLanguage: 'es',
      hoursAvailable: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '00:00',
        closes: '23:59',
      },
    },
    knowsLanguage: 'es',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Servicios de transporte de cargas',
      itemListElement: servicios.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.titulo, description: s.texto, serviceType: 'Transporte de cargas por carretera' },
      })),
    },
  };
  const sitio = {
    '@type': 'WebSite',
    '@id': `${SITIO}/#sitio`,
    url: `${SITIO}/`,
    name: empresa.nombre,
    inLanguage: 'es-AR',
    publisher: { '@id': `${SITIO}/#empresa` },
  };
  return { '@context': 'https://schema.org', '@graph': [negocio, sitio] };
}
