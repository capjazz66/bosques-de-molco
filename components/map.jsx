// Ubicación — mapa real embebido de Molco Alto
const MOLCO_MAPS_LINK = "https://share.google/wMdpK6UPjfHP8mH8R";
const MOLCO_EMBED = "https://www.google.com/maps?q=-39.347495,-72.086672&z=13&hl=es&output=embed";

function MolcoMap({ t }) {
  const es = t === window.COPY.es;
  return (
    <section id="place" className="section map-section">
      <div className="container">
        <SectionHeader eyebrow={t.place.eyebrow} title={t.place.title} lead={t.place.lead}/>
      </div>

      <div className="map-wrap container">
        <div className="map-canvas">
          <iframe
            className="map-embed"
            src={MOLCO_EMBED}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Bosques de Molco · Molco Alto, Pucón"
            allowFullScreen
          />

          <div className="map-overlay-corner top-left">
            <div className="mono">MOLCO ALTO · PUCÓN</div>
            <div className="map-coord">{es ? "Entre Villarrica y Pucón · Lago Villarrica" : "Between Villarrica and Pucón · Lake Villarrica"}</div>
          </div>

          <a className="map-open-btn" href={MOLCO_MAPS_LINK} target="_blank" rel="noopener">
            {es ? "Cómo llegar" : "Get directions"}
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7h10m0 0L8 3m4 4l-4 4" stroke="currentColor" strokeWidth="1.5"/></svg>
          </a>
        </div>

        <div className="map-sidebar">
          <div className="map-para">
            {t.place.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
          </div>

          <div className="map-distances">
            <div className="eyebrow">{t === window.COPY.es ? "Desde la puerta" : "From the door"}</div>
            <ul>
              <li><span>Pucón</span><span className="dotted"/><span className="mono">12 KM {t === window.COPY.es ? "APROX." : "APPROX."}</span></li>
              <li><span>Villarrica</span><span className="dotted"/><span className="mono">12 KM {t === window.COPY.es ? "APROX." : "APPROX."}</span></li>
              <li><span>Playa Linda</span><span className="dotted"/><span className="mono">5–6 KM {t === window.COPY.es ? "APROX." : "APPROX."}</span></li>
              <li><span>{t === window.COPY.es ? "Lago Villarrica" : "Lake Villarrica"}</span><span className="dotted"/><span className="mono">5–6 KM {t === window.COPY.es ? "APROX." : "APPROX."}</span></li>
              <li><span>{t === window.COPY.es ? "Volcán Villarrica" : "Villarrica Volcano"}</span><span className="dotted"/><span className="mono">16 KM {t === window.COPY.es ? "APROX." : "APPROX."}</span></li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { MolcoMap });
