import React from 'react';

// Marca visible de un dato que falta completar antes de publicar.
export default function Pendiente({ texto = 'A completar' }) {
  return <span className="pendiente">{texto}</span>;
}
