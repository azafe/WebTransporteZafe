import React from 'react';
import { empresa } from '../data/empresa';
import './Hero.css';

const Hero = () => {
  const wa = `https://wa.me/${empresa.whatsapp}?text=${encodeURIComponent('Hola Transporte Zafe, quiero cotizar un viaje.')}`;
  return (
    <section className="hero" id="inicio">
      <div className="hero-background"></div>

      <div className="hero-content">
        <span className="hero-tag">Transporte de cargas · Tucumán</span>

        <h1 className="hero-title">
          CONECTAMOS <br /> EL NORTE AL <br />
          <span className="hero-highlight">PAÍS</span>
        </h1>

        <p className="hero-sub">
          Empresa familiar con flota propia, choferes de confianza y trato directo con los dueños.
          Caña, limón, azúcar, cargas paletizadas y granel.
        </p>

        <div className="hero-actions">
          <a href={wa} target="_blank" rel="noopener noreferrer" className="hero-btn">Cotizar por WhatsApp</a>
          <a href="#flota" className="hero-btn hero-btn-outline">Ver la flota</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
