// App root — tema oscuro fijo, galería grid fija, temporada automática por fecha
const { useState: useStateApp, useEffect: useEffectApp } = React;

// Temporada del hemisferio sur según el mes actual
function currentSeason() {
  const m = new Date().getMonth(); // 0 = enero
  if (m === 11 || m <= 1) return 'verano';   // dic, ene, feb
  if (m <= 4) return 'otono';                // mar, abr, may
  if (m <= 7) return 'invierno';             // jun, jul, ago
  return 'primavera';                        // sep, oct, nov
}

function App() {
  const [lang, setLang] = useStateApp(() => localStorage.getItem('bdm-lang') || 'es');
  const season = currentSeason();
  const t = window.COPY[lang];

  useEffectApp(() => {
    localStorage.setItem('bdm-lang', lang);
  }, [lang]);

  // Links a secciones (bosquesdemolco.cl/#activities): la página se arma después de cargar,
  // así que el navegador no encuentra la sección a tiempo. Bajamos a ella cuando ya existe.
  useEffectApp(() => {
    const goToHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id) return;
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
    };
    const timers = [50, 400, 1200].map(ms => setTimeout(goToHash, ms));
    window.addEventListener('hashchange', goToHash);
    return () => { timers.forEach(clearTimeout); window.removeEventListener('hashchange', goToHash); };
  }, []);

  useEffectApp(() => {
    document.documentElement.setAttribute('data-theme', 'dark');
    document.documentElement.setAttribute('data-season', season);
  }, [season]);

  return (
    <div className="app">
      <Nav lang={lang} setLang={setLang} t={t}/>
      <Hero t={t} season={season}/>
      <Weather t={t} season={season}/>
      <Cabins t={t} layout="grid"/>
      <MolcoMap t={t}/>
      <Activities t={t} season={season}/>
      <Reviews t={t}/>
      <FAQ t={t}/>
      <Contact t={t}/>
      <Footer t={t}/>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
