// Structured technical guide, 3D flashcards & structural checklist for Sistemas Estructurales Metálicos
// CIV_L3 · CTE DB-SE-A · DB-SE-AE Art. 5.3 · EAE

const COURSE_MODULES = [
  {
    id: 1, title: "Perfiles Laminados y Entramados", code: "MOD 01",
    normativeRef: "IPE · HEB · UPN · L",
    summary: "Selección de perfiles por solicitación y modulación ortogonal de pórticos.",
    topics: [
      { title: "Familias de Acero Laminado", content: "• <b>IPE:</b> Alas paralelas, alma esbelta → óptimo para <b>vigas a flexión</b>.\n• <b>HEB / HEA / HEM:</b> Alas anchas, alto radio de giro → ideal para <b>soportes a pandeo</b>.\n• <b>UPN:</b> En pares empresillados para soportes compuestos · <b>L:</b> Arriostramientos y casquillos." },
      { title: "Modulación de Entramado", content: "Luces tipo 5–8 m (referencia proyecto: pilares <b>HEB 300</b> y vigas <b>IPE 300</b>). La dirección del forjado define si la junta es paralela o perpendicular." }
    ]
  },
  {
    id: 2, title: "Nudos Articulados e Isostáticos", code: "MOD 02",
    normativeRef: "Uniones a–e · Soldadura",
    summary: "Soldadura directa de alma, apoyos con/sin cartela, casquillos y regla ½–⅔.",
    topics: [
      { title: "Reglas de Oro de Soldadura", content: "• <b>Nudo Articulado:</b> <b>½ h_alma ≤ m ≤ ⅔ h_alma</b>.\n• <b>Nudo Semirrígido:</b> si <b>m ≥ ⅔ h_alma</b> la unión adquiere rigidez parásita.\n• <b>Garganta máxima:</b> <b>g_max ≈ 0,60 · e</b> (en función del espesor del alma)." },
      { title: "Tipología Constructiva", content: "a) Soldadura directa de alma · b) Apoyo no rigidizado · c) Apoyo rigidizado con cartela · d) Casquillos angulares soldados · e) Mixta taller-obra con tornillos de alta resistencia." }
    ]
  },
  {
    id: 3, title: "Vigas Continuas y Nudos Rígidos", code: "MOD 03",
    normativeRef: "UPN Empresillado · Hiperestáticas",
    summary: "Soportes abiertos UPN, vigas gemelas, barra maciza y rigidizadores de empotramiento.",
    topics: [
      { title: "Vigas Continuas con Nudo Articulado", content: "• <b>Soporte UPN abierto:</b> mínimo <b>4 presillas (3 huecos)</b> por planta cada ~100 cm.\n• <b>Viga gemela:</b> dos IPE iguales abrazando pilar continuo.\n• <b>Pilar discontinuo:</b> apoyo sobre <b>redondo/barra maciza</b> con vuelo de chapa <b>10–15 mm</b>." },
      { title: "Nudos Rígidos (Hiperestáticos)", content: "Unión completa de alas y alma con rigidizadores horizontales en alma de pilar y cartelas trapezoidales en cambios de canto o medianeras." }
    ]
  },
  {
    id: 4, title: "Especiales, Arriostramientos y Juntas", code: "MOD 04",
    normativeRef: "DB-SE-AE Art. 5.3 · Límite 40 m",
    summary: "Pratt vs Vierendeel, 3 planos triangulados no concurrentes y los 5 tipos de junta.",
    topics: [
      { title: "Pratt vs Vierendeel y Estabilidad Art. 5.3", content: "• <b>Pratt:</b> diagonales largas a tracción · <b>Vierendeel:</b> sin diagonales, marcos con nudos rígidos.\n• <b>DB-SE-AE Art. 5.3:</b> al menos <b>2 direcciones no paralelas</b> y <b>≥ 3 planos triangulados no concurrentes</b> en un mismo pilar." },
      { title: "Juntas de Dilatación (Tipos 1 a 5)", content: "• Longitud máxima sin junta: <b>≤ 40 m</b> · Separación doble pilar: <b>≥ 5 cm</b>.\n• Paralelas: <b>Tipo 1</b> (2 pilares) y <b>Tipo 2</b> (1 pilar deslizante).\n• Perpendiculares: <b>Tipo 3</b> (2P), <b>Tipo 4</b> (1P-2V), <b>Tipo 5</b> (1P-1V forjado deslizante).\n• <b>¡En cimentación NO HAY JUNTA!</b> Zapata común con 1 o 2 placas base." }
    ]
  }
];

