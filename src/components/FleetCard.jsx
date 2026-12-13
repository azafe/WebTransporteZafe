import React from 'react';
import { Weight, Camera } from 'lucide-react';
import Pendiente from './Pendiente';

export default function FleetCard({ image, title, desc, capacity, capacityPending }) {
  return (
    <div className="fleet-card">
      <div className="fleet-img-container">
        {image ? (
          <img
            src={image}
            alt={title}
            className="fleet-img"
            loading="lazy"
            onError={(e) => { e.target.style.display = 'none'; }}
          />
        ) : (
          <div className="fleet-img-placeholder">
            <Camera size={32} />
            <Pendiente texto="Foto a completar" />
          </div>
        )}
      </div>
      <div className="fleet-info">
        <h3>{title}</h3>
        <p className="fleet-desc">{desc}</p>
        {(capacity || capacityPending) && (
          <div className="fleet-specs">
            <Weight size={18} />
            {capacity ? <span>{capacity}</span> : <span>{capacityPending}: <Pendiente /></span>}
          </div>
        )}
      </div>
    </div>
  );
}
