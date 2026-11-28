// ============================================================
// ACTIVIDADES Y LUGARES — radar y lista de bosquesdemolco.cl/#activities
// ------------------------------------------------------------
// Para sumar un lugar: copia una línea, cambia los datos y listo.
// Aparece solo en el radar y en la lista (el número es el orden aquí).
//
//  nombre / name   : en español / en inglés
//  tipo / type     : frase corta (español / inglés)
//  dist, tiempo    : lo que se muestra ("12–14 km", "15–20 min")
//  km              : número para ubicarlo en el radar (lejos del centro = lejos de Molco)
//  zona            : dónde va en el radar (no es geográfico, es por sensación):
//                    'lago'       → arriba, en el lago (Villarrica a la izquierda, Pucón a la derecha)
//                    'villarrica' → orilla izquierda del lago
//                    'pucon'      → orilla derecha del lago
//                    'este'       → a la derecha: Caburgua, Huerquehue, termas, ríos
//                    'volcan'     → abajo, alrededor del volcán
//                    'oeste'      → a la izquierda y abajo: Coñaripe, miradores
//                    'molco'      → pegado al centro: el bosque, caminatas
//  ang (opcional)  : para afinar la posición dentro de la zona (0 = arriba, 90 = derecha, 180 = abajo)
//  cat             : ícono y color: water, town, volcano, forest, waterfall, mountain, hotspring, bike, walk, cave
//  temp            : 'year' todo el año · 'pv' primavera/verano · 'ov' otoño/invierno
//  q               : lo que se busca en Google Maps / Waze / Apple Maps
// ============================================================
window.ACTIVIDADES = [
  // --- Todo el año ---
  { nombre: "Caminatas por el bosque en Molco Alto", name: "Forest walks in Molco Alto", tipo: "Caminos rurales, bosque, ritmo lento", type: "Rural roads, forest, slow pace", dist: "Desde el predio", distEn: "From the property", tiempo: "—", km: 2, zona: "molco", ang: 80, cat: "walk", temp: "year", q: "Molco Alto, Villarrica, Chile" },
  { nombre: "Lago Villarrica · Playa Linda", name: "Lake Villarrica · Playa Linda", tipo: "Playa, caminata, atardecer", type: "Beach, walks, sunset", dist: "7,5 km", tiempo: "10 min", km: 7.5, zona: "lago", ang: 0, cat: "water", temp: "year", q: "Playa Linda, Villarrica, Chile" },
  { nombre: "Playa Los Chilcos", name: "Los Chilcos beach", tipo: "Playa del lago, camino a Pucón", type: "Lake beach, on the way to Pucón", dist: "9,3 km", tiempo: "13 min", km: 9.3, zona: "lago", ang: 30, cat: "water", temp: "year", q: "Playa Los Chilcos, Pucón, Chile" },
  { nombre: "Villarrica centro y costanera", name: "Villarrica center & waterfront", tipo: "Costanera, feria, cafés, restaurantes", type: "Waterfront, market, cafés, restaurants", dist: "12–14 km", tiempo: "15–20 min", km: 13, zona: "villarrica", cat: "town", temp: "year", q: "Villarrica, Araucanía, Chile" },
  { nombre: "Playa Pucará · Villarrica", name: "Pucará beach · Villarrica", tipo: "La playa de la costanera de Villarrica", type: "Villarrica's waterfront beach", dist: "12–14 km", tiempo: "15–20 min", km: 14, zona: "villarrica", ang: 305, cat: "water", temp: "year", q: "Playa Pucará, Villarrica, Chile" },
  { nombre: "Pucón centro y costanera", name: "Pucón center & waterfront", tipo: "Gastronomía, cafés, comercio", type: "Dining, cafés, shops", dist: "12–13 km", tiempo: "15–20 min", km: 13, zona: "pucon", cat: "town", temp: "year", q: "Pucón, Araucanía, Chile" },
  { nombre: "Playa Grande de Pucón", name: "Playa Grande, Pucón", tipo: "La playa del centro, con el volcán de fondo", type: "The town beach, volcano in the background", dist: "12–13 km", tiempo: "15–20 min", km: 13.5, zona: "pucon", ang: 58, cat: "water", temp: "year", q: "Playa Grande, Pucón, Chile" },
  { nombre: "Miradores del lago y volcán", name: "Lake & volcano lookouts", tipo: "Niebla, cielos dramáticos, fotos", type: "Fog, dramatic skies, photos", dist: "10–45 min", tiempo: "Según ruta", timeEn: "By route", km: 20, zona: "oeste", ang: 250, cat: "mountain", temp: "year", q: "Mirador Lago Villarrica Pucón" },
  { nombre: "P. N. Villarrica", name: "Villarrica National Park", tipo: "Senderos, bosque, miradores", type: "Trails, forest, lookouts", dist: "20–30 km", tiempo: "30–50 min", km: 24, zona: "volcan", ang: 158, cat: "forest", temp: "year", q: "Parque Nacional Villarrica, Chile" },
  { nombre: "Volcán Villarrica · Rukapillán", name: "Villarrica Volcano · Rukapillán", tipo: "Miradores, nieve, caminatas", type: "Lookouts, snow, hikes", dist: "25–30 km", tiempo: "35–50 min", km: 27, zona: "volcan", ang: 180, cat: "volcano", temp: "year", q: "Volcán Villarrica, Araucanía, Chile" },
  { nombre: "Cuevas Volcánicas", name: "Volcanic Caves", tipo: "Túnel de lava en la falda del volcán, con guía", type: "Lava tube on the volcano's slope, guided", dist: "≈20 min desde Pucón", distEn: "≈20 min from Pucón", tiempo: "35–45 min", km: 30, zona: "volcan", ang: 205, cat: "cave", temp: "year", q: "Cuevas Volcánicas, Pucón, Chile" },
  { nombre: "Parque Termal Botánico", name: "Parque Termal Botánico", tipo: "Termas entre bosque nativo", type: "Hot springs among native forest", dist: "28–32 km", tiempo: "35–45 min", km: 30, zona: "este", ang: 98, cat: "hotspring", temp: "year", q: "Parque Termal Botánico Pucón Chile" },
  { nombre: "Ojos del Caburgua", name: "Ojos del Caburgua", tipo: "Cascadas, pasarelas, paseo familiar", type: "Waterfalls, walkways, family", dist: "30–35 km", tiempo: "40–50 min", km: 32, zona: "este", ang: 70, cat: "waterfall", temp: "year", q: "Ojos del Caburgua, Pucón, Chile" },
  { nombre: "P. N. Huerquehue · Sendero Los Lagos", name: "Huerquehue N. P. · Los Lagos trail", tipo: "Trekking, lagunas, araucarias", type: "Trekking, lagoons, araucarias", dist: "40–45 km", tiempo: "55–70 min", km: 43, zona: "este", ang: 66, cat: "mountain", temp: "year", q: "Parque Nacional Huerquehue, Pucón, Chile" },

  // --- Primavera / Verano ---
  { nombre: "Kayak, SUP o vela · Lago Villarrica", name: "Kayak, SUP or sailing · Lake", tipo: "Agua, atardecer, paseo familiar", type: "Water, sunset, family outing", dist: "7,5 km", tiempo: "10 min", km: 11, zona: "lago", ang: 338, cat: "water", temp: "pv", q: "Playa Linda, Villarrica, Chile" },
  { nombre: "Bicicleta por rutas rurales de Molco", name: "Cycling Molco rural routes", tipo: "Paseo deportivo, caminos tranquilos", type: "Sport ride, quiet roads", dist: "Desde el sector", distEn: "From the area", tiempo: "—", km: 3, zona: "molco", ang: 290, cat: "bike", temp: "pv", q: "Molco Alto, Villarrica, Chile" },
  { nombre: "Salto El Claro", name: "Salto El Claro", tipo: "Caminata corta, cascada", type: "Short walk, waterfall", dist: "25–30 km", tiempo: "35–45 min", km: 27, zona: "este", ang: 118, cat: "waterfall", temp: "pv", q: "Salto El Claro, Pucón, Chile" },
  { nombre: "Rafting en Río Trancura", name: "Trancura River rafting", tipo: "Aventura, adrenalina, grupos", type: "Adventure, adrenaline, groups", dist: "25–35 km", tiempo: "35–50 min", km: 32, zona: "este", ang: 86, cat: "water", temp: "pv", q: "Rafting Río Trancura Pucón Chile" },
  { nombre: "Ascenso guiado al Volcán Villarrica", name: "Guided Villarrica Volcano ascent", tipo: "Aventura icónica con guía", type: "Iconic guided adventure", dist: "25–30 km", tiempo: "35–50 min", km: 33, zona: "volcan", ang: 172, cat: "volcano", temp: "pv", q: "Volcán Villarrica, Araucanía, Chile" },
  { nombre: "Santuario El Cañi", name: "El Cañi Sanctuary", tipo: "Trekking exigente, bosque antiguo", type: "Hard trek, ancient forest", dist: "35–45 km", tiempo: "50–65 min", km: 40, zona: "este", ang: 108, cat: "mountain", temp: "pv", q: "Santuario El Cañi Pucón Chile" },
  { nombre: "Lago Caburgua · Playa Blanca", name: "Lake Caburgua · Playa Blanca", tipo: "Playa, baño, picnic", type: "Beach, swim, picnic", dist: "42–45 km", tiempo: "55–70 min", km: 44, zona: "este", ang: 76, cat: "water", temp: "pv", q: "Playa Blanca Caburgua Pucón Chile" },

  // --- Otoño / Invierno ---
  { nombre: "Bosque bajo lluvia en Molco Alto", name: "Rainy forest in Molco Alto", tipo: "Fuego, lectura, desconexión", type: "Fire, reading, unplugging", dist: "En el lugar", distEn: "On site", tiempo: "—", km: 2, zona: "molco", ang: 250, cat: "forest", temp: "ov", q: "Molco Alto, Villarrica, Chile" },
  { nombre: "Nieve y ski en el Volcán Villarrica", name: "Snow & ski on Villarrica Volcano", tipo: "Paseo escénico, nieve, ski", type: "Scenic trip, snow, ski", dist: "25–30 km", tiempo: "40–50 min", km: 33, zona: "volcan", ang: 190, cat: "volcano", temp: "ov", q: "Centro de Ski Pucón Volcán Villarrica" },
  { nombre: "Termas Huife · Los Pozones", name: "Huife · Los Pozones hot springs", tipo: "Baños calientes al aire libre", type: "Open-air hot baths", dist: "50–60 km", tiempo: "1h 10m", km: 55, zona: "este", ang: 96, cat: "hotspring", temp: "ov", q: "Termas Huife Pucón Chile" },
  { nombre: "Termas Geométricas", name: "Geometric Hot Springs", tipo: "Termas entre bosque y pasarelas", type: "Springs among forest walkways", dist: "75–85 km", tiempo: "1h 30–1h 50", km: 80, zona: "oeste", ang: 218, cat: "hotspring", temp: "ov", q: "Termas Geométricas, Coñaripe, Chile" }
];
