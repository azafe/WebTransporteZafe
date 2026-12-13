import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { documentacion } from '../data/empresa';
import Pendiente from './Pendiente';

export default function Documentation() {
  return (
    <section id="documentacion" className="section">
      <div className="container">
        <h2 className="section-title">Documentación y seguros al día</h2>
        <p className="section-lead">Te enviamos la carpeta para darnos de alta como proveedor.</p>
        <ul className="doc-list">
          {documentacion.map((d, i) => (
            <li key={i} className="doc-item">
              <ShieldCheck size={22} className="doc-icon" />
              <div>
                <strong>{d.titulo}</strong>
                <span className="doc-detail">{d.detalle ? d.detalle : <Pendiente />}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
