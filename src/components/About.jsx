import React from 'react';
import { empresa } from '../data/empresa';

export default function About() {
  return (
    <section id="nosotros" className="section" style={{ background: 'white' }}>
      <div className="container">
        <h2 className="section-title">Nuestra trayectoria</h2>

        <div className="about-grid">
          <div className="about-text">
            <p style={{ fontSize: '1.1rem', marginBottom: '20px' }}>
              En <strong>Transporte Zafe</strong> entendemos que cada carga es un compromiso.
              Con base en Tucumán y más de <strong>{empresa.anios} años de experiencia</strong> en el rubro,
              conectamos el <strong>Norte Argentino</strong> con los principales puertos y centros de consumo del país.
            </p>
            <p style={{ fontSize: '1.1rem' }}>
              Somos una empresa familiar: los dueños están en la operación todos los días.
              Nos especializamos en seguridad, puntualidad y trato personalizado para las
              <strong> industrias azucarera, citrícola y comercial</strong>.
            </p>
            <div style={{ marginTop: '20px' }}>
              <a href="#contacto" className="link-accent">Pedir una cotización →</a>
            </div>
          </div>

          <div className="about-img-container">
            <img src="/img/heroimage.jpg" alt="Camión de Transporte Zafe" className="about-img" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
}
