// Datos de la empresa en un solo lugar.
// Lo que está en null todavía falta completar: en el sitio aparece como "A completar".
export const empresa = {
  nombre: 'Transporte Zafe',
  base: 'Ing. La Florida, Tucumán, Argentina',
  whatsapp: '5493815074390',
  whatsappVisible: '+54 381 507-4390',
  email: 'contacto@transportezafe.com.ar',
  horario: null, // ej: 'Lunes a sábado, 7 a 20 h'
  anios: 15, // confirmar
};

// Documentación y seguros que suelen pedir los dadores de carga.
export const documentacion = [
  { titulo: 'Inscripción en Ingresos Brutos', detalle: 'Convenio Multilateral' },
  { titulo: 'Facturación electrónica', detalle: null }, // ej: 'Factura A, responsable inscripto en IVA'
  { titulo: 'Seguro de la carga', detalle: null }, // aseguradora y cobertura
  { titulo: 'Seguro de responsabilidad civil', detalle: null },
  { titulo: 'ART de los choferes', detalle: null },
  { titulo: 'RUTA (Registro Único del Transporte Automotor)', detalle: null },
  { titulo: 'RTO / VTV de las unidades', detalle: null },
];
