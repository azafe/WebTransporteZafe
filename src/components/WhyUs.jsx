import React from 'react';
import { MapPin, Handshake, Smartphone, Wrench } from 'lucide-react';

export default function WhyUs() {
  const items = [
    { icon: <MapPin size={28} />, title: 'Base en Tucumán, operación en el NOA', desc: 'Trabajamos en todo el Norte Argentino y hacemos viajes al resto del país.' },
    { icon: <Handshake size={28} />, title: 'Trato directo con los dueños', desc: 'Empresa familiar: hablás con quien decide, sin intermediarios.' },
    { icon: <Smartphone size={28} />, title: 'Cada viaje registrado', desc: 'Sistema de gestión propio con app para choferes: sabemos qué se cargó, cuándo y quién lo hizo.' },
    { icon: <Wrench size={28} />, title: 'Flota propia y mantenida', desc: 'Las unidades son nuestras y el mantenimiento lo manejamos nosotros.' },
  ];
  return (
    <section id="por-que" className="section why-section">
      <div className="container">
        <h2 className="section-title">Por qué trabajar con nosotros</h2>
        <div className="why-grid">
          {items.map((it, i) => (
            <div key={i} className="why-card">
              <div className="why-icon">{it.icon}</div>
              <div>
                <h3>{it.title}</h3>
                <p>{it.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
