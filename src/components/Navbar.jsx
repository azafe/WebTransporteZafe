import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <nav className="navbar container">
        <div className="logo">
          <img src="/img/logo.jpg" alt="TZ" style={{height: '40px', objectFit: 'contain'}} onError={(e) => e.target.style.display='none'}/>
          <span className="logo-text">TRANSPORTE ZAFE</span>
        </div>

        {/* Links Desktop */}
        <div className="nav-links desktop">
          <a href="#inicio">Inicio</a>
          <a href="#servicios">Servicios</a>
          <a href="#flota">Flota</a>
          <a href="#documentacion">Documentación</a>
          <a href="#nosotros">Nosotros</a>
          <a href="#contacto" className="btn btn-primary">Contactar</a>
        </div>

        {/* Botón Móvil */}
        <button className="menu-btn" onClick={toggleMenu} aria-label="Abrir menú">
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Menú Desplegable */}
      <div className={`mobile-menu ${isOpen ? 'open' : ''}`}>
        <a href="#inicio" onClick={toggleMenu}>Inicio</a>
        <a href="#servicios" onClick={toggleMenu}>Servicios</a>
        <a href="#flota" onClick={toggleMenu}>Flota</a>
        <a href="#documentacion" onClick={toggleMenu}>Documentación</a>
        <a href="#nosotros" onClick={toggleMenu}>Nosotros</a>
        <a href="#contacto" className="btn btn-primary" onClick={toggleMenu} style={{textAlign: 'center'}}>Contactar</a>
      </div>
    </>
  );
}
