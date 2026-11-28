// Nav, Hero, Weather
const { useState, useEffect, useRef, useMemo } = React;

/* =======================================================================
   MONITOREO DEL ENTORNO — EDITAR MANUALMENTE
   Cambia "nivel" y "actualizado" cuando cambie el estado oficial.
   Lago  → niveles válidos: "verde" | "amarillo" | "rojo"
   Volcán → niveles válidos: "verde" | "amarillo" | "naranja" | "rojo"
   ======================================================================= */
const MONITOR_ENV = {
  lago:   { nivel: "verde", actualizado: "3 de julio, 2026" },
  volcan: { nivel: "verde", actualizado: "3 de julio, 2026" }
};

function Nav({ lang, setLang, t }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const links = [
    ['#cabins', t.nav.cabins],
    ['#place', t.nav.place],
    ['#activities', t.nav.activities],
    ['#reviews', t.nav.reviews]
  ];

  return (
    <nav className={"nav " + (scrolled ? "nav-scrolled" : "") + (open ? " nav-open" : "")}>
      <div className="nav-inner">
        <a href="#top" className="nav-brand" onClick={() => setOpen(false)}>
          <img className="nav-brand-logo" src="photos/glifo.svg" alt="Bosques de Molco" width="42" height="42"/>
          <span className="nav-brand-text">
            <span className="nav-brand-main">Bosques</span>
            <span className="nav-brand-sub">de Molco</span>
          </span>
        </a>
        <div className="nav-links">
          {links.map(([href, label]) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </div>
        <div className="nav-right">
          <button className="lang-toggle" onClick={() => setLang(lang === 'es' ? 'en' : 'es')}>
            <span className={lang === 'es' ? 'active' : ''}>ES</span>
            <span className="lang-sep">/</span>
            <span className={lang === 'en' ? 'active' : ''}>EN</span>
          </button>
          <div className="nav-book">
            <a href={t.cabins.lumin.airbnbUrl} target="_blank" rel="noopener" className="nav-cta">Lúmin</a>
            <a href={t.cabins.longon.airbnbUrl} target="_blank" rel="noopener" className="nav-cta">Longón</a>
          </div>
          <button className={"nav-burger" + (open ? " active" : "")} onClick={() => setOpen(!open)} aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open}>
            <span/><span/><span/>
          </button>
        </div>
      </div>

      <div className={"nav-drawer" + (open ? " open" : "")}>
        <div className="nav-drawer-links">
          {links.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </div>
        <div className="nav-drawer-book">
          <a href={t.cabins.lumin.airbnbUrl} target="_blank" rel="noopener" className="btn btn-primary btn-full" onClick={() => setOpen(false)}>
            {t === window.COPY.es ? "Reservar Lúmin en Airbnb" : "Book Lúmin on Airbnb"}
          </a>
          <a href={t.cabins.longon.airbnbUrl} target="_blank" rel="noopener" className="btn btn-ghost btn-full" onClick={() => setOpen(false)}>
            {t === window.COPY.es ? "Reservar Longón en Airbnb" : "Book Longón on Airbnb"}
          </a>
        </div>
      </div>
    </nav>
  );
}

function Hero({ t, season }) {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const heroRef = useRef(null);

  useEffect(() => {
    const onMove = (e) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      setMouse({
        x: (e.clientX - rect.left) / rect.width - 0.5,
        y: (e.clientY - rect.top) / rect.height - 0.5
      });
    };
    const el = heroRef.current;
    if (el) el.addEventListener('mousemove', onMove);
    return () => el && el.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <section id="top" className="hero" ref={heroRef} data-season={season}>
      <div className="hero-bg">
        <div className="hero-photo" style={{backgroundImage: `url(photos/hero.jpg)`, transform: `translate(${mouse.x*-10}px, ${mouse.y*-6}px) scale(1.05)`}}/>
        <div className="hero-photo-overlay"/>
        <div className="hero-fog"/>
      </div>

      <div className="hero-content container">
        <div className="hero-eyebrow">
          <span className="dot"></span>
          <span className="mono">{t.hero.eyebrow}</span>
        </div>
        <h1 className="hero-title">
          {t.hero.title.filter(Boolean).map((part, i, arr) => (
            <React.Fragment key={i}>
              {i === arr.length - 1 ? <em>{part}</em> : part}
              {i < arr.length - 1 && <br/>}
            </React.Fragment>
          ))}
        </h1>
        <div className="hero-footer">
          <div className="hero-lead-col">
            <p className="hero-lead">{t.hero.lead}</p>
            <div className="hero-ctas">
              <a href="#cabins" className="btn btn-primary">
                {t.hero.cta1}
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7h10m0 0L8 3m4 4l-4 4" stroke="currentColor" strokeWidth="1.5"/></svg>
              </a>
              <a href={t.cabins.lumin.airbnbUrl} target="_blank" rel="noopener" className="btn btn-ghost">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1l1.5 4 4 .3-3 2.8.9 4L7 10l-3.4 2.1.9-4-3-2.8 4-.3L7 1z" fill="currentColor"/></svg>
                Lúmin
              </a>
              <a href={t.cabins.longon.airbnbUrl} target="_blank" rel="noopener" className="btn btn-ghost">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1l1.5 4 4 .3-3 2.8.9 4L7 10l-3.4 2.1.9-4-3-2.8 4-.3L7 1z" fill="currentColor"/></svg>
                Longón
              </a>
            </div>
          </div>
          <div className="hero-meta">
            {t.hero.meta.map(([k,v], i) => (
              <div key={i} className="meta-item">
                <div className="meta-key mono">{k}</div>
                <div className="meta-val">{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="hero-scroll">
        <span className="mono">scroll</span>
        <span className="hero-scroll-line"/>
      </div>
    </section>
  );
}

function Weather({ t, season }) {
  const es = t === window.COPY.es;
  const [wx, setWx] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    fetch('https://api.open-meteo.com/v1/forecast?latitude=-39.3475&longitude=-72.0867&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=5')
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(d => { if (alive) setWx(d); })
      .catch(() => { if (alive) setFailed(true); });
    return () => { alive = false; };
  }, []);

  const wmo = (code) => {
    if (code === 0) return { icon: 'sun', cond: es ? 'Despejado' : 'Clear' };
    if (code === 1 || code === 2) return { icon: 'cloud', cond: es ? 'Parcial nublado' : 'Partly cloudy' };
    if (code === 3) return { icon: 'cloud', cond: es ? 'Nublado' : 'Overcast' };
    if (code === 45 || code === 48) return { icon: 'cloud', cond: es ? 'Niebla' : 'Fog' };
    if (code >= 51 && code <= 67) return { icon: 'rain', cond: es ? 'Lluvia' : 'Rain' };
    if (code >= 71 && code <= 77) return { icon: 'snow', cond: es ? 'Nieve' : 'Snow' };
    if (code >= 80 && code <= 82) return { icon: 'rain', cond: es ? 'Chubascos' : 'Showers' };
    if (code >= 85 && code <= 86) return { icon: 'snow', cond: es ? 'Nieve' : 'Snow' };
    if (code >= 95) return { icon: 'rain', cond: es ? 'Tormenta' : 'Storm' };
    return { icon: 'cloud', cond: es ? 'Variable' : 'Variable' };
  };

  const nowInfo = wx ? wmo(wx.current.weather_code) : { icon: 'cloud', cond: '—' };
  const nowTemp = wx ? Math.round(wx.current.temperature_2m) : null;
  const dayFmt = new Intl.DateTimeFormat(es ? 'es-CL' : 'en-US', { weekday: 'short' });
  const days = wx ? wx.daily.time.slice(0, 5).map((iso, i) => ({
    label: dayFmt.format(new Date(iso + 'T12:00')).replace('.', ''),
    hi: Math.round(wx.daily.temperature_2m_max[i]),
    lo: Math.round(wx.daily.temperature_2m_min[i])
  })) : [];

  const WeatherIcon = ({ type, size = 32 }) => {
    if (type === 'sun') return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="6" stroke="currentColor" strokeWidth="1.2"/>
        <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
          <line x1="16" y1="2" x2="16" y2="6"/><line x1="16" y1="26" x2="16" y2="30"/>
          <line x1="2" y1="16" x2="6" y2="16"/><line x1="26" y1="16" x2="30" y2="16"/>
          <line x1="6" y1="6" x2="9" y2="9"/><line x1="23" y1="23" x2="26" y2="26"/>
          <line x1="6" y1="26" x2="9" y2="23"/><line x1="23" y1="9" x2="26" y2="6"/>
        </g>
      </svg>
    );
    if (type === 'cloud') return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
        <path d="M9 22h16a5 5 0 0 0 0-10 6 6 0 0 0-11.7-1.5A4.5 4.5 0 0 0 9 22z" stroke="currentColor" strokeWidth="1.2"/>
      </svg>
    );
    if (type === 'rain') return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
        <path d="M9 18h16a5 5 0 0 0 0-10 6 6 0 0 0-11.7-1.5A4.5 4.5 0 0 0 9 18z" stroke="currentColor" strokeWidth="1.2"/>
        <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
          <line x1="12" y1="22" x2="10" y2="28"/><line x1="18" y1="22" x2="16" y2="28"/><line x1="24" y1="22" x2="22" y2="28"/>
        </g>
      </svg>
    );
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
        <path d="M9 16h16a5 5 0 0 0 0-10 6 6 0 0 0-11.7-1.5A4.5 4.5 0 0 0 9 16z" stroke="currentColor" strokeWidth="1.2"/>
        <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
          <path d="M11 22l-2 2 2 2"/><path d="M17 22l-2 2 2 2"/><path d="M23 22l-2 2 2 2"/>
        </g>
      </svg>
    );
  };

  const seasonLabel = { otono: es?'Otoño':'Autumn', invierno: es?'Invierno':'Winter', primavera: es?'Primavera':'Spring', verano: es?'Verano':'Summer' }[season];

  const LAKE_LEVELS = {
    verde:    { pos: 0, color: 'verde',    es: 'Apto para uso recreativo', en: 'Safe for recreational use' },
    amarillo: { pos: 1, color: 'amarillo', es: 'Precaución, revisar recomendaciones oficiales', en: 'Caution, check official recommendations' },
    rojo:     { pos: 2, color: 'rojo',     es: 'Evitar contacto recreativo con el agua', en: 'Avoid recreational contact with the water' }
  };
  const VOLC_LEVELS = {
    verde:    { pos: 0, color: 'verde',    es: 'Actividad dentro de parámetros normales', en: 'Activity within normal parameters' },
    amarillo: { pos: 1, color: 'amarillo', es: 'Cambios en la actividad, mantenerse informado', en: 'Changes in activity, stay informed' },
    naranja:  { pos: 2, color: 'naranja',  es: 'Alerta técnica naranja', en: 'Orange technical alert' },
    rojo:     { pos: 2, color: 'rojo',     es: 'Actividad elevada o condición de mayor precaución', en: 'Elevated activity or heightened caution' }
  };

  const Semaphore = ({ activePos, thirdColor }) => {
    const dots = ['verde', 'amarillo', thirdColor];
    return (
      <div className="sema" role="img" aria-label={dots[activePos]}>
        {dots.map((c, i) => (
          <span key={i} className={"sema-dot sema-" + c + (i === activePos ? " on" : "")} />
        ))}
      </div>
    );
  };

  const LakeIcon = () => (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 15c2 0 2-1.5 4-1.5S8 15 10 15s2-1.5 4-1.5S16 15 18 15s2-1.5 4-1.5"/>
      <path d="M2 20c2 0 2-1.5 4-1.5S8 20 10 20s2-1.5 4-1.5S16 20 18 20s2-1.5 4-1.5"/>
      <path d="M13 3l3.5 6h-7L13 3z"/>
    </svg>
  );
  const VolcanoIcon = () => (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 3v3M13 2v3M17 3v3"/>
      <path d="M10 10l-7 12h20l-7-12"/>
      <path d="M10 10h6"/>
    </svg>
  );

  const lakeLv = LAKE_LEVELS[MONITOR_ENV.lago.nivel] || LAKE_LEVELS.verde;
  const volcLv = VOLC_LEVELS[MONITOR_ENV.volcan.nivel] || VOLC_LEVELS.verde;

  const wxLink = "https://www.windy.com/-39.283/-71.958?-39.283,-71.958,11";

  return (
    <>
      <section id="monitor" className="monitor">
        <div className="container">
          <div className="monitor-head">
            <div>
              <div className="eyebrow"><span className="dot"></span>{es ? "Monitoreo del entorno" : "Environment monitoring"}</div>
              <h2 className="monitor-title">{es ? "Para la zona Lacustre, Villarrica - Molco - Pucón" : "Lake district: Villarrica - Molco - Pucón"}</h2>
            </div>
            <div className="season-chip">
              <span className="live-dot on"/>
              {seasonLabel}
            </div>
          </div>

          <div className="envrows">
            <div className="envrow">
              <div className="envrow-ico"><WeatherIcon type={nowInfo.icon} size={22}/></div>
              <div className="envrow-name">{es ? "El tiempo" : "Weather"}<span className="envrow-sub">{es ? "Pucón" : "Pucón"}</span></div>
              <div className="envrow-state">
                <span className="envrow-temp">{nowTemp !== null ? nowTemp + '°' : '—'}</span>
                <span className="envrow-legend">{failed ? (es ? "No disponible" : "Unavailable") : nowInfo.cond}</span>
              </div>
              <a className="envrow-btn" href={wxLink} target="_blank" rel="noopener">
                {es ? "Ver pronóstico" : "Forecast"}
                <svg width="11" height="11" viewBox="0 0 14 14" fill="none"><path d="M2 7h10m0 0L8 3m4 4l-4 4" stroke="currentColor" strokeWidth="1.6"/></svg>
              </a>
            </div>

            <div className="envrow">
              <div className="envrow-ico"><VolcanoIcon/></div>
              <div className="envrow-name">Volcán Villarrica<span className="envrow-sub">{es ? "Alerta técnica" : "Technical alert"}</span></div>
              <div className="envrow-state">
                <span className={"envrow-dot envrow-dot-" + volcLv.color}/>
                <span className="envrow-legend">{es ? volcLv.es : volcLv.en}</span>
              </div>
              <a className="envrow-btn" href="https://www.sernageomin.cl/alertas-volcanicas/" target="_blank" rel="noopener">
                {es ? "Ver estado oficial" : "Official status"}
                <svg width="11" height="11" viewBox="0 0 14 14" fill="none"><path d="M2 7h10m0 0L8 3m4 4l-4 4" stroke="currentColor" strokeWidth="1.6"/></svg>
              </a>
            </div>

            <div className="envrow">
              <div className="envrow-ico"><LakeIcon/></div>
              <div className="envrow-name">Lago Villarrica<span className="envrow-sub">{es ? "Estado recreacional" : "Recreational status"}</span></div>
              <div className="envrow-state">
                <span className={"envrow-dot envrow-dot-" + lakeLv.color}/>
                <span className="envrow-legend">{es ? lakeLv.es : lakeLv.en}</span>
              </div>
              <a className="envrow-btn" href="http://www.seremisalud9.cl/pagina_microsistina/temp/" target="_blank" rel="noopener">
                {es ? "Ver estado oficial" : "Official status"}
                <svg width="11" height="11" viewBox="0 0 14 14" fill="none"><path d="M2 7h10m0 0L8 3m4 4l-4 4" stroke="currentColor" strokeWidth="1.6"/></svg>
              </a>
            </div>
          </div>

          <p className="env-note">{es
            ? "Información referencial para planificación de viaje. Antes de realizar actividades en lago, montaña o rutas cercanas, revisa siempre las fuentes oficiales."
            : "Reference information for trip planning. Before activities on the lake, mountain, or nearby routes, always check the official sources."}</p>
        </div>
      </section>
    </>
  );
}

Object.assign(window, { Nav, Hero, Weather });
