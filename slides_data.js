// Visual presentation metadata & official test questions for CIV_L3: Sistemas Estructurales Metálicos
// 49 clean original slides + structured concise metrics & highlights (CTE DB-SE-A · DB-SE-AE · EAE)

const SE_SLIDE_SPECS = [
  [1, 1, "Índice General CIV_L3", "Mapa temático de estructuras metálicas en edificación", "CTE DB-SE-A", "7 bloques", "Estructura acero", "49 láminas", "Curso completo", "tools"],
  [2, 1, "Perfiles y Entramados", "Soportes, vigas principales y tipología de nudos", "Tipología", "HEB · IPE", "Pilar y viga", "2 sistemas", "Articulado / Rígido", "viewer3d:frame"],
  [3, 1, "Familias de Perfiles", "IPE, HEA, HEB, HEM, UPN y angulares laminados", "Perfiles", "IPE flexión", "Alma esbelta", "HEB pilar", "Alto radio giro", "viewer3d:joint"],
  [4, 1, "Geometría de Perfiles", "Canto h, ancho b, alma tw, ala tf y radio r", "Normalización", "Iy / Iz", "Inercia ejes", "tw · tf", "Espesores clave", "tools"],
  [5, 1, "Rendimiento IPE vs HEB", "Comparativa peso, módulo resistente y pandeo", "Secciones", "Wy óptimo", "Vigas IPE", "λ = Lk/i", "Pandeo eje débil", "viewer3d:frame"],
  [6, 1, "Detalles Seccionales", "Radios de acuerdo alma-ala y tolerancias de unión", "Acuerdos", "Radio r", "Zona libre", "Montaje", "Sin interferencia", "viewer3d:joint"],
  [7, 1, "Entramado en Planta", "Modulación de pilares, vigas maestras y forjado", "Modulación", "5–8 m", "Luz habitual", "Dirección", "Define la junta", "viewer3d:frame"],
  [8, 1, "Plano General Metálico", "Identificación de ejes, crujías y pórticos", "Entramado", "Ortogonal", "Retícula tipo", "Vigas", "Carreras y carga", "viewer3d:frame"],
  [9, 1, "Esquema Maestro Juntas", "HEB 300 / IPE 300 y juntas JD1, JD2, JDA, JDB, JDC", "Proyecto CIV_L3", "5 tipos", "JD1–2 / JDA–C", "HEB/IPE 300", "Referencia", "viewer3d:expansion"],
  [10, 2, "Pórticos Isostáticos", "Nudos articulados sin transmisión de momentos", "Isostáticas", "M = 0", "Giro libre", "Arriostrar", "Obligatorio", "viewer3d:joint"],
  [11, 2, "4 Enlaces Articulados", "Soldadura alma, apoyos y casquillos angulares", "Nudos a–d", "4 enlaces", "Cortante puro", "Sin alas", "Giro permitido", "viewer3d:joint"],
  [12, 2, "Soldadura Directa Alma", "Cordones verticales y garganta máxima g ≈ 0,60 e", "Regla g_max", "0,60 · e", "Garganta máx.", "15 mm", "Holgura de alas", "tools"],
  [13, 2, "Apoyo No Rigidizado", "Asiento en ménsula con perfil L o chapa plana", "Unión b", "30 cm", "Chapa asiento", "Montaje", "Descanso previo", "viewer3d:joint"],
  [14, 2, "Apoyo Rigidizado Cartela", "Cartela triangular inferior para grandes cortantes", "Unión c", "Cartela", "Alto cortante", "Articulado", "Sin rigidez ala", "viewer3d:joint"],
  [15, 2, "Angulares de Alma", "Dos casquillos L simétricos soldados al alma", "Unión d", "2 × L", "Doble casquillo", "Alma", "Alas sin unir", "viewer3d:joint"],
  [16, 2, "Regla Articulado vs Semirrígido", "Criterio 1/2 h_alma ≤ m ≤ 2/3 h_alma", "Regla de Oro", "½–⅔ h_a", "Nudo articulado", "m ≥ ⅔ h_a", "Pasa a semirrígido", "tools"],
  [17, 2, "Unión Mixta Atornillada", "Casquillos soldados en taller y tornillos en obra", "Unión e", "Taller+Obra", "Montaje rápido", "Alta res.", "Tornillería alma", "viewer3d:joint"],
  [18, 3, "Vigas Continuas Isostáticas", "Continuidad de viga con apoyos articulados", "Continuidad", "qL²/12", "Menor flector", "Pilar", "Sin momento", "viewer3d:frame"],
  [19, 3, "Soporte UPN Empresillado", "Dos UPN abiertos con 4 presillas mínimas (3 huecos)", "Soporte UPN", "≥ 4 pres.", "3 huecos/planta", "~100 cm", "Paso presillas", "viewer3d:joint"],
  [20, 3, "Cordones en Soporte UPN", "Chapa de asiento (+40 mm) y rigidización de alma", "Detalle UPN", "40 mm", "Vuelo lateral", "g ≈ 5 mm", "Cordón ángulo", "tools"],
  [21, 3, "Viga Gemela sobre Pilar", "Dos IPE paralelas empresilladas abrazando el HEB", "Viga Gemela", "2 × IPE", "Misma serie", "HEB cont.", "Pilar pasante", "viewer3d:expansion"],
  [22, 3, "Soporte Cerrado + Gemela", "Dos UPN cerrados con viga gemela y posible junta", "Gran Carga", "UPN cerrado", "Alta rigidez", "Junta", "Admite deslizante", "viewer3d:expansion"],
  [23, 3, "Pilar Discontinuo y Barra", "Apoyo articulado sobre redondo con vuelo 10–15 mm", "Articulación", "10–15 mm", "Vuelo chapa", "Redondo", "Línea de apoyo", "viewer3d:joint"],
  [24, 4, "Estructuras Hiperestáticas", "Nudos rígidos con continuidad de momento flector", "Hiperestát.", "M ≠ 0", "Empotramiento", "Rigidizar", "Alas unidas", "viewer3d:joint"],
  [25, 4, "Rigidizadores Trapezoidales", "Viga de mayor canto que pilar con transición suave", "Nudo Rígido", "Trapezoide", "Transmisión ala", "Cortante", "Refuerzo alma", "viewer3d:joint"],
  [26, 4, "Nudo Rígido Simple", "Continuidad de alas superior e inferior con pilar", "Empotrado", "Alas+Alma", "Unión total", "Rigidizad.", "En alma pilar", "viewer3d:joint"],
  [27, 4, "Reducciones de Pilar", "Cambios bruscos de sección en altura con chapas", "Transición", "Chapa", "Reparto axil", "Ejes", "Alineación caras", "viewer3d:joint"],
  [28, 4, "Encuentro Medianero", "Reducción excéntrica de pilar en linde de parcela", "Medianera", "Excéntrico", "Cara alineada", "Refuerzo", "Rigidizadores", "viewer3d:joint"],
  [29, 4, "Viga de Canto Variable", "Cartelas de transición entre vigas de distinto canto", "Cartelas", "Cartela", "Flujo tensiones", "Continuidad", "Ala inferior", "viewer3d:joint"],
  [30, 5, "Celosías de Gran Luz", "Jácenas trianguladas salvando plantas completas", "Especiales", "Gran luz", "Planta exenta", "Axiles", "Barras en tensión", "viewer3d:truss"],
  [31, 5, "Viga Pratt Triangulada", "Diagonales largas a tracción y montantes a compresión", "Viga Pratt", "Tracción", "Diagonales", "Compresión", "Montantes cortos", "viewer3d:truss"],
  [32, 5, "Viga Vierendeel", "Sin diagonales: vanos diáfanos con nudos rígidos", "Vierendeel", "Sin diag.", "Huecos libres", "Nudo rígido", "Con/sin cartelas", "viewer3d:truss"],
  [33, 5, "Arco Poligonal", "Estructura funicular trabajando principalmente a compresión", "Arco", "Compresión", "Esfuerzo axil", "Tirante", "Absorbe empuje", "viewer3d:truss"],
  [34, 6, "Estabilidad Horizontal", "Deformación lateral ante viento y acciones sísmicas", "Estabilidad", "Viento/Sismo", "Empuje lateral", "Pórtico", "Desplazamiento", "viewer3d:frame"],
  [35, 6, "DB-SE-AE Artículo 5.3", "Mínimo 2 direcciones y 3 planos no concurrentes", "CTE Art. 5.3", "≥ 2 dir.", "No paralelas", "≥ 3 planos", "No concurrentes", "viewer3d:frame"],
  [36, 6, "Arriostramientos en Planta", "Ejemplos válidos e inválidos frente a torsión global", "Planta", "Antitorsión", "3 planos bien", "Inválido", "Concurr. en 1 pilar", "viewer3d:frame"],
  [37, 7, "Bloque Juntas Dilatación", "Control de movimientos térmicos en edificación metálica", "Juntas", "ΔL = αLΔT", "Dilatación", "Acero", "α = 1,2·10⁻⁵", "tools"],
  [38, 7, "Límite Máximo ≤ 40 m", "Longitud máxima de edificio metálico sin junta", "Regla 40 m", "≤ 40 m", "Longitud máx.", "CTE / NCSR", "Obligatorio", "tools"],
  [39, 7, "Matriz de 5 Tipos de Junta", "Paralelas (1 y 2) y Perpendiculares (3, 4 y 5)", "Clasificación", "Tipos 1–2", "Paralela forj.", "Tipos 3–5", "Perpend. forj.", "tools"],
  [40, 7, "Tipo 1: Paralela · Doble Pilar (I)", "Dos pilares independientes separados mínimo 5 cm", "JD1 · Tipo 1", "≥ 5 cm", "Entre pilares", "Paralela", "2 pilares", "viewer3d:expansion"],
  [41, 7, "Tipo 1: Paralela · Doble Pilar (II)", "Detalles de ejecución y encuentro de vigas paralelas", "JD1 · Tipo 1", "Independ.", "2 bloques", "≥ 5 cm", "Holgura libre", "viewer3d:expansion"],
  [42, 7, "Tipo 2: Paralela · Pilar Único (I)", "Un soporte común con dos vigas y apoyo deslizante", "JD2 · Tipo 2", "1 pilar", "2 vigas", "Coliso", "Apoyo deslizante", "viewer3d:expansion"],
  [43, 7, "Tipo 2: Paralela · Pilar Único (II)", "Detalle de chapa con taladro rasgado y teflón", "JD2 · Tipo 2", "Teflón", "Bajo rozam.", "Holgura e", "Absorbe ΔL", "tools"],
  [44, 7, "Tipo 3: Perpend. · Doble Pilar", "Junta perpendicular al forjado con doble soporte", "JDA · Tipo 3", "≥ 5 cm", "Separación", "2 pilares", "2 vigas", "viewer3d:expansion"],
  [45, 7, "Tipo 4: Perpend. · Pilar Único", "Un pilar común con dos vigas perpendiculares", "JDB · Tipo 4", "1 pilar", "2 vigas", "2 opciones", "Interrump./Pasante", "viewer3d:expansion"],
  [46, 7, "Tipo 4 (Sol. 1): Interrumpida", "Vigas terminan sobre ménsula del pilar con coliso", "JDB · Sol. 1", "Ménsula", "Tope en pilar", "Deslizante", "1 fija + 1 móvil", "viewer3d:expansion"],
  [47, 7, "Tipo 4 (Sol. 2): Vigas Pasantes", "Vigas gemelas abrazando el pilar con apoyo móvil", "JDB · Sol. 2", "Gemelas", "Pasan pilar", "Casquillo", "Apoyo lubricado", "viewer3d:expansion"],
  [48, 7, "Tipo 5: Pilar Único y Viga Única", "Apoyos deslizantes en el enlace forjado-viga", "JDC · Tipo 5", "1P · 1V", "Sin duplicar", "Forjado", "Desliza s/ viga", "viewer3d:expansion"],
  [49, 7, "Cimentación: ¡NO HAY JUNTA!", "Zapata común con una o dos placas de asiento", "Regla de Oro", "SIN JUNTA", "En cimentación", "1 o 2 placas", "Zapata única", "viewer3d:expansion"]
];

