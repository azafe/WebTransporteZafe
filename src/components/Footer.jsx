import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { empresa } from '../data/empresa';
import Pendiente from './Pendiente';

export default function Footer() {
  const mensaje = 'Hola Transporte Zafe, vi su sitio web y quisiera cotizar un viaje.';
  const whatsappUrl = `https://wa.me/${empresa.whatsapp}?text=${encodeURIComponent(mensaje)}`;

  return (
    <footer id="contacto" className="footer">
      <div className="container">
        <div className="contact-cta">
          <h2>¿Tenés una carga para mover?</h2>
          <p>Contanos origen, destino, tipo de carga y fecha. Te respondemos con disponibilidad y precio.</p>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="hero-btn">Cotizar por WhatsApp</a>
        </div>

        <div className="footer-content">
          <div className="footer-col">
            <h3>Transporte Zafe</h3>
            <p>Soluciones logísticas confiables desde el corazón de Tucumán.</p>
          </div>

          <div className="footer-col">
            <h3>Contacto</h3>
            <p className="footer-line"><MapPin size={20} color="#eab308" /> {empresa.base}</p>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="footer-line footer-link">
              <Phone size={20} color="#eab308" /> <span>{empresa.whatsappVisible} (WhatsApp)</span>
            </a>
            <a href={`mailto:${empresa.email}`} className="footer-line footer-link">
              <Mail size={20} color="#eab308" /> <span>{empresa.email}</span>
            </a>
            <p className="footer-line"><Clock size={20} color="#eab308" /> {empresa.horario ? empresa.horario : <>Horario: <Pendiente /></>}</p>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Transporte Zafe. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}
