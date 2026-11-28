// Cabañas — 3 layouts: grid, scroll, mosaic
function Cabins({ t, layout }) {
  const cabins = [
    { key: 'lumin', data: t.cabins.lumin, images: [
      'photos/lumin-exterior.jpg',
      'photos/lumin-terraza.jpg',
      'photos/lumin-living.jpg',
      'photos/lumin-interior.jpg',
      'photos/lumin-cocina.jpg',
      'photos/lumin-bano.jpg'
    ]},
    { key: 'longon', data: t.cabins.longon, images: [
      'photos/longon-exterior.jpg',
      'photos/longon-living.jpg',
      'photos/longon-sillon.jpg',
      'photos/longon-cocina.jpg',
      'photos/longon-dormitorio.jpg',
      'photos/longon-cama.jpg'
    ]}
  ];

  return (
    <section id="cabins" className="section cabins">
      <div className="container">
        <SectionHeader eyebrow={t.cabins.eyebrow} title={t.cabins.title} lead={t.cabins.lead} />
      </div>

      {layout === 'grid' && <CabinsGrid t={t} cabins={cabins} />}
      {layout === 'scroll' && <CabinsScroll t={t} cabins={cabins} />}
      {layout === 'mosaic' && <CabinsMosaic t={t} cabins={cabins} />}
    </section>
  );
}

function SectionHeader({ eyebrow, title, lead, align = 'left' }) {
  return (
    <div className={"section-header " + align}>
      <div className="eyebrow">
        <span className="dot"/><span>{eyebrow}</span>
      </div>
      <h2 className="section-title">{title}</h2>
      {lead && <p className="section-lead">{lead}</p>}
    </div>
  );
}

function CabinCard({ cabin, t, variant = 'full' }) {
  const { data, key, images } = cabin;
  const num = key === 'lumin' ? '01' : '02';
  const [mainIdx, setMainIdx] = useState(0);
  const [lb, setLb] = useState(false);
  const es = t === window.COPY.es;

  return (
    <article className={"cabin-card cabin-" + variant}>
      <div className="cabin-media">
        <button className="cabin-main-img" onClick={() => setLb(true)} aria-label={es ? "Ampliar foto" : "Zoom photo"}>
          <img src={images[mainIdx]} alt={data.name} loading="lazy" decoding="async"/>
          <span className="cabin-main-count mono">{mainIdx + 1} / {images.length}</span>
          <span className="cabin-main-zoom">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5L14 14M5 7h4M7 5v4"/></svg>
          </span>
        </button>
        {variant === 'full' && (
          <div className="cabin-thumbs">
            {images.map((img, i) => (
              <button key={i} className={"cabin-thumb " + (mainIdx === i ? "active" : "")} onClick={() => setMainIdx(i)} aria-label={(es?"Foto ":"Photo ") + (i+1)}>
                <img src={img} alt="" loading="lazy" decoding="async"/>
              </button>
            ))}
          </div>
        )}
        <div className="cabin-badge">
          <span className="mono">{num}</span>
        </div>
        <div className="cabin-superhost">
          <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor"><path d="M5 0l1.2 3.2 3.3.3-2.5 2.2.8 3.3L5 7.2 2.2 9l.8-3.3L.5 3.5l3.3-.3L5 0z"/></svg>
          <span>{es ? "Superanfitrión" : "Superhost"}</span>
        </div>
      </div>

      <div className="cabin-body">
        <div className="cabin-header">
          <div>
            <div className="eyebrow">{data.tagline}</div>
            <h3 className="cabin-name">{data.name}</h3>
          </div>
          <div className="cabin-rating">
            <div className="rating-star">★</div>
            <div className="rating-num">{data.rating}</div>
            <div className="rating-reviews mono">{data.reviews} {t === window.COPY.es ? "reseñas" : "reviews"}</div>
          </div>
        </div>

        <p className="cabin-desc">{data.description}</p>

        <div className="cabin-specs">
          <div className="spec">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="5" r="2.5" stroke="currentColor" strokeWidth="1.2"/><path d="M2 13c0-3 2.5-5 5-5s5 2 5 5" stroke="currentColor" strokeWidth="1.2"/></svg>
            <span>{data.capacity}</span>
          </div>
          <div className="spec">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><rect x="1.5" y="1.5" width="11" height="11" stroke="currentColor" strokeWidth="1.2"/><path d="M1.5 5h11M5 1.5v11" stroke="currentColor" strokeWidth="1.2"/></svg>
            <span>{data.size}</span>
          </div>
        </div>

        <ul className="cabin-features">
          {data.features.map((f, i) => (
            <li key={i}>
              <span className="feature-bullet">—</span>
              <span>{f}</span>
            </li>
          ))}
        </ul>

        <div className="cabin-footer">
          <a href={data.airbnbUrl} target="_blank" rel="noopener" className="btn btn-airbnb btn-full">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C7 2 3 6 3 11c0 1.5.5 3 1.3 4.2l6 10c.4.6 1 1 1.7 1s1.3-.4 1.7-1l6-10A8.9 8.9 0 0 0 21 11c0-5-4-9-9-9zm0 5a4 4 0 1 1 0 8 4 4 0 0 1 0-8z"/></svg>
            {es ? "Ver en Airbnb" : "View on Airbnb"}
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7h10m0 0L8 3m4 4l-4 4" stroke="currentColor" strokeWidth="1.5"/></svg>
          </a>
        </div>
      </div>

      {lb && (
        <Lightbox
          images={images}
          idx={mainIdx}
          name={data.name}
          onClose={() => setLb(false)}
          onNav={(i) => setMainIdx(i)}
        />
      )}
    </article>
  );
}

