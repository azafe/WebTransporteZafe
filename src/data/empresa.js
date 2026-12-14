// Datos de la empresa en un solo lugar.
// Lo que está en null todavía falta completar: en el sitio aparece como "A completar".
export const empresa = {
  nombre: 'Transporte Zafe',
  base: 'Ing. La Florida, Tucumán',
  whatsapp: '5493815074390',
  whatsappVisible: '+54 381 507-4390',
  email: 'contacto@transportezafe.com.ar',
  horario: 'Atención 24/7: respondemos consultas por celular y mail',
  anios: 15, // confirmar
};

export const waLink = (texto) =>
  `https://wa.me/${empresa.whatsapp}?text=${encodeURIComponent(texto)}`;

export const servicios = [
  { icono: 'citrus', titulo: 'Limón en bins', foto: '/img/ambiente-limon.jpg', texto: 'Fruta en bins con semilargo, de finca a empaque, y limón a granel para industria.' },
  { icono: 'wheat', titulo: 'Caña de azúcar', foto: '/img/ambiente-cana.jpg', texto: 'Equipos cañeros propios para la zafra, de finca a ingenio.' },
  { icono: 'boxes', titulo: 'Azúcar en bolsas', texto: 'Distribución de bolsas de azúcar con semilargo.' },
  { icono: 'package', titulo: 'Cargas paletizadas', texto: 'Bebidas y mercadería general en semilargo y chasis.' },
  { icono: 'mountain', titulo: 'Granel y áridos', texto: 'Batea de vuelco para áridos, piedra, silaje y materiales a granel.' },
  { icono: 'route', titulo: 'Larga distancia', texto: 'Desde Tucumán y el NOA hacia puertos y centros de consumo del país.' },
];

// Flota por tipo de trabajo. No se muestra la cantidad de unidades (pedido de Alvaro).
export const flota = [
  { tipo: 'Equipo', nombre: 'Semilargo 14,5 m', uso: 'Limón en bins, azúcar en bolsas y cargas paletizadas.', specs: [{ k: 'Tractor', v: 'Iveco' }], foto: '/img/web/semilargo-800.webp', alt: 'Semilargo de 14,5 m de Transporte Zafe con tractor Iveco, para limón en bins, azúcar y cargas paletizadas' },
  { tipo: 'Equipo', nombre: 'Equipos cañeros', uso: 'Caña de azúcar en zafra y granos a granel.', specs: [], foto: '/img/web/portada.webp', alt: 'Equipo cañero de Transporte Zafe para el transporte de caña de azúcar en zafra' },
  { tipo: 'Equipo', nombre: 'Batea de vuelco trasero', uso: 'Áridos, piedra, silaje y materiales a granel.', specs: [{ k: 'Capacidad', v: '25 m³' }], foto: '/img/web/batea.webp', alt: 'Batea de vuelco trasero de 25 m³ de Transporte Zafe para áridos y cargas a granel', pos: '50% 62%' },
  { tipo: 'Chasis', nombre: 'Camiones chasis', uso: 'Cargas paletizadas, carga general, distribución regional y larga distancia.', specs: [], foto: '/img/web/vw17280.webp', alt: 'Camión chasis Volkswagen de Transporte Zafe para cargas paletizadas y carga general' },
];

// Marcas de la flota. potencia: null = a completar (Alvaro no la confirmó todavía).
// Potencia según el nombre de cada modelo (confirmado por Alvaro, dic 2026).
export const marcas = [
  { nombre: 'Mercedes-Benz', potencia: '200 a 260 cv' },
  { nombre: 'Ford', potencia: '310 cv' },
  { nombre: 'Iveco', potencia: '280 cv' },
  { nombre: 'Volkswagen', potencia: '280 cv' },
];

export const clientes = [
  { nombre: 'Argenti Lemon', logo: '/img/web/argentilemon.webp', trabajos: ['Limón en bins con semilargo', 'Limón a granel para industria'] },
  { nombre: 'Grupo Los Balcanes', logo: '/img/web/grupolosbalcanes.webp', trabajos: ['Caña de azúcar con equipo cañero', 'Bolsas de azúcar con semilargo'] },
  { nombre: 'Ingenio Santa Rosa', logo: '/img/web/santarosa.webp', trabajos: ['Caña de azúcar con equipo cañero'] },
  { nombre: 'Cervecería y Maltería Quilmes', logo: '/img/web/quilmes.webp', trabajos: ['Cajones de cerveza con semilargo'] },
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