const SE_CHAPTERS = [
  { id: 1, shortName: "Perfiles", name: "Introducción y Perfiles", range: [1, 9], slideStart: 1 },
  { id: 2, shortName: "Articulados", name: "Nudos Articulados", range: [10, 17], slideStart: 10 },
  { id: 3, shortName: "Continuas", name: "Vigas Continuas", range: [18, 23], slideStart: 18 },
  { id: 4, shortName: "Rígidos", name: "Nudos Rígidos", range: [24, 29], slideStart: 24 },
  { id: 5, shortName: "Especiales", name: "Pratt, Vierendeel y Arco", range: [30, 33], slideStart: 30 },
  { id: 6, shortName: "Arriostram.", name: "Estabilidad DB-SE-AE", range: [34, 36], slideStart: 34 },
  { id: 7, shortName: "Juntas", name: "Juntas de Dilatación", range: [37, 49], slideStart: 37 }
];

const PRESENTATION = {
  title: "Estructuras Metálicas",
  subject: "CIV_L3 · CTE DB-SE-A · DB-SE-AE",
  totalSlides: 49,
  chapters: SE_CHAPTERS,
  slides: SE_SLIDE_SPECS.map(([id, chId, title, subtitle, norm, m1v, m1l, m2v, m2l, act]) => {
    const ch = SE_CHAPTERS.find(c => c.id === chId);
    const [view, model] = act.split(':');
    return {
      id,
      image: `slides/slide_${String(id).padStart(2, '0')}.jpg`,
      frameMode: "blend",
      title,
      subtitle,
      chapterId: chId,
      chapterName: ch ? ch.name : "",
      normative: norm,
      metrics: [{ value: m1v, label: m1l }, { value: m2v, label: m2l }],
      highlights: [
        `${m1v}: ${m1l}`,
        `${m2v}: ${m2l}`,
        subtitle
      ],
      actionLink: view === 'viewer3d'
        ? { label: "Ver en 3D", view: "viewer3d", model }
        : { label: "Cálculo", view: "tools" },
      summary: `${title} (${norm}). ${subtitle}. Referencia clave: ${m1v} (${m1l}) y ${m2v} (${m2l}).`
    };
  }),
  quiz: [
    {
      id: 1,
      question: "¿Cuál es la longitud máxima admisible de un edificio de estructura metálica sin junta de dilatación?",
      options: ["25 metros", "40 metros", "60 metros", "80 metros"],
      correct: 1, slideRef: 38,
      explanation: "La lámina 38 establece taxativamente: la disposición de la junta no debe sobrepasar nunca en longitud los 40 m."
    },
    {
      id: 2,
      question: "Para que un nudo soldado soporte-viga por soldadura de alma sea ARTICULADO, ¿qué condición debe cumplir la longitud m?",
      options: ["m ≥ 2/3 · h_alma", "1/2 · h_alma ≤ m ≤ 2/3 · h_alma", "m ≤ 1/4 · h_alma", "m = h_alma + soldadura en alas"],
      correct: 1, slideRef: 16,
      explanation: "Unión articulada: 1/2 h_alma ≤ m ≤ 2/3 h_alma. Si m ≥ 2/3 h_alma, el nudo pasa a ser semirrígido."
    },
    {
      id: 3,
      question: "¿Cuál es el valor máximo aproximado para la garganta de soldadura (g) en función del espesor e?",
      options: ["g_max ≈ 0,20 · e", "g_max ≈ 0,60 · e", "g_max ≈ 1,20 · e", "g_max fijo de 15 mm"],
      correct: 1, slideRef: 12,
      explanation: "La garganta máxima en cordones de ángulo se limita aproximadamente a g_max ≈ 0,60 · e."
    },
    {
      id: 4,
      question: "¿Se realiza junta de dilatación en la cimentación de un edificio de estructura metálica?",
      options: [
        "Sí, la zapata se corta con junta de 5 cm",
        "No, en la cimentación NO HAY JUNTA (zapata común con una o dos placas)",
        "Solo si hay más de 3 plantas",
        "Únicamente en juntas perpendiculares al forjado"
      ],
      correct: 1, slideRef: 49,
      explanation: "En cimentación NUNCA hay junta de dilatación; se mantiene una zapata rígida común con una o dos placas base para evitar asientos diferenciales."
    },
    {
      id: 5,
      question: "¿Cuál es la separación mínima exigida entre soportes en una junta de dilatación de doble pilar?",
      options: ["2 cm", "5 cm", "10 cm", "20 cm"],
      correct: 1, slideRef: 40,
      explanation: "Las juntas de doble pilar (Tipos 1 y 3) requieren una separación libre mínima de 5 cm entre caras de soportes."
    },
    {
      id: 6,
      question: "Según el DB-SE-AE Art. 5.3, ¿cómo deben disponerse los planos de arriostramiento?",
      options: [
        "Un único plano diagonal central",
        "Al menos en 2 direcciones no paralelas y por lo menos 3 planos triangulados no concurrentes en el mismo pilar",
        "Dos planos paralelos en fachada principal",
        "Nudos rígidos sin arriostramientos"
      ],
      correct: 1, slideRef: 35,
      explanation: "El Art. 5.3 exige al menos 2 direcciones no paralelas y 3 planos triangulados no concurrentes para impedir traslaciones y giro torsional."
    },
    {
      id: 7,
      question: "En un soporte compuesto de dos UPN empresillados abiertos para paso de viga continua, ¿cuántas presillas mínimas se exigen?",
      options: ["2 presillas (1 hueco)", "3 presillas (2 huecos)", "4 presillas (3 huecos)", "6 presillas (5 huecos)"],
      correct: 2, slideRef: 19,
      explanation: "Se exigen al menos 4 presillas por planta (3 huecos libres), habitualmente separadas ~100 cm."
    },
    {
      id: 8,
      question: "¿Qué caracteriza geométricamente a la Viga Vierendeel?",
      options: [
        "Gran número de diagonales cruzadas",
        "Ausencia de diagonales trianguladas: vanos rectangulares con nudos rígidos (con/sin cartelas)",
        "Solo funciona con apoyos articulados",
        "Forma de arco parabólico continuo"
      ],
      correct: 1, slideRef: 32,
      explanation: "La Viga Vierendeel prescinde de diagonales para dejar huecos diáfanos, trabajando mediante nudos rígidos a flexión y cortante."
    },
    {
      id: 9,
      question: "En la junta perpendicular al forjado con único pilar y única viga (Tipo 5), ¿cómo se absorbe el movimiento térmico?",
      options: [
        "Cortando la viga por la mitad",
        "Disponiendo apoyos deslizantes en la unión forjado-viga",
        "Con neopreno bajo la zapata",
        "Rigidizando el pilar superior"
      ],
      correct: 1, slideRef: 48,
      explanation: "En el Tipo 5 (JDC) la viga maestra es única y el deslizamiento se materializa en el apoyo de las viguetas/forjado sobre la viga."
    },
    {
      id: 10,
      question: "Cuando un soporte simple discontinuo recibe una viga continua simple, ¿sobre qué elemento apoya la viga?",
      options: [
        "Soldadura directa corrida en alas",
        "Sobre un redondo o barra rectangular maciza con vuelo de chapa de 10–15 mm",
        "Una junta elástica de silicona",
        "Un perfil tubular hueco"
      ],
      correct: 1, slideRef: 23,
      explanation: "Para materializar una articulación limpia, la viga apoya sobre una barra maciza con vuelo de chapa de 10 a 15 mm."
    }
  ]
};