function CabinsGrid({ t, cabins }) {
  return (
    <div className="container">
      <div className="cabins-grid">
        {cabins.map(c => <CabinCard key={c.key} cabin={c} t={t} variant="full"/>)}
      </div>
    </div>
  );
}

function Lightbox({ images, idx, name, onClose, onNav }) {
  const prev = () => onNav((idx - 1 + images.length) % images.length);
  const next = () => onNav((idx + 1) % images.length);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') next();
      else if (e.key === 'ArrowLeft') prev();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [idx]);

  return (
    <div className="lightbox" onClick={onClose}>
      <button className="lightbox-close" onClick={onClose} aria-label="Cerrar">×</button>
      <button className="lightbox-nav prev" onClick={(e) => { e.stopPropagation(); prev(); }} aria-label="Anterior">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M15 5l-7 7 7 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </button>
      <div className="lightbox-stage" onClick={(e) => e.stopPropagation()}>
        <img src={images[idx]} alt={name}/>
        <div className="lightbox-caption mono">{name} · {idx + 1} / {images.length}</div>
      </div>
      <button className="lightbox-nav next" onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Siguiente">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </button>
    </div>
  );
}

function CabinsScroll({ t, cabins }) {
  const scrollRef = useRef();
  return (
    <div className="cabins-scroll-wrap">
      <div className="cabins-scroll" ref={scrollRef}>
        {cabins.map(c => (
          <div key={c.key} className="cabins-scroll-item">
            <CabinCard cabin={c} t={t} variant="scroll"/>
          </div>
        ))}
        <div className="cabins-scroll-end">
          <div className="end-circle">
            <span className="mono">{t === window.COPY.es ? "Ver mapa" : "See map"}</span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M4 12h16m0 0l-6-6m6 6l-6 6" stroke="currentColor" strokeWidth="1.3"/></svg>
          </div>
        </div>
      </div>
      <div className="scroll-hint container mono">
        <span>{t === window.COPY.es ? "Desliza →" : "Scroll →"}</span>
      </div>
    </div>
  );
}

function CabinsMosaic({ t, cabins }) {
  return (
    <div className="container">
      <div className="cabins-mosaic">
        {cabins.map((c, idx) => {
          const { data, key, images } = c;
          const num = key === 'lumin' ? '01' : '02';
          return (
            <div key={c.key} className={"mosaic-item mosaic-" + key}>
              <div className="mosaic-main">
                <img src={images[0]} alt={data.name} style={{width:'100%', height:'100%', objectFit:'cover'}}/>
                <div className="mosaic-num">{num}</div>
              </div>
              <div className="mosaic-small mosaic-small-1">
                <img src={images[1]} alt="" style={{width:'100%', height:'100%', objectFit:'cover'}}/>
              </div>
              <div className="mosaic-small mosaic-small-2">
                <img src={images[2] || images[1]} alt="" style={{width:'100%', height:'100%', objectFit:'cover'}}/>
              </div>
              <div className="mosaic-info">
                <div className="eyebrow">{data.tagline}</div>
                <h3 className="mosaic-name">{data.name}</h3>
                <p className="mosaic-desc">{data.description}</p>
                <div className="mosaic-meta">
                  <div className="mosaic-meta-item">
                    <div className="mono eyebrow">{t === window.COPY.es ? "Capacidad" : "Capacity"}</div>
                    <div>{data.capacity}</div>
                  </div>
                  <div className="mosaic-meta-item">
                    <div className="mono eyebrow">{t === window.COPY.es ? "Tamaño" : "Size"}</div>
                    <div>{data.size}</div>
                  </div>
                  <div className="mosaic-meta-item">
                    <div className="mono eyebrow">Airbnb</div>
                    <div>★ {data.rating} · {data.reviews}</div>
                  </div>
                </div>
                <a href={data.airbnbUrl} target="_blank" rel="noopener" className="btn btn-airbnb">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C7 2 3 6 3 11c0 1.5.5 3 1.3 4.2l6 10c.4.6 1 1 1.7 1s1.3-.4 1.7-1l6-10A8.9 8.9 0 0 0 21 11c0-5-4-9-9-9zm0 5a4 4 0 1 1 0 8 4 4 0 0 1 0-8z"/></svg>
                  {t === window.COPY.es ? "Ver en Airbnb" : "View on Airbnb"}
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

Object.assign(window, { Cabins, SectionHeader, CabinCard });
