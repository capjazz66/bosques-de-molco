// Activities, Reviews, FAQ, Contact, Footer

// Colores y símbolos por tipo de actividad (ver actividades.js)
const CAT_COLOR = {
  water:     'oklch(0.70 0.13 235)',
  town:      'oklch(0.78 0.12 75)',
  volcano:   'oklch(0.66 0.19 32)',
  forest:    'oklch(0.68 0.14 150)',
  waterfall: 'oklch(0.72 0.11 200)',
  mountain:  'oklch(0.60 0.11 165)',
  hotspring: 'oklch(0.74 0.13 55)',
  horse:     'oklch(0.66 0.09 60)',
  bike:      'oklch(0.72 0.12 120)',
  walk:      'oklch(0.70 0.12 140)',
  cave:      'oklch(0.62 0.10 20)'
};

function AttractionIcon({ cat, size = 26 }) {
  const p = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" };
  switch (cat) {
    case 'water': return <svg {...p}><path d="M3 9c1.5 0 1.5-1.2 3-1.2S8.5 9 10 9s1.5-1.2 3-1.2S15.5 9 17 9s1.5-1.2 3-1.2"/><path d="M3 14c1.5 0 1.5-1.2 3-1.2S8.5 14 10 14s1.5-1.2 3-1.2S15.5 14 17 14s1.5-1.2 3-1.2"/><path d="M3 19c1.5 0 1.5-1.2 3-1.2S8.5 19 10 19s1.5-1.2 3-1.2S15.5 19 17 19s1.5-1.2 3-1.2"/></svg>;
    case 'town': return <svg {...p}><path d="M3 21V10l5-3 5 3v11"/><path d="M13 21V13l4-2.5 4 2.5v8"/><path d="M7 21v-4h2v4M17 17h1"/></svg>;
    case 'volcano': return <svg {...p}><path d="M8 3v2M12 2v2M16 3v2"/><path d="M9 9l-6 12h18L15 9"/><path d="M9 9h6"/></svg>;
    case 'forest': return <svg {...p}><path d="M12 2l4 6h-2.5l3 5H8.5l3-5H9z"/><path d="M12 13v8"/><path d="M7 21h10"/></svg>;
    case 'waterfall': return <svg {...p}><path d="M5 3v10M9 3v10M13 3v9M17 3v11"/><path d="M4 17c1.2 0 1.2 2 2.5 2S8 17 9.5 17s1.2 2 2.5 2 1.3-2 2.5-2 1.2 2 2.5 2"/></svg>;
    case 'mountain': return <svg {...p}><path d="M3 20l6-11 4 7 2-3 6 7z"/><path d="M9 9l2 3.5"/></svg>;
    case 'hotspring': return <svg {...p}><path d="M12 3c1.5 1.5 1.5 3 0 4.5S10.5 10 12 11.5"/><path d="M8 5.5c1 1 1 2 0 3M16 5.5c1 1 1 2 0 3"/><path d="M3 16c1.5 0 1.5-1.2 3-1.2S8.5 16 10 16s1.5-1.2 3-1.2S15.5 16 17 16s1.5-1.2 3-1.2"/><path d="M3 20c1.5 0 1.5-1.2 3-1.2S8.5 20 10 20s1.5-1.2 3-1.2S15.5 20 17 20s1.5-1.2 3-1.2"/></svg>;
    case 'bike': return <svg {...p}><circle cx="6" cy="16" r="4"/><circle cx="18" cy="16" r="4"/><path d="M6 16l4-8h5l3 8M10 8l2 8h-6M14 5h2"/></svg>;
    case 'walk': return <svg {...p}><circle cx="13" cy="4" r="1.8"/><path d="M10 21l2-6 3 3v3M12 15l-1-5 4 1 2 3M11 10l-3 2-1 3"/></svg>;
    case 'cave': return <svg {...p}><path d="M2 20c1-7 5-13 10-13s9 6 10 13"/><path d="M8 20c.5-3.5 2-6 4-6s3.5 2.5 4 6"/><path d="M2 20h20"/></svg>;
    case 'horse': return <svg {...p}><path d="M4 20c0-5 3-8 7-8 1.5 0 2-1 2-2.5L15 6l4 1-1 3c2 1 2 4 2 6"/><path d="M4 20h4M16 20h4"/><path d="M15 6l1-2"/></svg>;
    default: return <svg {...p}><circle cx="12" cy="12" r="8"/></svg>;
  }
}

// Zonas del radar (0 = arriba, sentido horario). No es geográfico: es por sensación.
const ZONA_ANG = { lago: 0, pucon: 70, este: 95, volcan: 180, oeste: 240, villarrica: 290, molco: 200 };

// Lista única de actividades (actividades.js), ya traducida.
function actividadesFor(es) {
  return (window.ACTIVIDADES || []).map((a, i) => ({
    i,
    name: es ? a.nombre : (a.name || a.nombre),
    type: es ? a.tipo : (a.type || a.tipo),
    distance: es ? a.dist : (a.distEn || a.dist),
    time: es ? a.tiempo : (a.timeEn || a.tiempo),
    km: a.km, zona: a.zona, ang: a.ang != null ? a.ang : (ZONA_ANG[a.zona] ?? 0),
    cat: a.cat, season: a.temp || 'year', q: a.q
  }));
}

