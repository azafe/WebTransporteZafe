// Datos de la empresa en un solo lugar.
// Lo que está en null todavía falta completar: en el sitio aparece como "A completar".
export const empresa = {
  nombre: 'Transporte Zafe',
  base: 'Ing. La Florida, Tucumán',
  whatsapp: '5493815074390',
  whatsappVisible: '+54 381 507-4390',
  email: 'contacto@transportezafe.com.ar',
  horario: null, // ej: 'Lunes a sábado, 7 a 20 h'
  anios: 15, // confirmar
};

export const waLink = (texto) =>
  `https://wa.me/${empresa.whatsapp}?text=${encodeURIComponent(texto)}`;

export const servicios = [
  { icono: 'citrus', titulo: 'Limón en bins', texto: 'Fruta en bins con semilargo, de finca a empaque, y limón a granel para industria.' },
  { icono: 'wheat', titulo: 'Caña de azúcar', texto: 'Equipos cañeros propios para la zafra, de finca a ingenio.' },
  { icono: 'boxes', titulo: 'Azúcar en bolsas', texto: 'Distribución de bolsas de azúcar con semilargo.' },
  { icono: 'package', titulo: 'Cargas paletizadas', texto: 'Bebidas y mercadería general en semilargo y chasis.' },
  { icono: 'mountain', titulo: 'Granel y áridos', texto: 'Batea de vuelco para áridos, piedra, silaje y materiales a granel.' },
  { icono: 'route', titulo: 'Larga distancia', texto: 'Desde Tucumán y el NOA hacia puertos y centros de consumo del país.' },
];

export const flota = [
  { tipo: 'Equipo', nombre: 'Semilargo 14,5 m', uso: 'Limón en bins, azúcar en bolsas y cargas paletizadas.', specs: null, foto: '/img/semilargo.jpg' },
  { tipo: 'Equipo', nombre: 'Acoplados cañeros', uso: 'Caña de azúcar y granos a granel.', specs: 'Capacidad: 45 m³', foto: '/img/portada.jpg' },
  { tipo: 'Equipo', nombre: 'Batea de vuelco trasero', uso: 'Áridos, piedra y materiales a granel.', specs: 'Capacidad: 25 m³', foto: '/img/batea.jpg', pos: '50% 62%' },
  { tipo: 'Camión', nombre: 'Volkswagen 17.280', uso: 'Larga distancia.', specs: 'Carga útil: 17 t · 12 pallets', foto: '/img/VW17280.jpg' },
  { tipo: 'Camión', nombre: 'Mercedes-Benz Atego 1726', uso: 'Distribución y carga media.', specs: 'Carga útil: 10 t · 10 pallets', foto: '/img/Atego1726.jpg' },
  { tipo: 'Camión', nombre: 'Iveco Tector 170E28', uso: 'Logística regional.', specs: 'Carga útil: 12 t · 12 pallets', foto: '/img/Iveco17280.JPG' },
  { tipo: 'Camión', nombre: 'Mercedes-Benz 1620', uso: 'Chasis rígido para cargas generales.', specs: 'Carga útil: 14 t', foto: '/img/mb1620.jpg' },
];

export const clientes = [
  { nombre: 'Argenti Lemon', logo: '/img/argentilemon.png', trabajos: ['Limón en bins con semilargo', 'Limón a granel para industria'] },
  { nombre: 'Grupo Los Balcanes', logo: '/img/grupolosbalcanes.png', trabajos: ['Caña de azúcar con equipo cañero', 'Bolsas de azúcar con semilargo'] },
  { nombre: 'Ingenio Santa Rosa', logo: '/img/santarosa.png', trabajos: ['Caña de azúcar con equipo cañero'] },
  { nombre: 'Cervecería y Maltería Quilmes', logo: '/img/quilmes.png', trabajos: ['Cajones de cerveza con semilargo'] },
];

// Documentación y seguros que suelen pedir los dadores de carga.
export const documentacion = [
  { titulo: 'Ingresos Brutos', detalle: 'Inscriptos por Convenio Multilateral' },
  { titulo: 'Facturación electrónica', detalle: null },
  { titulo: 'Seguro de la carga', detalle: null },
  { titulo: 'Seguro de responsabilidad civil', detalle: null },
  { titulo: 'ART de los choferes', detalle: null },
  { titulo: 'RUTA', detalle: null },
  { titulo: 'RTO de las unidades', detalle: null },
];

export const tiposCarga = ['Limón en bins', 'Caña de azúcar', 'Azúcar en bolsas', 'Paletizado', 'Granel / áridos', 'Otra'];
