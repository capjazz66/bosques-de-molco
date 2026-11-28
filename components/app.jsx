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