function DistanceMap({ t, selected, setSelected, onGo, onDirections }) {
  const es = t === window.COPY.es;
  const pts = actividadesFor(es);
  const cx = 400, cy = 400;
  const maxKm = 85, maxR = 330, rMin = 50;
  const rad2r = (km) => rMin + (maxR - rMin) * Math.sqrt(Math.min(Math.max(km, 0), maxKm) / maxKm);
  const rings = [10, 20, 40];
  const [mob, setMob] = useState(() => window.matchMedia('(max-width: 820px)').matches);
  const [hover, setHover] = useState(null);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 820px)');
    const on = (e) => setMob(e.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  const dotR = mob ? 19 : 14, dotROn = mob ? 23 : 18, numSize = mob ? 15.5 : 11.5;
  const polar = (r, ang) => {
    const rad = (ang - 90) * Math.PI / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  };

  // Posiciones: radio = distancia real; ángulo = zona. Se separan solos si se topan.
  const layout = useMemo(() => {
    const P = pts.map(p => ({ r: rad2r(p.km), a: p.ang }));
    const minD = dotR * 2 + 5;
    for (let it = 0; it < 120; it++) {
      let moved = false;
      for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
        const A = polar(P[i].r, P[i].a), B = polar(P[j].r, P[j].a);
        const d = Math.hypot(A.x - B.x, A.y - B.y);
        if (d < minD) {
          moved = true;
          const push = (minD - d) / 2 + 0.5;
          // empujar en ángulo (grados equivalentes al arco) y un poco en radio
          let da = P[i].a - P[j].a; if (da > 180) da -= 360; if (da < -180) da += 360;
          const s = da >= 0 ? 1 : -1;
          const rr = Math.max(60, (P[i].r + P[j].r) / 2);
          const degs = (push * 0.8 / rr) * 180 / Math.PI;
          P[i].a += s * degs; P[j].a -= s * degs;
          const sr = P[i].r >= P[j].r ? 1 : -1;
          P[i].r += sr * push * 0.35; P[j].r -= sr * push * 0.35;
        }
      }
      if (!moved) break;
    }
    return P.map(p => ({ ...polar(p.r, p.a), r: p.r, a: p.a }));
  }, [es, mob]);

  // Lago: casquete arriba, la orilla baja hacia Villarrica (izq.) y Pucón (der.)
  const lakePath = useMemo(() => {
    const shore = (a) => 114 + 70 * Math.pow(Math.abs(a) / 80, 2.2);
    let d = '';
    for (let a = -80; a <= 80; a += 2) { const p = polar(shore(a), a); d += (d ? ' L' : 'M') + p.x.toFixed(1) + ' ' + p.y.toFixed(1); }
    const outR = maxR - 2;
    const e = polar(outR, 80), s = polar(outR, -80);
    d += ` L${e.x.toFixed(1)} ${e.y.toFixed(1)} A${outR} ${outR} 0 0 0 ${s.x.toFixed(1)} ${s.y.toFixed(1)} Z`;
    return d;
  }, []);

  const sel = selected != null ? pts[selected] : null;
  const seasonLabel = (s) => s === 'ov' ? (es?'Otoño / Invierno':'Autumn / Winter') : s === 'pv' ? (es?'Primavera / Verano':'Spring / Summer') : (es?'Todo el año':'Year-round');
  const volc = polar(rad2r(27), 180);
  const vb = mob ? "62 62 676 676" : "56 40 688 712";
  const hv = hover != null && hover !== selected && !mob ? { p: pts[hover], pos: layout[hover] } : null;
  const selPos = sel ? layout[sel.i] : null;
  const num = (i) => String(i + 1).padStart(2, '0');

  const Card = ({ floating }) => (
    <div className={"dmp-card" + (floating ? " dmp-card--float" : "")} key={sel.i}>
      {floating && <button className="dmp-close" onClick={() => setSelected(null)} aria-label={es ? 'Cerrar' : 'Close'}>×</button>}
      <div className="dmp-top">
        <span className="dmp-badge" style={{background: CAT_COLOR[sel.cat]}}>{num(sel.i)}</span>
        <span className="dmp-ico" style={{color: CAT_COLOR[sel.cat]}}><AttractionIcon cat={sel.cat} size={floating ? 20 : 24}/></span>
        {floating && <span className="dmp-season mono">{seasonLabel(sel.season)}</span>}
      </div>
      {!floating && <span className="dmp-season mono">{seasonLabel(sel.season)}</span>}
      <h4 className="dmp-name">{sel.name}</h4>
      <p className="dmp-desc">{sel.type}</p>
      <div className="dmp-meta">
        <span className="mono">{sel.distance}</span>
        <span className="dmp-dot"/>
        <span className="mono">{sel.time}</span>
      </div>
      <div className="dmp-actions">
        {sel.q && (
          <button className="dmp-btn" onClick={() => onDirections && onDirections(sel)} style={{background: CAT_COLOR[sel.cat]}}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>
            {es ? 'Cómo llegar' : 'Directions'}
          </button>
        )}
        <button className="dmp-btn dmp-btn--ghost" onClick={() => onGo && onGo(sel.i)}>
          {es ? 'Ver en la lista' : 'See in list'}
          <svg width="13" height="13" viewBox="0 0 14 14" fill="none"><path d="M7 2v10m0 0l-4-4m4 4l4-4" stroke="currentColor" strokeWidth="1.6"/></svg>
        </button>
      </div>
    </div>
  );

  return (
    <div className="distmap">
      <div className="distmap-head">
        <div className="eyebrow"><span className="dot"></span>{t.activities.mapLabel}</div>
        <p className="distmap-caption">{t.activities.mapCaption}</p>
      </div>
      <div className="distmap-layout">
        <div className="distmap-canvas">
          <svg viewBox={vb} className="distmap-svg" role="img" aria-label={t.activities.mapLabel} onClick={(e) => { if (e.target === e.currentTarget) setSelected(null); }}>
            <defs>
              <radialGradient id="dm-terrain" cx="50%" cy="50%" r="55%">
                <stop offset="0%" stopColor="var(--bg-3)" stopOpacity="0.55"/>
                <stop offset="100%" stopColor="var(--bg-2)" stopOpacity="0"/>
              </radialGradient>
              <linearGradient id="dm-lake" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="oklch(0.70 0.13 235)" stopOpacity="0.30"/>
                <stop offset="100%" stopColor="oklch(0.70 0.13 235)" stopOpacity="0.12"/>
              </linearGradient>
              <linearGradient id="dm-volc-g" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="oklch(0.95 0.01 250)" stopOpacity="0.9"/>
                <stop offset="26%" stopColor="oklch(0.66 0.17 32)" stopOpacity="0.55"/>
                <stop offset="100%" stopColor="oklch(0.40 0.08 32)" stopOpacity="0.12"/>
              </linearGradient>
              <radialGradient id="dm-volc-glow"><stop offset="0%" stopColor="oklch(0.70 0.19 40)" stopOpacity="0.40"/><stop offset="100%" stopColor="oklch(0.70 0.19 40)" stopOpacity="0"/></radialGradient>
              <clipPath id="dm-clip"><circle cx={cx} cy={cy} r={maxR}/></clipPath>
            </defs>

            <circle cx={cx} cy={cy} r={maxR} fill="url(#dm-terrain)"/>

            {/* Lago Villarrica: arriba y grande */}
            <path d={lakePath} fill="url(#dm-lake)" stroke="oklch(0.70 0.13 235 / 0.55)" strokeWidth="1.4" clipPath="url(#dm-clip)"/>
            {[0,1,2].map(k => (
              <path key={k} d={`M${cx - 90 + k*40} ${cy - 250 + k*22} q 10 -5 20 0 t 20 0`} fill="none" stroke="oklch(0.70 0.13 235 / 0.35)" strokeWidth="1.2" strokeLinecap="round"/>
            ))}
            <text x={cx} y={cy - 282} textAnchor="middle" className="dm-geo-label dm-lake-label">{es ? 'Lago Villarrica' : 'Lake Villarrica'}</text>
            <text x={polar(272, -52).x} y={polar(272, -52).y} textAnchor="middle" className="dm-town-label">Villarrica</text>
            <text x={polar(272, 52).x} y={polar(272, 52).y} textAnchor="middle" className="dm-town-label">Pucón</text>

            {/* Volcán: abajo, en el eje del lago */}
            <g className="dm-volcano" transform={`translate(${volc.x}, ${volc.y})`}>
              <circle r="78" cx="0" cy="10" fill="url(#dm-volc-glow)"/>
              <path d="M-84 58 L-14 -14 L14 -14 L84 58 Z" fill="url(#dm-volc-g)" stroke="oklch(0.72 0.17 35)" strokeWidth="1.8" strokeLinejoin="round"/>
              <path d="M-30 4 l9 6 l8 -5 l9 6 l8 -5 l9 6" fill="none" stroke="oklch(0.95 0.01 250 / 0.7)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M-3 -40 q-8 -10 0 -20 q8 -10 0 -20" fill="none" stroke="oklch(0.80 0.02 250 / 0.45)" strokeWidth="2" strokeLinecap="round"/>
            </g>
            <text x={cx} y={volc.y + 92} textAnchor="middle" className="dm-geo-label dm-volcano-label">{es ? 'Volcán Villarrica' : 'Villarrica Volcano'}</text>

            {/* rumbos por zona */}
            <text x={polar(maxR - 34, 126).x} y={polar(maxR - 34, 126).y} textAnchor="middle" className="dm-zone-label">{es ? 'Caburgua · termas ↗' : 'Caburgua · springs ↗'}</text>

            {/* anillos de distancia */}
            {rings.map((km, i) => {
              const rr = rad2r(km);
                            const lp = polar(rr, 228);
              return (
                <g key={i}>
                  <circle cx={cx} cy={cy} r={rr} fill="none"
                          stroke="var(--ink-3)" strokeWidth="1.2" strokeDasharray="2 7" opacity="0.45"/>
                  <text x={lp.x - 4} y={lp.y + 4} textAnchor="end" className="distmap-ring-label">{km} km</text>
                </g>
              );
            })}
            <circle cx={cx} cy={cy} r={maxR} fill="none" stroke="var(--seasonal)" strokeWidth="2" opacity="0.7"/>
            <text x={polar(maxR, 228).x - 4} y={polar(maxR, 228).y + 4} textAnchor="end" className="distmap-ring-label">{maxKm} km</text>

            {/* puntos */}
            {pts.map((g, i) => {
              const pt = layout[i];
              const on = selected === i;
              const col = CAT_COLOR[g.cat] || 'var(--seasonal)';
              const seasonal = g.season !== 'year';
              return (
                <g key={i} className={"distmap-node" + (on ? " on" : "")}
                   onClick={(e) => { e.stopPropagation(); setSelected(on ? null : i); }}
                   onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}
                   tabIndex="0" role="button" aria-label={g.name}
                   onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelected(on ? null : i); } }}>
                  <line x1={cx} y1={cy} x2={pt.x} y2={pt.y} stroke={on ? col : "var(--line)"} strokeWidth="1" opacity={on ? 0.9 : 0.22}/>
                  <circle cx={pt.x} cy={pt.y} r={dotR + 8} fill="transparent"/>
                  <circle cx={pt.x} cy={pt.y} r={on ? dotROn : dotR} className={"distmap-dot" + (on ? " on" : "")} style={on ? {fill: col, stroke: col} : {stroke: col}} strokeDasharray={seasonal && !on ? '2.5 2.5' : 'none'}/>
                  <text x={pt.x} y={pt.y + numSize * 0.36} textAnchor="middle" className="distmap-num" fontSize={numSize} style={on ? {fill:'#fff'} : null}>{num(i)}</text>
                </g>
              );
            })}

            {/* centro */}
            <circle cx={cx} cy={cy} r="34" className="dm-home-halo"/>
            <circle cx={cx} cy={cy} r="25" className="dm-home-disc"/>
            <g transform={`translate(${cx - 17}, ${cy - 17}) scale(0.17)`} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" className="dm-home-glyph">
              <circle cx="100" cy="100" r="86" strokeWidth="11"/>
              <path d="M56 92 A 44 44 0 0 1 144 92" strokeWidth="13"/>
              <path d="M100 74 V168" strokeWidth="13"/>
              <path d="M100 126 L74 86" strokeWidth="13"/>
              <path d="M100 126 L126 86" strokeWidth="13"/>
            </g>
            <g pointerEvents="none">
              <rect x={cx - 70} y={cy + 40} width="140" height="22" rx="11" className="distmap-center-pill"/>
              <text x={cx} y={cy + 55.5} textAnchor="middle" className="distmap-center-label" style={{fontSize: 12}}>Bosques de Molco</text>
            </g>

            {/* etiqueta flotante (pasar el mouse / elegido) */}
            {[hv, sel ? { p: sel, pos: selPos } : null].filter(Boolean).map(({ p, pos }, k) => {
              const fs = mob ? 19 : 12.5, h = mob ? 38 : 26;
              const max = mob ? 26 : 34;
              const label = p.name.length > max ? p.name.slice(0, max - 2) + '…' : p.name;
              const w = Math.max(70, label.length * fs * 0.57 + (mob ? 30 : 22));
              const right = pos.x < cx;
              let x = right ? pos.x + dotROn + 6 : pos.x - dotROn - 6 - w;
              x = Math.min(Math.max(x, cx - maxR - 20), cx + maxR + 20 - w);
              return (
                <g key={k} pointerEvents="none" className="dm-tip">
                  <rect x={x} y={pos.y - h / 2} width={w} height={h} rx={h / 2} className="dm-tip-bg"/>
                  <text x={x + w / 2} y={pos.y + fs * 0.36} textAnchor="middle" className="dm-tip-text" style={{fontSize: fs}}>{label}</text>
                </g>
              );
            })}
          </svg>
          {mob && sel && <Card floating/>}
          {mob && !sel && <p className="distmap-hint">{es ? 'Toca un número para ver qué es, a cuánto está y cómo llegar.' : 'Tap a number to see what it is, how far, and how to get there.'}</p>}
        </div>

        {!mob && (
          <div className="distmap-panel">
            {sel ? <Card/> : (
              <div className="dmp-empty">
                <div className="dmp-empty-ico">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><circle cx="12" cy="12" r="9"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/><circle cx="12" cy="12" r="2.5" fill="currentColor" stroke="none"/></svg>
                </div>
                <p>{es ? 'Pasa el mouse por un número para ver su nombre. Haz clic para ver a cuánto está y cómo llegar.' : 'Hover a number to see its name. Click to see how far it is and how to get there.'}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function Activities({ t }) {
  const es = t === window.COPY.es;
  const [selected, setSelected] = useState(null);
  const [mapPick, setMapPick] = useState(null);
  const [filter, setFilter] = useState('all');
  const A = t.activities;
  // Misma lista y mismo orden que el radar (actividades.js)
  const list = actividadesFor(es);
  const SEASON = {
    ov: { label: es ? 'Otoño / Invierno' : 'Autumn / Winter', col: 'oklch(0.74 0.09 240)' },
    pv: { label: es ? 'Primavera / Verano' : 'Spring / Summer', col: 'oklch(0.80 0.13 80)' }
  };
  const filters = [
    ['all', es ? 'Todas' : 'All'],
    ['year', A.yearRoundLabel],
    ['ov', SEASON.ov.label],
    ['pv', SEASON.pv.label]
  ];
  const match = (a, f) => f === 'all' || a.season === 'year' || a.season === f;
  const filtered = filter === 'all' ? list : list.filter(a => a.season === filter);
  const STEP = 5;
  const [count, setCount] = useState(STEP);
  const shown = filtered.slice(0, count);
  const scrollToRow = (idx) => {
    const rows = document.querySelectorAll('.actlist .act-row');
    const el = rows[Math.max(0, idx)];
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 140, behavior: 'smooth' });
  };
  const less = (all) => {
    const next = all ? STEP : Math.max(STEP, count - STEP);
    setCount(next);
    setTimeout(() => scrollToRow(next - 1), 30);
  };
  const countFor = (f) => f === 'all' ? list.length : list.filter(a => a.season === f).length;

  const goTo = (i) => {
    setFilter('all');
    setCount(Math.max(STEP, Math.ceil((i + 1) / STEP) * STEP));
    setTimeout(() => {
      const el = document.getElementById('act-' + i);
      if (el) {
        window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 120, behavior: 'smooth' });
        el.classList.add('flash');
        setTimeout(() => el.classList.remove('flash'), 1400);
      }
    }, 80);
  };

  return (
    <section id="activities" className="section activities">
      <div className="container">
        <SectionHeader eyebrow={A.eyebrow} title={A.title} lead={A.lead}/>

        <DistanceMap t={t} selected={selected} setSelected={setSelected} onGo={goTo} onDirections={setMapPick}/>

        <div className="actlist-head">
          <div className="actlist-filters" role="tablist">
            {filters.map(([k, lab]) => (
              <button key={k} role="tab" aria-selected={filter === k} className={"actlist-chip" + (filter === k ? " on" : "")} onClick={() => { setFilter(k); setCount(STEP); }}>
                {(k === 'ov' || k === 'pv') && <span className="actlist-chip-dot" style={{background: SEASON[k].col}}/>}
                {lab}<span className="actlist-chip-n mono">{countFor(k)}</span>
              </button>
            ))}
          </div>
        </div>

        <ol className="actlist">
          {shown.map(a => {
            const col = CAT_COLOR[a.cat] || 'var(--seasonal)';
            const s = SEASON[a.season];
            return (
              <li key={a.i} id={'act-' + a.i} className={"act-row" + (selected === a.i ? " is-highlight" : "")} style={{'--acc': col}}>
                <span className="act-num mono">{String(a.i + 1).padStart(2, '0')}</span>
                <span className="act-ico" style={{color: col}}><AttractionIcon cat={a.cat} size={22}/></span>
                <div className="act-main">
                  <div className="act-name">{a.name}</div>
                  <div className="act-type">{a.type}</div>
                  {s && <span className="act-season" style={{'--sc': s.col}}><span className="act-season-dot"/>{es ? 'Solo ' + s.label.toLowerCase() : s.label + ' only'}</span>}
                </div>
                <div className="act-meta mono"><span>{a.distance}</span><span className="act-meta-t">{a.time}</span></div>
                {a.q && (
                  <button className="act-go" onClick={() => setMapPick(a)} aria-label={es ? "Cómo llegar" : "Directions"}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>
                    <span className="act-go-txt">{es ? "Cómo llegar" : "Directions"}</span>
                  </button>
                )}
              </li>
            );
          })}
        </ol>

        {filtered.length > STEP && (
          <div className="actlist-pager">
            <span className="actlist-count mono">{Math.min(count, filtered.length)} / {filtered.length}</span>
            <div className="actlist-pager-btns">
              {count > STEP && (
                <button className="actlist-less" onClick={() => less(false)}>
                  <svg width="14" height="14" viewBox="0 0 18 18" fill="none"><path d="M4 11l5-5 5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  {es ? 'Cerrar 5' : 'Close 5'}
                </button>
              )}
              {count > STEP * 2 && (
                <button className="actlist-less" onClick={() => less(true)}>{es ? 'Cerrar todo' : 'Close all'}</button>
              )}
              {count < filtered.length && (
                <button className="actlist-more" onClick={() => setCount(count + STEP)}>
                  {es ? `Ver ${Math.min(STEP, filtered.length - count)} más` : `See ${Math.min(STEP, filtered.length - count)} more`}
                  <svg width="14" height="14" viewBox="0 0 18 18" fill="none"><path d="M4 7l5 5 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </button>
              )}
            </div>
          </div>
        )}

        <p className="activities-note">{A.note}</p>
      </div>

      {mapPick && (
        <div className="mappick-overlay" onClick={() => setMapPick(null)}>
          <div className="mappick" onClick={(e) => e.stopPropagation()}>
            <button className="mappick-close" onClick={() => setMapPick(null)} aria-label="Cerrar">×</button>
            <div className="mappick-eyebrow mono">{es ? "Cómo llegar" : "Directions"}</div>
            <div className="mappick-name">{mapPick.name}</div>
            <p className="mappick-sub">{es ? "Abrir en tu app de mapas preferida" : "Open in your preferred maps app"}</p>
            <div className="mappick-apps">
              <a href={"https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(mapPick.q)} target="_blank" rel="noopener" onClick={() => setMapPick(null)}>
                <span className="mappick-app-ico" style={{background:'#1a73e8'}}>G</span>
                Google Maps
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7h10m0 0L8 3m4 4l-4 4" stroke="currentColor" strokeWidth="1.5"/></svg>
              </a>
              <a href={"https://waze.com/ul?q=" + encodeURIComponent(mapPick.q)} target="_blank" rel="noopener" onClick={() => setMapPick(null)}>
                <span className="mappick-app-ico" style={{background:'#33ccff'}}>W</span>
                Waze
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7h10m0 0L8 3m4 4l-4 4" stroke="currentColor" strokeWidth="1.5"/></svg>
              </a>
              <a href={"https://maps.apple.com/?q=" + encodeURIComponent(mapPick.q)} target="_blank" rel="noopener" onClick={() => setMapPick(null)}>
                <span className="mappick-app-ico" style={{background:'#111'}}></span>
                Apple Maps
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7h10m0 0L8 3m4 4l-4 4" stroke="currentColor" strokeWidth="1.5"/></svg>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function Reviews({ t }) {
  const es = t === window.COPY.es;
  const cols = [
    { name: "Lúmin", items: t.reviews.lumin },
    { name: "Longón", items: t.reviews.longon }
  ];
  return (
    <section id="reviews" className="section reviews">
      <div className="container">
        <div className="reviews-header">
          <div>
            <SectionHeader eyebrow={<>{t.reviews.eyebrow}<img className="reviews-eyebrow-badge" src="photos/superhost.png" alt="Superanfitrión" width="22" height="22"/></>} title={t.reviews.title}/>
          </div>
          <div className="reviews-score">
            <div className="airbnb-logo">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C7 2 3 6 3 11c0 1.5.5 3 1.3 4.2l6 10c.4.6 1 1 1.7 1s1.3-.4 1.7-1l6-10A8.9 8.9 0 0 0 21 11c0-5-4-9-9-9zm0 5a4 4 0 1 1 0 8 4 4 0 0 1 0-8z"/></svg>
            </div>
            <div className="score-main">
              <span className="star">★</span>
              <span className="score-num">{t.reviews.rating}</span>
            </div>
            <div className="score-sub mono">{t.reviews.total} {es ? "reseñas · Superanfitrión" : "reviews · Superhost"}</div>
          </div>
        </div>

        <div className="reviews-columns">
          {cols.map((col, ci) => (
            <div key={ci} className="reviews-col">
              <div className="reviews-col-head">
                <span className="reviews-col-name">{col.name}</span>
                <span className="reviews-col-badge mono">★ 5.0 · {col.items.length} {es ? "reseñas" : "reviews"}</span>
              </div>
              <div className="reviews-col-list">
                {col.items.map((r, i) => (
                  <div key={i} className="review-card">
                    <div className="review-stars">★★★★★</div>
                    <p className="review-text">"{r.text}"</p>
                    <div className="review-meta">
                      <div className="review-avatar">{r.name[0]}</div>
                      <div className="review-info">
                        <div className="review-name">{r.name} {r.origin && <span className="review-origin">· {r.origin}</span>}</div>
                        <div className="review-stay mono">{r.stay ? r.stay + ' · ' : ''}{r.date}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ({ t }) {
  const es = t === window.COPY.es;
  const [open, setOpen] = useState(0);
  const [modal, setModal] = useState(null); // 'general' | 'cabins'
  useEffect(() => {
    if (!modal) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => { if (e.key === 'Escape') setModal(null); };
    document.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; document.removeEventListener('keydown', onKey); };
  }, [modal]);
  const cards = [
    { k: 'general', title: t.faq.title, sub: es ? `${t.faq.items.length} preguntas frecuentes` : `${t.faq.items.length} common questions`, ico: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6"/><circle cx="12" cy="17" r=".6" fill="currentColor"/></svg> },
    t.faq.cabins && { k: 'cabins', title: t.faq.cabinsTitle, sub: t.faq.cabins.map(c => c.name).join(' · '), ico: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"><path d="M3 11l6-5 6 5v9H3z"/><path d="M13 9.5l4-3.5 4 3.5V20h-6"/><path d="M7 20v-4h4v4"/></svg> }
  ].filter(Boolean);
  const active = cards.find(c => c.k === modal);
  return (
    <section className="section faq">
      <div className="container">
        <SectionHeader eyebrow={t.faq.eyebrow} title={es ? "Preguntas frecuentes" : "Questions"}/>
        <div className="faqcards">
          {cards.map(c => (
            <button key={c.k} className="faqcard" onClick={() => setModal(c.k)}>
              <span className="faqcard-ico">{c.ico}</span>
              <span className="faqcard-txt"><span className="faqcard-title">{c.title}</span><span className="faqcard-sub">{c.sub}</span></span>
              <span className="faqcard-arrow"><svg width="18" height="18" viewBox="0 0 14 14" fill="none"><path d="M2 7h10m0 0L8 3m4 4l-4 4" stroke="currentColor" strokeWidth="1.5"/></svg></span>
            </button>
          ))}
        </div>
        <div className="faq-aside faq-aside--row">
          <p>{es ? "¿No encuentras tu pregunta? Escríbenos directamente." : "Can't find your question? Write us directly."}</p>
          <a href="#contact" className="arrow-link">
            {es ? "Conversemos" : "Let’s talk"}
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7h10m0 0L8 3m4 4l-4 4" stroke="currentColor" strokeWidth="1.5"/></svg>
          </a>
        </div>
      </div>

      {active && (
        <div className="faqmodal-overlay" onClick={() => setModal(null)}>
          <div className="faqmodal" role="dialog" aria-modal="true" aria-label={active.title} onClick={(e) => e.stopPropagation()}>
            <div className="faqmodal-bar">
              <button className="faqmodal-back" onClick={() => setModal(null)}>
                <svg width="16" height="16" viewBox="0 0 14 14" fill="none"><path d="M12 7H2m0 0l4-4M2 7l4 4" stroke="currentColor" strokeWidth="1.6"/></svg>
                {es ? "Volver" : "Back"}
              </button>
              <div className="faqmodal-title">{active.title}</div>
              <button className="faqmodal-x" onClick={() => setModal(null)} aria-label={es ? "Cerrar" : "Close"}>×</button>
            </div>
            <div className="faqmodal-body">
              {modal === 'general' && (
                <div className="faq-list">
                  {t.faq.items.map((item, i) => (
                    <div key={i} className={"faq-item " + (open === i ? "open" : "")}>
                      <button className="faq-q" onClick={() => setOpen(open === i ? -1 : i)}>
                        <span className="faq-num mono">{String(i+1).padStart(2,'0')}</span>
                        <span className="faq-q-text">{item.q}</span>
                        <span className="faq-icon">{open === i ? '−' : '+'}</span>
                      </button>
                      <div className="faq-a"><p>{item.a}</p></div>
                    </div>
                  ))}
                </div>
              )}
              {modal === 'cabins' && (
                <div className="faq-cabins-grid">
                  {t.faq.cabins.map((c, ci) => (
                    <div key={ci} className="faq-cabin-col">
                      <div className="faq-cabin-name">{c.name}</div>
                      <div className="faq-cabin-items">
                        {c.items.map((it, ii) => (
                          <div key={ii} className="faq-cabin-item">
                            <div className="faq-cabin-q">{it.q}</div>
                            <p className="faq-cabin-a">{it.a}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
              <button className="faqmodal-back faqmodal-back--end" onClick={() => setModal(null)}>
                <svg width="16" height="16" viewBox="0 0 14 14" fill="none"><path d="M12 7H2m0 0l4-4M2 7l4 4" stroke="currentColor" strokeWidth="1.6"/></svg>
                {es ? "Volver" : "Back"}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function Contact({ t }) {
  const es = t === window.COPY.es;
  const waMsg = encodeURIComponent(es ? "Hola, me gustaría consultar por las cabañas de Bosques de Molco." : "Hi, I'd like to ask about the Bosques de Molco cabins.");
  const waLink = "https://wa.me/56992751400?text=" + waMsg;

  return (
    <section id="contact" className="section contact">
      <div className="container contact-inner">
        <div className="contact-left">
          <div className="eyebrow"><span className="dot"/>{t.contact.eyebrow}</div>
          <h2 className="contact-title">{t.contact.title}</h2>
          <p className="contact-lead">{t.contact.lead}</p>

          <div className="contact-airbnb">
            <div className="airbnb-head">
              <div className="airbnb-avatar"><img src="photos/superhost.png" alt="Superanfitrión Airbnb" width="40" height="40"/></div>
              <div>
                <div className="airbnb-name">{t.contact.superhost}</div>
                <div className="mono airbnb-sub">{t.contact.reviews78}</div>
              </div>
              <div className="superhost-badge">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor"><path d="M6 0l1.4 3.7L11 4l-2.7 2.5.7 3.5L6 8.4 3 10l.7-3.5L1 4l3.6-.3L6 0z"/></svg>
              </div>
            </div>
            <div className="airbnb-body">
              <p className="mono">{t.contact.or}</p>
              <div className="airbnb-books">
                <a href={t.cabins.lumin.airbnbUrl} target="_blank" rel="noopener" className="airbnb-book-btn">
                  Lúmin
                  <svg width="13" height="13" viewBox="0 0 14 14" fill="none"><path d="M2 7h10m0 0L8 3m4 4l-4 4" stroke="currentColor" strokeWidth="1.5"/></svg>
                </a>
                <a href={t.cabins.longon.airbnbUrl} target="_blank" rel="noopener" className="airbnb-book-btn">
                  Longón
                  <svg width="13" height="13" viewBox="0 0 14 14" fill="none"><path d="M2 7h10m0 0L8 3m4 4l-4 4" stroke="currentColor" strokeWidth="1.5"/></svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-right">
          <a href={waLink} target="_blank" rel="noopener" className="contact-wa">
            <div className="contact-wa-ico">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.7 4.8-1.3A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-4.1 14.9l-.3-.2-2.8.7.8-2.7-.2-.3A8 8 0 0 1 12 4zm-2.7 3.6c-.2 0-.5 0-.7.4-.2.4-.9 1-.9 2.3 0 1.4 1 2.7 1.1 2.9.1.2 1.9 3 4.7 4.1 2.3.9 2.8.7 3.3.7.5 0 1.6-.7 1.9-1.3.2-.6.2-1.2.2-1.3-.1-.1-.3-.2-.6-.4-.3-.1-1.6-.8-1.9-.9-.2-.1-.4-.1-.6.1-.2.3-.7.9-.8 1-.2.2-.3.2-.6.1-.3-.2-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2.1-.4 0-.5 0-.2-.6-1.5-.8-2-.2-.5-.4-.4-.6-.4z"/></svg>
            </div>
            <div className="contact-wa-txt">
              <div className="contact-wa-label">{t.contact.whatsappCta}</div>
            </div>
            <svg className="contact-wa-arrow" width="16" height="16" viewBox="0 0 14 14" fill="none"><path d="M2 7h10m0 0L8 3m4 4l-4 4" stroke="currentColor" strokeWidth="1.6"/></svg>
          </a>

          <div className="contact-channels">
            <a href="mailto:bosquesdemolco@gmail.com" className="channel">
              <div className="channel-icon">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M2 5l7 5 7-5M2 5v9h14V5M2 5h14" stroke="currentColor" strokeWidth="1.3"/></svg>
              </div>
              <div>
                <div className="mono eyebrow">{es ? "Correo" : "Email"}</div>
                <div>bosquesdemolco@gmail.com</div>
              </div>
            </a>
            <a href="https://www.instagram.com/bosquesdemolco/" target="_blank" rel="noopener" className="channel">
              <div className="channel-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
              </div>
              <div>
                <div className="mono eyebrow">Instagram</div>
                <div>@bosquesdemolco</div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer({ t }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-seal">
          <svg viewBox="0 0 300 300" width="170" height="170" role="img" aria-label="Bosques de Molco">
            <defs><path id="arco-sello" d="M46 150 A 104 104 0 0 1 254 150" fill="none"/></defs>
            <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="150" cy="150" r="86" strokeWidth="8"/>
              <path d="M106 142 A 44 44 0 0 1 194 142" strokeWidth="10"/>
              <path d="M150 124 V218" strokeWidth="10"/>
              <path d="M150 176 L124 136" strokeWidth="10"/>
              <path d="M150 176 L176 136" strokeWidth="10"/>
            </g>
            <text className="footer-seal-arc" fill="currentColor"><textPath href="#arco-sello" startOffset="50%" textAnchor="middle">BOSQUES DE MOLCO</textPath></text>
            <text className="footer-seal-sub" x="150" y="268" fill="currentColor" textAnchor="middle">VILLARRICA · MOLCO ALTO · PUCÓN</text>
          </svg>
        </div>
      </div>
      <div className="container footer-inner">
        <div className="footer-brand">
          <div className="footer-name">{t.footer.brand}</div>
          <p className="footer-tagline">{t.footer.tagline}</p>
          <p className="footer-location">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>
            {t.footer.location}
          </p>
          <a href="https://www.instagram.com/bosquesdemolco/" target="_blank" rel="noopener" className="footer-ig">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
            @bosquesdemolco
          </a>
        </div>
        <div className="footer-cols">
          {t.footer.cols.map((c, i) => (
            <div key={i} className="footer-col">
              <div className="mono eyebrow">{c.title}</div>
              <ul>{c.items.map((it, j) => (
                <li key={j}>
                  <a href={it.href} target={it.ext ? "_blank" : undefined} rel={it.ext ? "noopener" : undefined}>{it.label}</a>
                </li>
              ))}</ul>
            </div>
          ))}
        </div>
      </div>
      <div className="footer-bottom container">
        <div className="mono">{t.footer.copyright}</div>
        <div className="mono footer-coord">−39.316° · −71.878°</div>
      </div>
    </footer>
  );
}

Object.assign(window, { Activities, Reviews, FAQ, Contact, Footer });
