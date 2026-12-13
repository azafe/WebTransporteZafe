// Arma el HTML de la página en el momento del build, para que Google y las
// vistas previas lean el contenido sin tener que ejecutar JavaScript.
import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { datosEstructurados } from './seo.js';

export function render() {
  return renderToString(<App />);
}

export function jsonLd() {
  // Se escapa "<" para que ningún texto pueda cerrar la etiqueta <script>.
  return JSON.stringify(datosEstructurados()).replace(/</g, '\\u003c');
}
