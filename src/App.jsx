import React, { useState } from 'react';
import {
  Citrus, Wheat, Boxes, Package, Mountain, Route, Phone, Mail, MapPin, Clock,
  Menu, X, ShieldCheck, ArrowRight, Camera, MessageCircle, Handshake, Truck,
  ClipboardList, Smartphone, Wrench,
} from 'lucide-react';
import { empresa, waLink, servicios, flota, marcas, clientes, documentacion, tiposCarga } from './data/empresa';
import Pendiente from './components/Pendiente';

const iconos = { citrus: Citrus, wheat: Wheat, boxes: Boxes, package: Package, mountain: Mountain, route: Route };

function Header() {
  const [abierto, setAbierto] = useState(false);
  const links = [
    ['#servicios', 'Servicios'],
    ['#flota', 'Flota'],
    ['#clientes', 'Clientes'],
    ['#documentacion', 'Documentación'],
    ['#cotizar', 'Contacto'],
  ];
  return (
    <header className="header">
      <div className="topbar">
        <div className="wrap topbar-in">
          <span><MapPin size={14} /> {empresa.base}</span>
          <span className="hide-sm"><Clock size={14} /> Atención 24/7</span>
          <a href={waLink('Hola Transporte Zafe, quiero consultar por un viaje.')} target="_blank" rel="noopener noreferrer"><Phone size={14} /> {empresa.whatsappVisible}</a>
          <a href={`mailto:${empresa.email}`} className="hide-sm"><Mail size={14} /> {empresa.email}</a>
        </div>
      </div>
      <nav className="nav">
        <div className="wrap nav-in">
          <a href="#inicio" className="brand" aria-label="Transporte Zafe, inicio">
            <img src="/img/logo.jpg" alt="Logo de Transporte Zafe" />
            <span>Transporte <b>Zafe</b></span>
          </a>
          <div className={`nav-links ${abierto ? 'open' : ''}`}>
            {links.map(([href, txt]) => (
              <a key={href} href={href} onClick={() => setAbierto(false)}>{txt}</a>
            ))}
            <a href="#cotizar" className="btn btn-red" onClick={() => setAbierto(false)}>Cotizar un viaje</a>
          </div>
          <button className="nav-toggle" onClick={() => setAbierto(!abierto)} aria-label="Abrir menú">
            {abierto ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-media" aria-hidden="true" />
      <div className="wrap hero-in">
        <div className="hero-text">
        <p className="eyebrow">Transporte de cargas · Norte Argentino</p>
        <h1>Flota propia y trato directo para mover tu carga en el NOA</h1>
        <p className="hero-lead">
          Somos una empresa familiar de Tucumán con semilargo, equipos cañeros, batea y chasis.
          Trabajamos para ingenios, citrícolas y empresas de consumo masivo.
        </p>
        <div className="hero-ctas">
          <a href="#cotizar" className="btn btn-red btn-lg">Cotizar un viaje <ArrowRight size={18} /></a>
          <a href="#flota" className="btn btn-ghost btn-lg">Ver la flota</a>
        </div>
        <ul className="hero-facts">
          <li><strong>+{empresa.anios} años</strong><span>en el rubro</span></li>
          <li><strong>Flota propia</strong><span>camiones y equipos</span></li>
          <li><strong>Base en Tucumán</strong><span>viajes a todo el país</span></li>
        </ul>
        </div>
        <figure className="hero-photo">
          <img src="/img/semilargo.jpg" alt="Semilargo de Transporte Zafe con lona roja" width="1280" height="960" />
          <figcaption>Semilargo 14,5 m</figcaption>
        </figure>
      </div>
    </section>
  );
}

function LogoStrip() {
  return (
    <section className="logos">
      <div className="wrap">
        <p className="logos-title">Empresas que confiaron en nosotros</p>
        <div className="logos-row">
          {clientes.map((c) => <img key={c.nombre} src={c.logo} alt={c.nombre} loading="lazy" />)}
        </div>
      </div>
    </section>
  );
}

function SectionHead({ kicker, titulo, texto }) {
  return (
    <div className="sec-head">
      <p className="kicker">{kicker}</p>
      <h2>{titulo}</h2>
      {texto && <p className="sec-text">{texto}</p>}
    </div>
  );
}

function Servicios() {
  return (
    <section className="sec" id="servicios">
      <div className="wrap">
        <SectionHead kicker="Servicios" titulo="Qué transportamos" texto="Cargas de las industrias azucarera, citrícola y comercial del Norte Argentino." />
        <div className="svc-grid">
          {servicios.map((s, i) => {
            const Icono = iconos[s.icono];
            return (
              <article key={s.titulo} className="svc">
                <span className="svc-num">{String(i + 1).padStart(2, '0')}</span>
                <Icono size={30} className="svc-icon" />
                <h3>{s.titulo}</h3>
                <p>{s.texto}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Flota() {
  return (
    <section className="sec sec-gray" id="flota">
      <div className="wrap">
        <SectionHead kicker="Flota" titulo="Una unidad para cada tipo de trabajo" texto="Equipos propios para la zafra, el limón, los áridos y la carga general. El mantenimiento lo hacemos nosotros y cada viaje queda registrado en nuestro sistema de gestión." />
        <div className="fleet-grid">
          {flota.map((u) => (
            <article key={u.nombre} className="unit">
              <div className="unit-img">
                {u.foto ? (
                  <img src={u.foto} alt={u.nombre} loading="lazy" style={u.pos ? { objectPosition: u.pos } : undefined} />
                ) : (
                  <div className="unit-ph"><Camera size={30} /><Pendiente texto="Foto a completar" /></div>
                )}
                <span className="unit-tag">{u.tipo}</span>
              </div>
              <div className="unit-body">
                <h3>{u.nombre}</h3>
                <p>{u.uso}</p>
                {u.specs.length > 0 && (
                  <ul className="unit-spec">
                    {u.specs.map((s) => (
                      <li key={s.k}><span>{s.k}</span><strong>{s.v ? s.v : <Pendiente />}</strong></li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
        <div className="brands">
          <p className="brands-title">Marcas con las que trabajamos</p>
          <ul className="brands-row">
            {marcas.map((m) => (
              <li key={m.nombre}>
                <strong>{m.nombre}</strong>
                <span>Potencia: {m.potencia ? m.potencia : <Pendiente />}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function ComoTrabajamos() {
  const pasos = [
    { icono: MessageCircle, t: 'Nos contás la carga', d: 'Origen, destino, tipo de carga y fecha.' },
    { icono: ClipboardList, t: 'Te cotizamos', d: 'Confirmamos unidad, chofer y precio.' },
    { icono: Truck, t: 'Cargamos y salimos', d: 'Con la documentación de la unidad y del chofer.' },
    { icono: Smartphone, t: 'Viaje registrado', d: 'Cada viaje queda en nuestro sistema, con app para choferes.' },
  ];
  return (
    <section className="sec sec-dark">
      <div className="wrap">
        <SectionHead kicker="Cómo trabajamos" titulo="De la consulta a la entrega" />
        <ol className="steps">
          {pasos.map((p, i) => {
            const Icono = p.icono;
            return (
              <li key={p.t} className="step">
                <div className="step-top"><span className="step-n">{i + 1}</span><Icono size={26} /></div>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

function Clientes() {
  return (
    <section className="sec" id="clientes">
      <div className="wrap">
        <SectionHead kicker="Experiencia" titulo="Trabajos que ya hicimos" />
        <div className="cli-grid">
          {clientes.map((c) => (
            <article key={c.nombre} className="cli">
              <div className="cli-logo"><img src={c.logo} alt={c.nombre} loading="lazy" /></div>
              <div>
                <h3>{c.nombre}</h3>
                <ul>{c.trabajos.map((t) => <li key={t}>{t}</li>)}</ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Confianza() {
  const razones = [
    { icono: Handshake, t: 'Trato directo con los dueños', d: 'Empresa familiar: hablás con quien decide.' },
    { icono: Wrench, t: 'Flota propia y mantenida', d: 'Las unidades son nuestras y las cuidamos nosotros.' },
    { icono: Smartphone, t: 'Viajes registrados', d: 'Sistema de gestión propio para cada viaje.' },
  ];
  return (
    <section className="sec sec-gray" id="documentacion">
      <div className="wrap trust">
        <div>
          <SectionHead kicker="Confianza" titulo="Por qué elegirnos" />
          <div className="reasons">
            {razones.map((r) => {
              const Icono = r.icono;
              return (
                <div key={r.t} className="reason">
                  <Icono size={26} />
                  <div><h3>{r.t}</h3><p>{r.d}</p></div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="docs">
          <h3><ShieldCheck size={22} /> Documentación para darnos de alta</h3>
          <p className="docs-sub">Te enviamos la carpeta para darnos de alta como proveedor.</p>
          <ul>
            {documentacion.filter((d) => d.detalle).map((d) => (
              <li key={d.titulo}>
                <span className="docs-t">{d.titulo}</span>
                <span className="docs-d">{d.detalle ? d.detalle : <Pendiente />}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Cotizar() {
  const [f, setF] = useState({ empresa: '', origen: '', destino: '', carga: tiposCarga[0], fecha: '' });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const mensaje =
    `Hola Transporte Zafe, quiero cotizar un viaje.\n` +
    (f.empresa ? `Empresa: ${f.empresa}\n` : '') +
    `Origen: ${f.origen || '-'}\nDestino: ${f.destino || '-'}\nCarga: ${f.carga}\nFecha: ${f.fecha || '-'}`;
  const enviar = (e) => {
    e.preventDefault();
    window.open(waLink(mensaje), '_blank', 'noopener');
  };
  return (
    <section className="sec" id="cotizar">
      <div className="wrap quote">
        <div className="quote-info">
          <SectionHead kicker="Contacto" titulo="¿Tenés una carga para mover?" texto="Completá los datos y nos llega por WhatsApp. Te respondemos con disponibilidad y precio." />
          <ul className="contact-list">
            <li><Phone size={20} /> <a href={waLink('Hola Transporte Zafe, quiero consultar por un viaje.')} target="_blank" rel="noopener noreferrer">{empresa.whatsappVisible}</a></li>
            <li><Mail size={20} /> <a href={`mailto:${empresa.email}`}>{empresa.email}</a></li>
            <li><MapPin size={20} /> {empresa.base}, Argentina</li>
            <li><Clock size={20} /> {empresa.horario ? empresa.horario : <>Horario: <Pendiente /></>}</li>
          </ul>
        </div>
        <form className="quote-form" onSubmit={enviar}>
          <label>Empresa o nombre<input value={f.empresa} onChange={set('empresa')} placeholder="Ej: Citrícola del Norte" /></label>
          <div className="row2">
            <label>Origen<input required value={f.origen} onChange={set('origen')} placeholder="Ej: Famaillá" /></label>
            <label>Destino<input required value={f.destino} onChange={set('destino')} placeholder="Ej: Rosario" /></label>
          </div>
          <div className="row2">
            <label>Tipo de carga
              <select value={f.carga} onChange={set('carga')}>{tiposCarga.map((t) => <option key={t}>{t}</option>)}</select>
            </label>
            <label>Fecha estimada<input type="date" value={f.fecha} onChange={set('fecha')} /></label>
          </div>
          <button type="submit" className="btn btn-red btn-lg btn-block"><MessageCircle size={18} /> Enviar por WhatsApp</button>
          <p className="form-note">Se abre WhatsApp con tu consulta lista para enviar.</p>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-in">
        <div className="footer-brand">
          <img src="/img/logo.jpg" alt="Transporte Zafe" />
          <p>Transporte de cargas con flota propia desde Tucumán para el Norte Argentino y todo el país.</p>
        </div>
        <div>
          <h4>Secciones</h4>
          <a href="#servicios">Servicios</a>
          <a href="#flota">Flota</a>
          <a href="#clientes">Clientes</a>
          <a href="#documentacion">Documentación</a>
        </div>
        <div>
          <h4>Contacto</h4>
          <a href={waLink('Hola Transporte Zafe, quiero consultar por un viaje.')} target="_blank" rel="noopener noreferrer">{empresa.whatsappVisible}</a>
          <a href={`mailto:${empresa.email}`}>{empresa.email}</a>
          <span>{empresa.base}</span>
        </div>
      </div>
      <div className="footer-bottom wrap">© {new Date().getFullYear()} Transporte Zafe. Todos los derechos reservados.</div>
    </footer>
  );
}

function WhatsAppFlotante() {
  return (
    <a className="wa-float" href={waLink('Hola Transporte Zafe, estoy en su web y quiero consultar por un viaje.')} target="_blank" rel="noopener noreferrer" aria-label="Escribinos por WhatsApp">
      <img src="/img/logowp.png" alt="" />
    </a>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <LogoStrip />
        <Servicios />
        <Flota />
        <ComoTrabajamos />
        <Clientes />
        <Confianza />
        <Cotizar />
      </main>
      <Footer />
      <WhatsAppFlotante />
    </>
  );
}
