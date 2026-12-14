import React, { useEffect, useState } from 'react';
import { Phone, Mail, MapPin, Clock, Menu, X, ArrowRight, MessageCircle, ShieldCheck } from 'lucide-react';
import { empresa, waLink, servicios, flota, marcas, clientes, documentacion, tiposCarga } from './data/empresa';

const WA_CONSULTA = 'Hola Transporte Zafe, quiero consultar por un viaje.';
const WA_SEMILARGO = 'Hola Transporte Zafe, quiero consultar por el semilargo de 14,5 m.';

// Aparición al hacer scroll y números que cuentan, como en las páginas de Zafe Labs.
function useReveal() {
  useEffect(() => {
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) return undefined;
    document.documentElement.classList.add('js');
    const count = (el) => {
      if (el.dataset.done) return;
      el.dataset.done = '1';
      const to = +el.dataset.count;
      const pre = el.dataset.prefix || '';
      const suf = el.dataset.suffix || '';
      let t0 = null;
      const step = (t) => {
        if (t0 === null) t0 = t;
        const p = Math.min(1, (t - t0) / 1400);
        const e = 1 - Math.pow(1 - p, 3);
        el.textContent = pre + Math.round(to * e) + suf;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        e.target.querySelectorAll('[data-count]').forEach(count);
        io.unobserve(e.target);
      });
    }, { threshold: 0.15 });
    document.querySelectorAll('.rv').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Header() {
  const [abierto, setAbierto] = useState(false);
  const links = [
    ['#servicios', 'Servicios'],
    ['#flota', 'Flota'],
    ['#clientes', 'Clientes'],
    ['#documentacion', 'Documentación'],
  ];
  return (
    <header className="top">
      <div className="wrap top-in">
        <a href="#inicio" className="brand" aria-label="Transporte Zafe, inicio">
          <img src="/img/web/logo-tz.webp" alt="" width="56" height="36" />
          <span><b>Transporte Zafe</b><small>Cargas desde Tucumán</small></span>
        </a>
        <nav className={`links ${abierto ? 'open' : ''}`} aria-label="Secciones">
          {links.map(([href, txt]) => (
            <a key={href} href={href} onClick={() => setAbierto(false)}>{txt}</a>
          ))}
          <a href="#cotizar" className="btn btn-acc" onClick={() => setAbierto(false)}>Cotizar un viaje</a>
        </nav>
        <button className="toggle" onClick={() => setAbierto(!abierto)} aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={abierto}>
          {abierto ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero dark" id="inicio">
      <div className="wrap">
        <div className="hgrid">
          <div className="rv">
            <h1>
              <span className="eyebrow">Transporte de cargas en Tucumán y el NOA</span>{' '}
              Tu carga, en camiones propios y con trato directo.
            </h1>
            <p className="lead">
              Somos una empresa familiar de {empresa.base}. Movemos limón, caña, azúcar, cargas paletizadas
              y granel para ingenios, citrícolas y empresas de consumo masivo.
            </p>
            <div className="ctas">
              <a href="#cotizar" className="btn btn-acc btn-lg">Cotizar un viaje <ArrowRight size={18} /></a>
              <a href={waLink(WA_CONSULTA)} target="_blank" rel="noopener noreferrer" className="btn btn-line btn-lg">
                <MessageCircle size={18} /> {empresa.whatsappVisible}
              </a>
            </div>
          </div>
          <figure className="hero-photo rv" style={{ '--d': '.15s' }}>
            <img
              src="/img/web/semilargo.webp"
              srcSet="/img/web/semilargo-800.webp 800w, /img/web/semilargo.webp 1280w"
              sizes="(max-width: 980px) 100vw, 520px"
              alt="Camión semilargo de Transporte Zafe con lona roja, transporte de cargas en Tucumán"
              width="1280"
              height="960"
              fetchPriority="high"
            />
            <figcaption className="avail">
              <span className="avail-tag">Disponible de diciembre a abril</span>
              <b>Semilargo de 14,5 m</b>
              <span>Tractor Iveco. Para limón en bins, azúcar en bolsas y cargas paletizadas.</span>
              <a href={waLink(WA_SEMILARGO)} target="_blank" rel="noopener noreferrer" className="btn btn-acc">
                <MessageCircle size={18} /> Consultar por el semilargo
              </a>
            </figcaption>
          </figure>
        </div>
        <div className="kpis rv" style={{ '--d': '.25s' }}>
          <div className="kpi"><b data-count={empresa.anios} data-prefix="+">+{empresa.anios}</b><span>años en el rubro</span></div>
          <div className="kpi"><b>24/7</b><span>respondemos por celular y mail</span></div>
          <div className="kpi"><b data-count="4">4</b><span>tipos de unidad para cada trabajo</span></div>
          <div className="kpi"><b data-count="25" data-suffix=" m³">25 m³</b><span>en la batea de vuelco</span></div>
        </div>
      </div>
    </section>
  );
}

function Clientes() {
  return (
    <section className="sec" id="clientes">
      <div className="wrap">
        <p className="kicker rv">Experiencia</p>
        <h2 className="rv">Empresas que ya confiaron en nosotros.</h2>
        <div className="cli-grid">
          {clientes.map((c, i) => (
            <article key={c.nombre} className="mod cli rv" style={{ '--d': `${i * 0.08}s` }}>
              <div className="cli-logo"><img src={c.logo} alt={`Logo de ${c.nombre}`} loading="lazy" decoding="async" /></div>
              <h3>{c.nombre}</h3>
              <ul>{c.trabajos.map((t) => <li key={t}>{t}</li>)}</ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Servicios() {
  return (
    <section className="sec sec-alt" id="servicios">
      <div className="wrap">
        <p className="kicker rv">Servicios</p>
        <h2 className="rv">Qué transportamos en el NOA y a todo el país.</h2>
        <p className="lead rv">Cargas de las industrias azucarera, citrícola y comercial, desde el NOA hacia todo el país.</p>
        <div className="svc-photo">
          {servicios.filter((s) => s.foto).map((s, i) => (
            <article key={s.titulo} className="mod svc rv" style={{ '--d': `${i * 0.08}s` }}>
              <div className="svc-img"><img src={s.foto} alt="" loading="lazy" width="960" height="600" /></div>
              <div className="svc-body">
                <small>{String(i + 1).padStart(2, '0')}</small>
                <h3>{s.titulo}</h3>
                <p>{s.texto}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="next next-4">
          {servicios.filter((s) => !s.foto).map((s, i, arr) => (
            <div key={s.titulo} className="rv" style={{ '--d': `${(i % 4) * 0.08}s` }}>
              <small>{String(servicios.length - arr.length + i + 1).padStart(2, '0')}</small>
              <h3>{s.titulo}</h3>
              <p>{s.texto}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Flota() {
  return (
    <section className="sec" id="flota">
      <div className="wrap">
        <p className="kicker rv">Flota</p>
        <h2 className="rv">Una unidad para cada tipo de trabajo.</h2>
        <p className="lead rv">
          Equipos propios para la zafra, el limón, los áridos y la carga general. El mantenimiento lo hacemos
          nosotros y cada viaje queda registrado en nuestro sistema de gestión.
        </p>
        <div className="fleet">
          {flota.map((u, i) => (
            <article key={u.nombre} className="mod unit rv" style={{ '--d': `${(i % 2) * 0.08}s` }}>
              <div className="unit-img">
                <img src={u.foto} alt={u.alt} loading="lazy" decoding="async" style={u.pos ? { objectPosition: u.pos } : undefined} />
              </div>
              <div className="unit-body">
                <h3>{u.nombre}</h3>
                <p>{u.uso}</p>
                {u.specs.length > 0 && (
                  <ul className="spec">
                    {u.specs.map((s) => <li key={s.k}><span>{s.k}</span><strong>{s.v}</strong></li>)}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
        <h3 className="brands-title rv">Las marcas de nuestros camiones</h3>
        <ul className="brands rv">
          {marcas.map((m) => (
            <li key={m.nombre}><b>{m.nombre}</b><span>{m.potencia}</span></li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ComoTrabajamos() {
  const pasos = [
    { t: 'Nos contás la carga', d: 'Origen, destino, tipo de carga y fecha.' },
    { t: 'Te cotizamos', d: 'Confirmamos unidad, chofer y precio.' },
    { t: 'Cargamos y salimos', d: 'Con la documentación de la unidad y del chofer.' },
    { t: 'Viaje registrado', d: 'Cada viaje queda en nuestro sistema, con app para choferes.' },
  ];
  return (
    <section className="sec dark road">
      <div className="wrap">
        <p className="kicker rv">Cómo trabajamos</p>
        <h2 className="rv">De la consulta a la entrega.</h2>
        <div className="steps rv">
          {pasos.map((p, i) => (
            <div key={p.t} className={`step ${i === pasos.length - 1 ? 'last' : ''}`} style={{ height: `${55 + i * 15}%`, '--d': `${i * 0.12}s` }}>
              <small>Paso {i + 1}</small>
              <b>{p.t}</b>
              <p>{p.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Confianza() {
  const razones = [
    { t: 'Trato directo con los dueños', d: 'Empresa familiar: hablás con quien decide.' },
    { t: 'Flota propia y mantenida', d: 'Las unidades son nuestras y las cuidamos nosotros.' },
    { t: 'Viajes registrados', d: 'Sistema de gestión propio para cada viaje.' },
  ];
  const docs = documentacion.filter((d) => d.detalle);
  return (
    <section className="sec sec-alt" id="documentacion">
      <div className="wrap">
        <p className="kicker rv">Confianza</p>
        <h2 className="rv">Por qué elegirnos.</h2>
        <div className="trust">
          <div className="next next-1">
            {razones.map((r, i) => (
              <div key={r.t} className="rv" style={{ '--d': `${i * 0.08}s` }}>
                <h3>{r.t}</h3>
                <p>{r.d}</p>
              </div>
            ))}
          </div>
          <aside className="mod docs rv" style={{ '--d': '.2s' }}>
            <h3><ShieldCheck size={22} /> Documentación para darnos de alta</h3>
            <p>Te enviamos la carpeta para darnos de alta como proveedor.</p>
            <ul>
              {docs.map((d) => (
                <li key={d.titulo}><span>{d.titulo}</span><strong>{d.detalle}</strong></li>
              ))}
            </ul>
          </aside>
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
    <section className="sec dark" id="cotizar">
      <div className="wrap quote">
        <div className="rv">
          <p className="kicker">Contacto</p>
          <h2>¿Tenés una carga para mover?</h2>
          <p className="lead">Completá los datos y nos llega por WhatsApp. Te respondemos con disponibilidad y precio.</p>
          <div className="qinfo">
            <ul className="contact">
              <li><Phone size={20} /> <a href={waLink(WA_CONSULTA)} target="_blank" rel="noopener noreferrer">{empresa.whatsappVisible}</a></li>
              <li><Mail size={20} /> <a href={`mailto:${empresa.email}`}>{empresa.email}</a></li>
              <li><MapPin size={20} /> {empresa.base}, Argentina</li>
              <li><Clock size={20} /> {empresa.horario}</li>
            </ul>
            <img className="phone" src="/img/ambiente-celular.jpg" alt="Ejemplo de una consulta por WhatsApp a Transporte Zafe" width="480" height="777" loading="lazy" />
          </div>
          <div className="sign">
            <img className="sign-logo" src="/img/web/logo-claro.webp" alt="Logo de Transporte Zafe" width="96" height="80" loading="lazy" />
            <div><b>Transporte Zafe</b><span>Empresa familiar · {empresa.base}</span></div>
          </div>
        </div>
        <form className="form rv" style={{ '--d': '.15s' }} onSubmit={enviar}>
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
          <button type="submit" className="btn btn-acc btn-lg btn-block"><MessageCircle size={18} /> Enviar por WhatsApp</button>
          <p className="src">Se abre WhatsApp con tu consulta lista para enviar.</p>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <span suppressHydrationWarning>© {new Date().getFullYear()} Transporte Zafe · Transporte de cargas · {empresa.base} · Las fotos de camiones son de nuestra flota; algunas imágenes de ambiente son ilustrativas.</span>
        <span>
          <a href={waLink(WA_CONSULTA)} target="_blank" rel="noopener noreferrer">{empresa.whatsappVisible}</a>
          {' · '}
          <a href={`mailto:${empresa.email}`}>{empresa.email}</a>
        </span>
      </div>
    </footer>
  );
}

// En celular, una barra fija abajo para cotizar sin buscar el formulario.
function BarraCelular() {
  return (
    <div className="mbar">
      <a href={waLink(WA_CONSULTA)} target="_blank" rel="noopener noreferrer" className="btn btn-acc"><MessageCircle size={18} /> WhatsApp</a>
      <a href="#cotizar" className="btn btn-line">Cotizar un viaje</a>
    </div>
  );
}

function WhatsAppFlotante() {
  return (
    <a className="wa-float" href={waLink('Hola Transporte Zafe, estoy en su web y quiero consultar por un viaje.')} target="_blank" rel="noopener noreferrer" aria-label="Escribinos por WhatsApp">
      <img src="/img/web/whatsapp.webp" alt="" width="58" height="58" loading="lazy" />
    </a>
  );
}

export default function App() {
  useReveal();
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Clientes />
        <Servicios />
        <Flota />
        <ComoTrabajamos />
        <Confianza />
        <Cotizar />
      </main>
      <Footer />
      <WhatsAppFlotante />
      <BarraCelular />
    </>
  );
}
