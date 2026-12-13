import React from 'react';
import './WhatsAppBtn.css';
import { empresa } from '../data/empresa';

export default function WhatsAppBtn() {
  const mensaje = "Hola, estoy en su web y quiero consultar por transporte.";
  
  const url = `https://wa.me/${empresa.whatsapp}?text=${encodeURIComponent(mensaje)}`;

  return (
    <a 
      href={url} 
      target="_blank" 
      rel="noopener noreferrer" 
      className="whatsapp-float" 
      aria-label="Chat en WhatsApp"
    >
      <img 
        src="/img/logowp.png" 
        alt="WhatsApp" 
        className="whatsapp-icon" 
      />
    </a>
  );
}
