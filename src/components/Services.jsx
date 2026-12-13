import React from 'react';
import { Citrus, Wheat, Package, Truck, Mountain, Boxes } from 'lucide-react';

export default function Services() {
  const services = [
    { icon: <Citrus size={36} />, title: 'Limón en bins', desc: 'Fruta en bins con semilargo y limón a granel para industria.' },
    { icon: <Wheat size={36} />, title: 'Caña de azúcar', desc: 'Equipos cañeros para la zafra, de finca a ingenio.' },
    { icon: <Boxes size={36} />, title: 'Azúcar en bolsas', desc: 'Distribución de bolsas de azúcar con semilargo.' },
    { icon: <Package size={36} />, title: 'Cargas paletizadas', desc: 'Bebidas y mercadería general en semilargo y chasis.' },
    { icon: <Mountain size={36} />, title: 'Granel y áridos', desc: 'Batea de vuelco para áridos, piedra y materiales a granel.' },
    { icon: <Truck size={36} />, title: 'Viajes al resto del país', desc: 'Desde Tucumán y todo el NOA hacia puertos y centros de consumo.' },
  ];

  return (
    <section id="servicios" className="section">
      <div className="container">
        <h2 className="section-title">Qué transportamos</h2>
        <p className="section-lead">Trabajamos con las industrias azucarera, citrícola y comercial del Norte Argentino.</p>
        <div className="services-grid">
          {services.map((s, index) => (
            <div key={index} className="service-card">
              <div className="icon-box">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
