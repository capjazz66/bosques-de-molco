// Activities, Reviews, FAQ, Contact, Footer

// Categorías, colores y símbolos para los 10 atractivos de "Todo el año"
const ACT_CATS = ['water','town','town','volcano','forest','waterfall','mountain','hotspring'];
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
  walk:      'oklch(0.70 0.12 140)'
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
    case 'horse': return <svg {...p}><path d="M4 20c0-5 3-8 7-8 1.5 0 2-1 2-2.5L15 6l4 1-1 3c2 1 2 4 2 6"/><path d="M4 20h4M16 20h4"/><path d="M15 6l1-2"/></svg>;
    default: return <svg {...p}><circle cx="12" cy="12" r="8"/></svg>;
  }
}

function DistanceMap({ t, selected, setSelected, onGo }) {
  const es = t === window.COPY.es;
  // Puntos del radar: las 21 actividades, mismo orden que la lista.
  // km = distancia media para ubicar en el radar; ang = rumbo aprox (0=N, horario)
  const pts = [
    { name: es?'Lago Villarrica · Playa Linda':'Lake Villarrica · Playa Linda', type: es?'Playa, caminata, atardecer':'Beach, walks, sunset', distance:'5–6 km', time:'8–12 min', km:6,  ang:12,  cat:'water',     season:'year' },
    { name:'Pucón', type: es?'Gastronomía, cafés, comercio':'Dining, cafés, shops', distance:'12–13 km', time:'15–20 min', km:16, ang:48,  cat:'town',      season:'year' },
    { name:'Villarrica', type: es?'Costanera, feria, restaurantes':'Waterfront, market, dining', distance:'12–14 km', time:'15–20 min', km:13, ang:305, cat:'town',      season:'year' },
    { name: es?'Volcán Villarrica':'Villarrica Volcano', type: es?'Miradores, nieve, caminatas':'Lookouts, snow, hikes', distance:'25–30 km', time:'35–50 min', km:27, ang:122, cat:'volcano',   season:'year' },
    { name:'P. N. Villarrica', type: es?'Senderos, bosque, miradores':'Trails, forest, lookouts', distance:'20–30 km', time:'30–50 min', km:24, ang:142, cat:'forest',    season:'year' },
    { name:'Ojos del Caburgua', type: es?'Cascadas, pasarelas, familia':'Waterfalls, walkways, family', distance:'30–35 km', time:'40–50 min', km:31, ang:50,  cat:'waterfall', season:'year' },
    { name:'P. N. Huerquehue', type: es?'Trekking, lagunas, araucarias':'Trekking, lagoons, araucarias', distance:'40–45 km', time:'55–70 min', km:43, ang:41,  cat:'mountain',   season:'year' },
    { name:'Parque Termal Botánico', type: es?'Termas entre bosque nativo':'Hot springs among native forest', distance:'28–32 km', time:'35–45 min', km:34, ang:81,  cat:'hotspring',  season:'year' },
    // temporada
    { name: es?'Termas Geométricas':'Geometric Hot Springs', type: es?'Termas entre bosque y pasarelas':'Springs among forest walkways', distance:'75–85 km', time:'1h 30–1h 50', km:57, ang:150, cat:'hotspring', season:'ov' },
    { name: es?'Salto El Claro':'Salto El Claro', type: es?'Caminata corta, cascada':'Short walk, waterfall', distance:'25–30 km', time:'35–45 min', km:26, ang:70, cat:'waterfall', season:'pv' },
    { name: es?'Lago Caburgua · Playa Blanca':'Lake Caburgua · Playa Blanca', type: es?'Playa, baño, picnic':'Beach, swim, picnic', distance:'42–45 km', time:'55–70 min', km:52, ang:31, cat:'water', season:'pv' },
    { name: es?'Río Trancura · rafting':'Trancura River · rafting', type: es?'Aventura, adrenalina, grupos':'Adventure, adrenaline, groups', distance:'25–35 km', time:'35–50 min', km:38, ang:61, cat:'water', season:'pv' },
    { name: es?'Santuario El Cañi':'El Cañi Sanctuary', type: es?'Trekking exigente, bosque antiguo':'Hard trek, ancient forest', distance:'35–45 km', time:'50–65 min', km:47, ang:90, cat:'mountain', season:'pv' },
    { name: es?'Nieve en el Volcán Villarrica':'Snow on Villarrica Volcano', type: es?'Paseo escénico, nieve, ski':'Scenic trip, snow, ski', distance:'25–30 km', time:'40–50 min', km:35, ang:108, cat:'volcano', season:'ov' },
    { name: es?'Termas Huife · Los Pozones':'Huife · Los Pozones Springs', type: es?'Baños calientes al aire libre':'Open-air hot baths', distance:'50–60 km', time:'1h 10m', km:45, ang:71, cat:'hotspring', season:'ov' },
    { name: es?'Kayak, SUP o vela · Lago Villarrica':'Kayak, SUP or sailing · Lake', type: es?'Agua, atardecer, paseo familiar':'Water, sunset, family outing', distance:'5–6 km', time:'8–12 min', km:15, ang:345, cat:'water', season:'pv' },
    { name: es?'Ascenso guiado al Volcán Villarrica':'Guided Villarrica Volcano ascent', type: es?'Aventura icónica con guía':'Iconic guided adventure', distance:'25–30 km', time:'35–50 min', km:41, ang:137, cat:'volcano', season:'pv' },
    { name: es?'Bicicleta por rutas rurales de Molco':'Cycling Molco rural routes', type: es?'Paseo deportivo, caminos tranquilos':'Sport ride, quiet roads', distance: es?'Desde el sector':'From the area', time:'—', km:2, ang:270, cat:'bike', season:'pv' },
    { name: es?'Bosque bajo lluvia en Molco Alto':'Rainy forest in Molco Alto', type: es?'Fuego, lectura, desconexión':'Fire, reading, unplugging', distance: es?'En el lugar':'On site', time:'—', km:2, ang:205, cat:'forest', season:'ov' },
    { name: es?'Miradores del lago y volcán':'Lake & volcano lookouts', type: es?'Niebla, cielos dramáticos, fotos':'Fog, dramatic skies, photos', distance:'10–45 min', time: es?'Según ruta':'By route', km:21, ang:328, cat:'mountain', season:'year' },
    { name: es?'Caminatas por el bosque en Molco Alto':'Forest walks in Molco Alto', type: es?'Caminos rurales, bosque, ritmo lento':'Rural roads, forest, slow pace', distance: es?'Desde el predio':'From the property', time:'—', km:2, ang:235, cat:'walk', season:'year' }
  ];
  const cx = 400, cy = 300;
  const maxKm = 60, maxR = 265, rMin = 46;
  // escala raíz: abre el centro, donde se concentran los lugares cercanos
  const rad2r = (km) => rMin + (maxR - rMin) * Math.sqrt(Math.min(Math.max(km, 0), maxKm) / maxKm);
  const rings = [5, 15, 30, 60];
  const [mob, setMob] = useState(() => window.matchMedia('(max-width: 760px)').matches);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 760px)');
    const on = (e) => setMob(e.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  const dotR = mob ? 19 : 15, dotROn = mob ? 22 : 19, numSize = mob ? 15 : 12;
  const pos = (km, ang) => {
    const r = rad2r(km);
    const rad = (ang - 90) * Math.PI / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad), r };
  };
  const sel = selected != null ? { ...pts[selected], i: selected } : null;
  const seasonLabel = (s) => s === 'ov' ? (es?'Otoño / Invierno':'Autumn / Winter') : s === 'pv' ? (es?'Primavera / Verano':'Spring / Summer') : (es?'Todo el año':'Year-round');

  const goToActivity = () => {
    if (onGo && sel) onGo(sel.i);
  };

  return (
    <div className="distmap">
      <div className="distmap-head">
        <div className="eyebrow"><span className="dot"></span>{t.activities.mapLabel}</div>
        <p className="distmap-caption">{t.activities.mapCaption}</p>
      </div>
      <div className="distmap-layout">
        <div className="distmap-canvas">
          <svg viewBox={mob ? "112 12 576 576" : "96 8 612 584"} className="distmap-svg" role="img" aria-label={t.activities.mapLabel}>
            <defs>
              <radialGradient id="dm-terrain" cx="50%" cy="46%" r="55%">
                <stop offset="0%" stopColor="var(--bg-3)" stopOpacity="0.5"/>
                <stop offset="100%" stopColor="var(--bg-2)" stopOpacity="0"/>
              </radialGradient>
            </defs>

            {/* base cartográfica esquemática (orientada: norte arriba) */}
            <circle cx={cx} cy={cy} r={maxR} fill="url(#dm-terrain)"/>
            {/* Lago Villarrica al norte */}
            <path d="M300 118 Q360 92 432 104 Q512 114 560 96 Q582 58 520 40 Q430 22 338 44 Q286 62 300 118 Z"
                  fill="oklch(0.70 0.13 235 / 0.13)" stroke="oklch(0.70 0.13 235 / 0.45)" strokeWidth="1.2"/>
            <text x="356" y="82" className="dm-geo-label" fill="oklch(0.70 0.10 235)">{es ? 'Lago Villarrica' : 'Lake Villarrica'}</text>
            {/* Volcán al sureste */}
            {(() => { const v = pos(27, 122); return (
              <g className="dm-volcano" transform={`translate(${v.x}, ${v.y})`}>
                <defs>
                  <linearGradient id="dm-volc-g" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.95 0.01 250)" stopOpacity="0.9"/>
                    <stop offset="28%" stopColor="oklch(0.66 0.17 32)" stopOpacity="0.55"/>
                    <stop offset="100%" stopColor="oklch(0.40 0.08 32)" stopOpacity="0.15"/>
                  </linearGradient>
                  <radialGradient id="dm-volc-glow"><stop offset="0%" stopColor="oklch(0.70 0.19 40)" stopOpacity="0.45"/><stop offset="100%" stopColor="oklch(0.70 0.19 40)" stopOpacity="0"/></radialGradient>
                </defs>
                <circle r="58" cx="0" cy="18" fill="url(#dm-volc-glow)"/>
                <path d="M-62 46 L-10 -4 L10 -4 L62 46 Z" fill="url(#dm-volc-g)" stroke="oklch(0.72 0.17 35)" strokeWidth="1.8" strokeLinejoin="round"/>
                <path d="M-22 8 l7 5 l6 -4 l7 5 l6 -4 l7 5" fill="none" stroke="oklch(0.95 0.01 250 / 0.7)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M-4 -26 q-7 -9 0 -18 q7 -9 0 -18" fill="none" stroke="oklch(0.80 0.02 250 / 0.45)" strokeWidth="2" strokeLinecap="round"/>
                <text x="30" y="64" className="dm-geo-label dm-volcano-label" textAnchor="start">{mob ? (es ? 'Volcán' : 'Volcano') : (es ? 'Volcán Villarrica' : 'Villarrica Volcano')}</text>
              </g>
            ); })()}
            {/* estero hacia el norte / lago */}
            <path d="M400 300 Q416 210 428 116" fill="none" stroke="oklch(0.70 0.13 235 / 0.25)" strokeWidth="1.2" strokeDasharray="2 4"/>

            {/* ejes radar (cruz N-S / E-O) */}
            <line x1={cx} y1={cy - maxR} x2={cx} y2={cy + maxR} stroke="var(--line)" strokeWidth="1" opacity="0.5"/>
            <line x1={cx - maxR} y1={cy} x2={cx + maxR} y2={cy} stroke="var(--line)" strokeWidth="1" opacity="0.5"/>

            {/* anillos */}
            {rings.map((km, i) => {
              const rr = rad2r(km);
              const rad = (18 - 90) * Math.PI / 180;
              const lx = cx + rr * Math.cos(rad), ly = cy + rr * Math.sin(rad);
              const outer = i === rings.length - 1;
              return (
                <g key={i}>
                  <circle cx={cx} cy={cy} r={rr} fill="none"
                          stroke={outer ? "var(--seasonal)" : "var(--ink-3)"}
                          strokeWidth={outer ? 2 : 1.4}
                          strokeDasharray={outer ? "none" : "2 7"}
                          opacity={outer ? 0.7 : 0.55}/>
                  {km !== 5 && <text x={lx + 5} y={ly - 5} textAnchor="start" className="distmap-ring-label">{km} km</text>}
                </g>
              );
            })}
            {/* rosa de los vientos */}
            <g transform={mob ? "translate(645, 50) scale(0.75)" : "translate(662, 62)"} className="distmap-compass">
              <circle r="30" className="dm-compass-ring"/>
              <path d="M0 -26 L6 0 L0 8 L-6 0 Z" className="dm-compass-n"/>
              <path d="M0 26 L6 0 L0 -8 L-6 0 Z" className="dm-compass-s"/>
              <path d="M26 0 L0 6 L-8 0 L0 -6 Z" className="dm-compass-e"/>
              <path d="M-26 0 L0 6 L8 0 L0 -6 Z" className="dm-compass-e"/>
              <text y="-32" textAnchor="middle" className="dm-compass-lab dm-compass-lab-n">N</text>
              <text y="44" textAnchor="middle" className="dm-compass-lab">{es ? 'S' : 'S'}</text>
              <text x="40" y="4" textAnchor="middle" className="dm-compass-lab">E</text>
              <text x="-40" y="4" textAnchor="middle" className="dm-compass-lab">{es ? 'O' : 'W'}</text>
            </g>
            {/* ejes */}
            {[['N',0],['E',90],['S',180],['O',270]].map(([lab, ang], i) => {
              const r = maxR;
              const rad = (ang - 90) * Math.PI / 180;
              const x = cx + r * Math.cos(rad), y = cy + r * Math.sin(rad);
              return <text key={i} x={x} y={y + (ang===0?-10:ang===180?18:5)} textAnchor="middle" className="distmap-axis">{lab === 'O' ? (es ? 'O' : 'W') : lab}</text>;
            })}
            {/* puntos */}
            {pts.map((g, i) => {
              const pt = pos(g.km, g.ang);
              const on = selected === i;
              const col = CAT_COLOR[g.cat];
              const seasonal = g.season !== 'year';
              return (
                <g key={i} className="distmap-node" onClick={() => setSelected(on ? null : i)} style={{cursor:'pointer'}}>
                  <line x1={cx} y1={cy} x2={pt.x} y2={pt.y} stroke={on ? col : "var(--line)"} strokeWidth="1" opacity={on ? 0.9 : 0.3}/>
                  <circle cx={pt.x} cy={pt.y} r={on ? dotROn : dotR} className={"distmap-dot" + (on ? " on" : "")} style={on ? {fill: col, stroke: col} : {stroke: col}} strokeDasharray={seasonal && !on ? '2.5 2.5' : 'none'}/>
                  <text x={pt.x} y={pt.y + numSize * 0.36} textAnchor="middle" className="distmap-num" fontSize={numSize} style={on ? {fill:'#fff'} : null}>{String(i+1).padStart(2,'0')}</text>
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
            <g>
              <line x1={cx} y1={cy - 25} x2={cx} y2={cy - 40} stroke="var(--seasonal)" strokeWidth="2" strokeLinecap="round"/>
              <rect x={cx - 74} y={cy - 64} width="148" height="24" rx="12" className="distmap-center-pill"/>
              <text x={cx} y={cy - 47.5} textAnchor="middle" className="distmap-center-label" style={{fontSize: 12.5}}>Bosques de Molco</text>
            </g>
          </svg>
        </div>

        <div className="distmap-panel">
          {sel ? (
            <div className="dmp-card" key={sel.i}>
              <div className="dmp-top">
                <span className="dmp-badge" style={{background: CAT_COLOR[sel.cat]}}>{String(sel.i+1).padStart(2,'0')}</span>
                <span className="dmp-ico" style={{color: CAT_COLOR[sel.cat]}}><AttractionIcon cat={sel.cat} size={24}/></span>
              </div>
              <span className="dmp-season mono">{seasonLabel(sel.season)}</span>
              <h4 className="dmp-name">{sel.name}</h4>
              <p className="dmp-desc">{sel.type}</p>
              <div className="dmp-meta">
                <span className="mono">{sel.distance}</span>
                <span className="dmp-dot"/>
                <span className="mono">{sel.time}</span>
              </div>
              <button className="dmp-btn" onClick={goToActivity} style={{background: CAT_COLOR[sel.cat]}}>
                {es ? 'Ver en actividades' : 'See in activities'}
                <svg width="13" height="13" viewBox="0 0 14 14" fill="none"><path d="M7 2v10m0 0l-4-4m4 4l4-4" stroke="currentColor" strokeWidth="1.6"/></svg>
              </button>
            </div>
          ) : (
            <div className="dmp-empty">
              <div className="dmp-empty-ico">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><circle cx="12" cy="12" r="9"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/><circle cx="12" cy="12" r="2.5" fill="currentColor" stroke="none"/></svg>
              </div>
              <p>{es ? 'Toca un número en el radar para ver el atractivo, su distancia y saltar a la lista.' : 'Tap a number on the radar to see the spot, its distance and jump to the list.'}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Activities({ t }) {
  const es = t === window.COPY.es;
  const [selected, setSelected] = useState(null);
  const [mapPick, setMapPick] = useState(null);
  const [filter, setFilter] = useState('all');
  const A = t.activities, ov = A.seasons.ov.items, pv = A.seasons.pv.items;
  // Orden 1–13 coincide con los números del radar
  const list = [
    ...A.items.map((a, i) => ({ ...a, cat: ACT_CATS[i], season: 'year' })),
    { ...ov[1], cat: 'hotspring', season: 'ov' },
    { ...pv[8], cat: 'waterfall', season: 'pv' },
    { ...pv[3], cat: 'water', season: 'pv' },
    { ...pv[2], cat: 'water', season: 'pv' },
    { ...pv[5], cat: 'mountain', season: 'pv' },
    { ...ov[0], cat: 'volcano', season: 'ov' },
    { ...ov[2], cat: 'hotspring', season: 'ov' },
    { ...pv[0], cat: 'water', season: 'pv' },
    { ...pv[1], cat: 'volcano', season: 'pv' },
    { ...pv[6], cat: 'bike', season: 'pv' },
    { ...ov[3], cat: 'forest', season: 'ov' },
    { ...ov[5], cat: 'mountain', season: 'year' },
    { ...ov[6], cat: 'walk', season: 'year' }
  ].map((a, i) => ({ ...a, i }));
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

        <DistanceMap t={t} selected={selected} setSelected={setSelected} onGo={goTo}/>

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