const FLASHCARDS = [
  { id: 1, title: "Límite Sin Junta", category: "Dilatación", tag: "Slide 38", front: "¿Cuál es la longitud máxima de un edificio de acero sin junta de dilatación?", back: "<b>≤ 40 metros</b>. Superada esa longitud es obligatorio disponer junta de dilatación." },
  { id: 2, title: "Nudo Articulado (m)", category: "Soldadura", tag: "Slide 16", front: "¿Qué rango debe cumplir la longitud de cordón m para que el nudo sea articulado?", back: "<b>½ h_alma ≤ m ≤ ⅔ h_alma</b>.\nSi m ≥ ⅔ h_alma pasa a comportarse como <b>semirrígido</b>." },
  { id: 3, title: "Garganta Máxima", category: "Soldadura", tag: "Slide 12", front: "¿Cuál es el espesor de garganta máximo recomendado en cordón de ángulo?", back: "<b>g_max ≈ 0,60 · e</b>, siendo <i>e</i> el espesor del elemento más delgado a unir." },
  { id: 4, title: "Junta en Cimentación", category: "Cimentación", tag: "Slide 49", front: "¿Cómo se resuelve la junta de dilatación en el arranque de cimentación?", back: "<b>¡EN CIMENTACIÓN NO HAY JUNTA!</b>\nZapata común con una o dos placas de asiento para evitar asientos diferenciales." },
  { id: 5, title: "Separación Doble Pilar", category: "Juntas", tag: "Tipos 1 y 3", front: "¿Qué separación libre mínima se exige entre soportes en junta de doble pilar?", back: "<b>5 cm</b> de separación mínima libre entre caras de los soportes." },
  { id: 6, title: "Presillas Soporte UPN", category: "Continuidad", tag: "Slide 19", front: "¿Cuántas presillas mínimas por planta exige un soporte UPN empresillado abierto?", back: "Mínimo <b>4 presillas</b> (delimitando <b>3 huecos</b> libres), separadas ~100 cm." },
  { id: 7, title: "Arriostramiento CTE", category: "Estabilidad", tag: "DB-SE-AE 5.3", front: "¿Qué prescribe el Art. 5.3 para la estabilidad horizontal con triangulaciones?", back: "Al menos <b>2 direcciones no paralelas</b> y mínimo <b>3 planos triangulados no concurrentes</b> en el mismo pilar." },
  { id: 8, title: "Viga Vierendeel", category: "Especiales", tag: "Slide 32", front: "¿Qué distingue a la Viga Vierendeel frente a la celosía Pratt?", back: "<b>No lleva diagonales</b>: deja vanos diáfanos transmitiendo esfuerzos mediante <b>nudos rígidos</b> (con o sin cartelas)." }
];

const CHECKLIST_ITEMS = [
  { id: "se-01", phaseKey: "nudos", title: "Longitud de cordón articulado ½ h_alma ≤ m ≤ ⅔ h_alma", description: "Verificar que el cordón no excede ⅔ del alma para evitar empotramientos parásitos.", standard: "Slide 16", critical: true },
  { id: "se-02", phaseKey: "nudos", title: "Espesor de garganta de soldadura g ≤ 0,60 · e", description: "Control con galga de soldadura sobre espesor del alma o chapa más delgada.", standard: "Slide 12", critical: true },
  { id: "se-03", phaseKey: "nudos", title: "Holgura de alas y cartela en apoyos rigidizados", description: "Comprobar libertad de giro en alas y soldadura de cartela bajo el asiento.", standard: "Uniones b–c", critical: false },
  { id: "se-04", phaseKey: "continuidad", title: "Soporte UPN abierto con ≥ 4 presillas (3 huecos)", description: "Separación ~100 cm y rigidización del alma de viga en la zona de paso.", standard: "Slide 19", critical: true },
  { id: "se-05", phaseKey: "continuidad", title: "Barra maciza y vuelo 10–15 mm en pilar discontinuo", description: "Comprobar centrado del redondo/barra de apoyo y rigidizadores alineados.", standard: "Slide 23", critical: false },
  { id: "se-06", phaseKey: "arriostramiento", title: "Arriostramientos en ≥ 2 direcciones no paralelas", description: "Comprobar planos triangulados en ejes X e Y del entramado metálico.", standard: "DB-SE-AE 5.3", critical: true },
  { id: "se-07", phaseKey: "arriostramiento", title: "Mínimo 3 planos triangulados no concurrentes", description: "Ningún punto común de concurrencia en el mismo pilar para impedir torsión.", standard: "DB-SE-AE 5.3", critical: true },
  { id: "se-08", phaseKey: "juntas", title: "Longitud de bloque estructural ≤ 40 m", description: "Disponer junta de dilatación en cualquier cuerpo que supere 40 m.", standard: "Slide 38", critical: true },
  { id: "se-09", phaseKey: "juntas", title: "Separación ≥ 5 cm (doble pilar) o holgura de coliso", description: "Verificar carrera libre térmica en juntas Tipos 1 a 5 y lámina de teflón.", standard: "Slides 40–48", critical: true },
  { id: "se-10", phaseKey: "juntas", title: "Cimentación continua SIN junta de dilatación", description: "Verificar zapata común única (con una o dos placas base) bajo la junta aérea.", standard: "Slide 49", critical: true }
];
