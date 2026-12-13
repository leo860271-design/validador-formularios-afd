/**
 * Genera docs/final/informe/Informe-Final-Grupo10.docx: estructura editable del informe técnico.
 * ATENCIÓN: regenerar SOBRESCRIBE el .docx. Una vez que el grupo empiece a redactar en Word,
 * no volver a ejecutar este script (o guardar antes una copia).
 *
 * Uso:  node docs/final/fuentes/generar-informe.cjs
 * Requiere el paquete `docx` (npm). Elaborado con asistencia de IA (Anexo B).
 */
const fs = require('fs');
const path = require('path');
const {
  AlignmentType, BorderStyle, Document, Footer, HeadingLevel, ImageRun, LevelFormat, LineRuleType, Packer,
  PageNumber, Paragraph, ShadingType, Table, TableCell, TableOfContents, TableRow, TextRun, WidthType,
} = require('docx');
const D = require('./datos.cjs');

const RAIZ = path.resolve(__dirname, '..');
const FIG = (f) => fs.readFileSync(path.join(RAIZ, 'figuras', f));
const FUENTE = 'Times New Roman';
const ANCHO = 9026; // A4 con márgenes de 2,54 cm, en DXA

// ---------- utilidades ----------
const p = (texto, op = {}) => new Paragraph({ children: [new TextRun({ text: texto, ...op.run })], ...op.par });
const runs = (...partes) => new Paragraph({ children: partes.map((x) => (typeof x === 'string' ? new TextRun(x) : x)) });
/** Marcador de contenido que debe redactar o aportar el grupo (resaltado amarillo). */
const pendiente = (texto) =>
  new Paragraph({ children: [new TextRun({ text: `[${texto}]`, highlight: 'yellow', italics: true })] });
const h1 = (t, nuevaPagina = true) => new Paragraph({ text: t, heading: HeadingLevel.HEADING_1, pageBreakBefore: nuevaPagina });
const h2 = (t) => new Paragraph({ text: t, heading: HeadingLevel.HEADING_2 });
const h3 = (t) => new Paragraph({ text: t, heading: HeadingLevel.HEADING_3 });
const vineta = (t) => new Paragraph({ text: t, numbering: { reference: 'vinetas', level: 0 } });
const leyenda = (t) =>
  new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: t, italics: true, size: 20 })] });
const nota = (t) => new Paragraph({ children: [new TextRun({ text: t, size: 20, color: '555555' })] });

const borde = { style: BorderStyle.SINGLE, size: 4, color: '999999' };
const bordes = { top: borde, bottom: borde, left: borde, right: borde };
function tabla(encabezado, filas, anchos) {
  const total = anchos.reduce((a, b) => a + b, 0);
  const celda = (texto, i, cabecera) =>
    new TableCell({
      borders: bordes,
      width: { size: anchos[i], type: WidthType.DXA },
      shading: cabecera ? { type: ShadingType.CLEAR, color: 'auto', fill: 'E8EDF3' } : undefined,
      margins: { top: 60, bottom: 60, left: 100, right: 100 },
      children: [
        new Paragraph({
          spacing: { line: 240, before: 0, after: 0 },
          children: [
            new TextRun({
              text: String(texto),
              bold: cabecera,
              size: 20,
              highlight: /^\[.*\]$/.test(String(texto)) ? 'yellow' : undefined,
            }),
          ],
        }),
      ],
    });
  return new Table({
    width: { size: total, type: WidthType.DXA },
    columnWidths: anchos,
    rows: [
      new TableRow({ tableHeader: true, children: encabezado.map((t, i) => celda(t, i, true)) }),
      ...filas.map((f) => new TableRow({ children: f.map((t, i) => celda(t, i, false)) })),
    ],
  });
}
const figura = (archivo, ancho, alto) =>
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { line: 240, lineRule: LineRuleType.AUTO, before: 120, after: 60 },
    keepNext: true,
    children: [new ImageRun({ type: 'png', data: FIG(archivo), transformation: { width: ancho, height: alto } })],
  });

// ---------- portada ----------
const centrado = (texto, op = {}) =>
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: op.after ?? 120 }, children: [new TextRun({ text: texto, font: FUENTE, ...op })] });
const portada = [
  centrado(D.INSTITUCION.universidad, { bold: true, size: 30 }),
  centrado(D.INSTITUCION.facultad, { bold: true, size: 26 }),
  centrado(D.INSTITUCION.carrera, { bold: true, size: 26, after: 360 }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 360 },
    children: [new TextRun({ text: '[Insertar el logotipo oficial de la ESPOCH desde la fuente institucional]', highlight: 'yellow', italics: true })],
  }),
  centrado(D.INSTITUCION.asignatura, { bold: true, size: 26 }),
  centrado('INFORME TÉCNICO FINAL', { bold: true, size: 28, after: 240 }),
  centrado(D.INSTITUCION.titulo, { bold: true, size: 28, after: 360 }),
  centrado(D.INSTITUCION.grupo, { bold: true, size: 26, after: 200 }),
  centrado('Integrantes:', { bold: true }),
  ...D.INTEGRANTES.map((i) => centrado(`${i.nombre} — ${i.rol}`, { after: 40 })),
  centrado(' ', { after: 120 }),
  centrado(`Docente: ${D.INSTITUCION.docente}`),
  centrado(`Período académico: ${D.INSTITUCION.periodo}`),
  centrado(`Repositorio: ${D.INSTITUCION.repositorio}`, { size: 20, after: 360 }),
  centrado(D.INSTITUCION.ciudad),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    children: [new TextRun({ text: '[Fecha de entrega]', highlight: 'yellow', italics: true })],
  }),
];

// ---------- cuerpo ----------
const cuerpo = [
  h1('Índice', false),
  new TableOfContents('Índice', { hyperlink: true, headingStyleRange: '1-3' }),
  nota('Para actualizar el índice en Word: clic derecho sobre él → Actualizar campo → Actualizar toda la tabla.'),

  h1('Guía de uso de esta plantilla'),
  p('Esta plantilla organiza el informe de 20 a 30 páginas de contenido (sin portada, índices, referencias ni anexos). Las tablas y figuras sin resaltar contienen datos reales del repositorio a la fecha de corte (' + D.CORTE + '). Todo texto entre corchetes y resaltado en amarillo debe ser redactado, verificado o aportado por el grupo; eliminar esta sección antes de entregar.'),
  tabla(
    ['Sección', 'Páginas', 'Responsable principal'],
    [
      ['Resumen ejecutivo y abstract', '1–2', 'Diego Shagnay'],
      ['1. Introducción', '2–3', 'Leo Concha'],
      ['2. Marco matemático', '4–5', 'Giordan Macas'],
      ['3. Diseño de la solución', '5–6', 'Giordan Macas, Matthew De la Cruz'],
      ['4. Implementación', '3–4', 'Matthew De la Cruz, Anthony Vinueza'],
      ['5. Verificación y pruebas', '3', 'Cristian Cruz'],
      ['6. Resultados y análisis', '2–3', 'Cristian Cruz, Leo Concha'],
      ['7. Conclusiones y trabajo futuro', '1', 'Todo el grupo'],
      ['Referencias y anexos', '—', 'Diego Shagnay, Leo Concha'],
    ],
    [4200, 1400, 3426],
  ),

  h1('Resumen ejecutivo'),
  pendiente('REDACCIÓN PROPIA, 150–250 palabras: problema, enfoque (AFD, autómata producto, integración de la Unidad 5), resultados REALES obtenidos al final del proyecto y conclusión principal.'),
  runs(new TextRun({ text: 'Palabras clave: ', bold: true }), new TextRun({ text: '[4–6 palabras clave]', highlight: 'yellow', italics: true })),
  h2('Abstract'),
  pendiente('Traducción al inglés del resumen, revisada por el grupo.'),
  runs(new TextRun({ text: 'Keywords: ', bold: true }), new TextRun({ text: '[4–6 keywords]', highlight: 'yellow', italics: true })),

  h1('1. Introducción'),
  h2('1.1 Planteamiento del problema'),
  pendiente('REDACCIÓN PROPIA: necesidad de validar formularios web de forma correcta y explicable; por qué un AFD.'),
  h2('1.2 Justificación'),
  pendiente('REDACCIÓN PROPIA: relación con Matemática Discreta I (lenguajes, autómatas, inducción, aritmética modular).'),
  h2('1.3 Objetivos'),
  h3('Objetivo general'),
  pendiente('REDACCIÓN PROPIA (tomar del anteproyecto y ajustar a lo efectivamente logrado).'),
  h3('Objetivos específicos'),
  pendiente('REDACCIÓN PROPIA: uno por resultado verificable; cada uno debe tener una conclusión en la sección 7.'),
  h2('1.4 Alcance y limitaciones'),
  p('Alcance definido en el repositorio:'),
  vineta('Cinco campos: número, cédula (10 dígitos), correo institucional, contraseña y confirmación de contraseña.'),
  vineta('Cuatro AFD; la contraseña como autómata producto; la confirmación y el dígito verificador como validaciones complementarias.'),
  vineta('Aplicación web sin base de datos ni autenticación: todo se ejecuta en el navegador.'),
  pendiente('Completar las limitaciones del modelo aprobado (gramática simplificada del correo, reglas de la cédula, longitud mínima de la contraseña).'),

  h1('2. Marco matemático'),
  nota('Material de apoyo: las definiciones siguientes son las que usa el código (docs/modelo/proposiciones.md). El grupo debe redactarlas con sus palabras y citar la bibliografía consultada.'),
  h2('2.1 Alfabetos, cadenas y lenguajes'),
  pendiente('REDACCIÓN PROPIA con cita: alfabeto Σ, cadena, longitud |w|, cadena vacía ε, Σ*, Σ⁺, concatenación, lenguaje.'),
  h2('2.2 Autómata finito determinista'),
  p('Un AFD es una quíntupla M = (Q, Σ, δ, q₀, F), donde Q es un conjunto finito de estados, Σ el alfabeto, δ: Q × Σ → Q la función de transición (total), q₀ ∈ Q el estado inicial y F ⊆ Q el conjunto de estados de aceptación.'),
  p('Función de transición extendida: δ*(q, ε) = q y δ*(q, wa) = δ(δ*(q, w), a) para w ∈ Σ*, a ∈ Σ. Lenguaje aceptado: L(M) = { w ∈ Σ* : δ*(q₀, w) ∈ F }.'),
  pendiente('Citar la fuente (p. ej. Hopcroft et al., 2007; Sipser, 2013) y explicar el uso de clases de símbolos c: Σ → C con δ(q, a) = δ_C(q, c(a)).'),
  h2('2.3 Lenguajes regulares y cerradura bajo intersección'),
  pendiente('REDACCIÓN PROPIA con cita: lenguaje regular; construcción del autómata producto; enunciado de la cerradura.'),
  h2('2.4 Aritmética modular (Unidad 5)'),
  pendiente('REDACCIÓN PROPIA: congruencias módulo 10 y su uso en el dígito verificador de la cédula. PENDIENTE DE APROBACIÓN DOCENTE y de una fuente oficial del algoritmo.'),

  h1('3. Diseño de la solución'),
  h2('3.1 Requisitos funcionales y estado'),
  tabla(['Requisito', `Estado al ${D.CORTE}`], D.REQUISITOS, [3800, 5226]),
  h2('3.2 Modelo formal de los autómatas'),
  nota('Fuente: docs/modelo/M1-numerico.md a M4-contrasena.md. Las tablas deben coincidir celda por celda con src/automata/*.ts.'),
  h3('3.2.1 M₁ — campo numérico, L(M₁) = D⁺'),
  pendiente('Transcribir la quíntupla y la Tabla 1 del anteproyecto (Giordan Macas).'),
  tabla(['δ', 'dígito', 'otro'], [['→ q₀', '[ ]', '[ ]'], ['* q₁', '[ ]', '[ ]'], ['qₑ (error)', '[ ]', '[ ]']], [3000, 3013, 3013]),
  leyenda('Tabla 3.1. Función de transición de M₁ (por completar). → estado inicial, * aceptación.'),
  pendiente('Figura: diagrama de M₁ exportado con el botón «Descargar PNG» de la aplicación cuando exista el núcleo.'),
  h3('3.2.2 M₂ — cédula'),
  pendiente('PENDIENTE: decisiones de modelado (provincia, tercer dígito, dígito verificador), quíntupla, tabla, diagrama y trazas a mano.'),
  h3('3.2.3 M₃ — correo institucional'),
  pendiente('PENDIENTE: gramática simplificada aprobada, quíntupla, tabla, diagrama y trazas.'),
  h3('3.2.4 M₄ — contraseña (autómata producto)'),
  pendiente('PENDIENTE: componentes A₁, A₂, A₃, sus tablas y el producto; número de estados resultante.'),
  h2('3.3 Proposiciones'),
  h3('Proposición 1 (corrección de M₁)'),
  p('Enunciado: L(M₁) = D⁺.'),
  pendiente('DEMOSTRACIÓN PENDIENTE por inducción sobre |w| (Giordan Macas). Estructura en docs/modelo/proposiciones.md. Debe ser desarrollada, comprendida y verificada por el grupo.'),
  h3('Proposición 2 (cerradura bajo intersección)'),
  p('Enunciado: si L₁ = L(M₁) y L₂ = L(M₂) son regulares, entonces L₁ ∩ L₂ es regular.'),
  pendiente('DEMOSTRACIÓN PENDIENTE mediante el autómata producto y el lema δ*((p, q), w) = (δ₁*(p, w), δ₂*(q, w)).'),
  h3('Proposición 3 (integración de la Unidad 5)'),
  pendiente('PENDIENTE DE ELEGIR Y DE APROBACIÓN DOCENTE: opción A (detección de errores en ℤ₁₀) u opción B (regularidad con estados (posición, suma mod 10)).'),
  h2('3.4 Arquitectura'),
  figura('arquitectura.png', 600, 268),
  leyenda('Figura 3.1. Arquitectura del sistema: el núcleo decide; la interfaz y Cytoscape.js solo muestran.'),
  tabla(
    ['Módulo', 'Responsabilidad', 'Estado'],
    [
      ['src/core', 'Contrato de la quíntupla, clasificador, δ, δ*, producto', 'dfa.ts implementado por Leo Concha (10/10 pruebas); clasificador y producto pendientes'],
      ['src/automata', 'M₁–M₄ como datos', 'Pendiente'],
      ['src/complementary', 'Confirmación y dígito verificador', 'Pendiente'],
      ['src/integracion', 'Detecta las exportaciones del núcleo', 'Implementado'],
      ['src/visualization', 'AFD + recorrido → elementos de Cytoscape', 'Implementado y probado'],
      ['src/ui, App.tsx', 'Formulario, diagrama, tablas, mensajes', 'Implementado'],
      ['tests', 'Contrato, casos, proposiciones, cobertura', 'Infraestructura lista; casos parciales'],
    ],
    [2300, 4026, 2700],
  ),
  leyenda('Tabla 3.2. Módulos del sistema y estado real.'),
  h2('3.5 Correspondencia entre formalismo y software'),
  tabla(
    ['Elemento formal', 'Representación en el código', 'Verificación'],
    [
      ['Q', 'estados: readonly E[]', 'problemasQuintupla'],
      ['Σ, c: Σ → C', 'clasificar(simbolo) y clases', 'problemasClasificador con símbolos borde'],
      ['δ', 'delta: Record<E, Record<C, E>>', 'El compilador exige δ total; tests/core'],
      ['q₀, F ⊆ Q', 'inicial, aceptacion', 'problemasQuintupla'],
      ['δ*', 'deltaEstrella(m, q, w)', 'Definición recursiva en Σ^≤5'],
      ['L(M)', 'acepta(m, w)', 'Oráculos; Proposición 1'],
      ['r₀ … rₙ', 'ejecutar(m, w).estados', 'Ejemplo del anteproyecto'],
      ['M₁ × M₂', 'producto(m1, m2)', 'tests/core/product; Proposición 2'],
    ],
    [2000, 3800, 3226],
  ),
  leyenda('Tabla 3.3. Correspondencia (versión completa en docs/modelo/correspondencia.md).'),

  h1('4. Implementación'),
  h2('4.1 Tecnologías'),
  tabla(['Herramienta', 'Versión', 'Uso'], D.TECNOLOGIAS, [2400, 1800, 4826]),
  leyenda('Tabla 4.1. Tecnologías y versiones instaladas (package-lock.json).'),
  h2('4.2 Estructura del repositorio'),
  ...[
    'src/core/            contrato de la quíntupla, clasificador, δ/δ*, producto',
    'src/automata/        M₁–M₄ como datos',
    'src/complementary/   confirmación de contraseña, dígito verificador',
    'src/integracion/     detección de las exportaciones del núcleo',
    'src/visualization/   conversión AFD → Cytoscape',
    'src/ui/, src/App.tsx interfaz React',
    'tests/               pruebas automatizadas (Vitest)',
    'scripts/             medición de tiempos (npm run medir)',
    'docs/                modelo formal, guías, manuales, anexos, entrega final',
  ].map((l) => new Paragraph({ spacing: { line: 240 }, children: [new TextRun({ text: l, font: 'Courier New', size: 18 })] })),
  h2('4.3 Pseudocódigo'),
  pendiente('REDACCIÓN PROPIA (Matthew De la Cruz): pseudocódigo de Delta, DeltaEstrella, Ejecutar y Producto a partir del código implementado. Referencia orientativa: docs/guias/tareas-nucleo.md.'),
  h2('4.4 Interfaz de usuario'),
  figura('interfaz-escritorio.png', 520, 590),
  leyenda(`Figura 4.1. Interfaz real al ${D.CORTE}: los campos indican qué parte del núcleo falta.`),
  pendiente('Reemplazar o complementar con capturas cuando el núcleo esté implementado: campo aceptado, campo rechazado con posición del error, recorrido paso a paso y tabla δ.'),
  h2('4.5 Análisis de complejidad'),
  tabla(
    ['Algoritmo', 'Tiempo', 'Memoria adicional', 'Justificación'],
    [
      ['Delta', '[ ]', '[ ]', '[ ]'],
      ['DeltaEstrella / acepta', '[ ]', '[ ]', '[ ]'],
      ['Ejecutar (con traza)', '[ ]', '[ ]', '[ ]'],
      ['Producto (completo)', '[ ]', '[ ]', '[ ]'],
    ],
    [2400, 1500, 1800, 3326],
  ),
  leyenda('Tabla 4.2. Complejidad (completar y justificar; ver docs/modelo/pseudocodigo-complejidad.md).'),

  h1('5. Verificación y pruebas'),
  h2('5.1 Estrategia'),
  p('Las pruebas se escriben contra el contrato del núcleo (src/core/types.ts). Mientras una función o un autómata no existe, sus pruebas aparecen como omitidas con la etiqueta [PENDIENTE] y no se cuentan como aprobadas. Se usan tres tipos de comprobación: casos concretos (válidos, inválidos y límite), comprobaciones exhaustivas acotadas sobre Σ^≤k para las proposiciones, y verificación estructural de la quíntupla (q₀ ∈ Q, F ⊆ Q, δ total, estado de error sumidero).'),
  h2('5.2 Inventario y resultados'),
  tabla(
    ['Archivo', 'Aprob.', 'Omit.', 'Todo', 'Contenido'],
    D.PRUEBAS.porArchivo.map(([a, ok, om, td, c]) => [a, ok, om, td, c]),
    [3700, 800, 800, 800, 2926],
  ),
  leyenda(`Tabla 5.1. Resultado real de npm test al ${D.CORTE}: ${D.PRUEBAS.aprobadas} aprobadas, ${D.PRUEBAS.fallidas} fallidas, ${D.PRUEBAS.omitidas} omitidas y ${D.PRUEBAS.todo} sin escribir (total ${D.PRUEBAS.total}).`),
  pendiente('Actualizar esta tabla con la ejecución final (fecha, captura en docs/evidencias/). Objetivo: 0 omitidas y 0 todo.'),
  h2('5.3 Cobertura del núcleo'),
  p(D.PRUEBAS.cobertura),
  pendiente('Registrar la cobertura final real (líneas, funciones, ramas y sentencias) con captura de coverage/index.html.'),
  h2('5.4 Integración continua'),
  p('GitHub Actions ejecuta en cada pull request hacia main: instalación con npm ci, verificación de tipos, búsqueda de expresiones regulares en el núcleo (prohibidas), pruebas con umbral de cobertura del 70 % y compilación de producción. El reporte de cobertura se publica como artefacto.'),
  h2('5.5 Ejemplo del anteproyecto'),
  p('Primer caso de prueba obligatorio (tests/ejemplo-anteproyecto.test.ts): "2026" debe recorrer q₀ → q₁ → q₁ → q₁ → q₁ y ser aceptada; "20a6" debe recorrer q₀ → q₁ → q₁ → qₑ → qₑ y ser rechazada en la posición 3; ε debe ser rechazada.'),
  pendiente('Registrar el resultado real cuando el núcleo esté implementado (hoy: omitida, pendiente de M₁ y ejecutar).'),

  h1('6. Resultados y análisis'),
  h2('6.1 Tiempo de validación'),
  p('La medición se ejecuta con npm run medir (mediana de 30 repeticiones tras 5 de calentamiento, n = 10 a 100 000). A la fecha de corte solo existe la línea base (recorrer la cadena sin AFD), que se usó para comprobar la herramienta.'),
  tabla(
    ['n', 'Línea base (ms)', 'acepta M₁ (ms)', 'ejecutar M₁ (ms)'],
    [['10', '[ ]', '[ ]', '[ ]'], ['100', '[ ]', '[ ]', '[ ]'], ['1 000', '[ ]', '[ ]', '[ ]'], ['10 000', '[ ]', '[ ]', '[ ]'], ['100 000', '[ ]', '[ ]', '[ ]']],
    [1800, 2400, 2400, 2426],
  ),
  leyenda('Tabla 6.1. Completar con la salida de npm run medir en el equipo del grupo (anotar equipo, sistema operativo y versión de Node).'),
  pendiente('REDACCIÓN PROPIA: análisis de la tendencia frente a la complejidad Θ(n); gráfica de tiempo vs n.'),
  h2('6.2 Gestión del proyecto'),
  tabla(['Autor', 'Commits en main (sin fusiones)'], D.COMMITS.map(([a, n]) => [a, n]), [6026, 3000]),
  leyenda(`Tabla 6.2. Commits por autor al ${D.CORTE} (git shortlog -sne --no-merges main). Requisito: ≥ 20 commits de los integrantes.`),
  pendiente('Actualizar con el conteo final. Los commits de la IA no cuentan como contribución de los integrantes.'),
  tabla(['PR', 'Contenido', 'Estado'], D.PULL_REQUESTS, [900, 5926, 2200]),
  leyenda('Tabla 6.3. Pull requests del proyecto.'),

  h1('7. Conclusiones y trabajo futuro'),
  h2('7.1 Conclusiones'),
  pendiente('REDACCIÓN PROPIA: una conclusión por objetivo específico, basada solo en resultados verificados.'),
  h2('7.2 Trabajo futuro'),
  pendiente('REDACCIÓN PROPIA (p. ej. ampliar la gramática del correo, minimización de AFD, más campos).'),

  h1('Referencias'),
  nota('Formato APA 7. No se pudieron verificar en línea desde el entorno de trabajo: confirmar edición, año, editorial y DOI con el ejemplar consultado. Citar solo lo que se haya leído. Ordenar alfabéticamente la lista final.'),
  ...[...D.REFERENCIAS.libros, ...D.REFERENCIAS.articulos, ...D.REFERENCIAS.relacionados, ...D.REFERENCIAS.documentacion].sort((a, b) => a.localeCompare(b, 'es')).map(
    (r) => new Paragraph({ indent: { left: 720, hanging: 720 }, children: [new TextRun(r)] }),
  ),
  ...D.REFERENCIAS.pendientes.map((r) => pendiente(r)),

  h1('Anexo A. Coevaluación'),
  p('Cada integrante completa y firma su propio formato (escala 1 = nunca a 4 = siempre). Esta tabla consolida los promedios; no completar valores en nombre de otro integrante.'),
  tabla(
    ['Criterio', 'Leo', 'Giordan', 'Matthew', 'Anthony', 'Cristian', 'Diego'],
    [
      'Asistió y participó en las reuniones',
      'Cumplió las tareas en el plazo acordado',
      'Aportó al desarrollo matemático y a la simulación',
      'Contribuyó a la redacción y revisión',
      'Puede explicar y defender el trabajo completo',
      'Total (sobre 20)',
    ].map((c) => [c, '', '', '', '', '', '']),
    [3026, 1000, 1000, 1000, 1000, 1000, 1000],
  ),

  h1('Anexo B. Declaración de uso de herramientas de inteligencia artificial'),
  tabla(['Herramienta', 'Dónde se usó', 'Propósito', 'PR', 'Verificación realizada'], D.USO_IA, [1500, 2600, 1700, 600, 2626]),
  p('No se generaron con IA: la implementación del motor, del producto y de los cuatro autómatas; las tablas de transición aprobadas; las demostraciones; la redacción del informe y del artículo. [El grupo debe confirmar o corregir esta afirmación].'),
  p('Declaramos que la información anterior es verídica y que todos los integrantes comprendemos y podemos explicar el contenido entregado, incluidos los desarrollos matemáticos y el código.'),
  tabla(['Integrante', 'Firma'], D.INTEGRANTES.map((i) => [i.nombre, '']), [5026, 4000]),

  h1('Anexo C. Matriz de atención de observaciones'),
  tabla(['N.º', 'Observación', 'Acción tomada', 'Estado'], D.OBSERVACIONES, [600, 3200, 3826, 1400]),
  pendiente('Verificar con el acta de la Fase 1 que no falte ninguna observación (la N.º 4 está por confirmar) y completar la columna «Verificado por».'),
];

const doc = new Document({
  creator: 'Grupo 10',
  title: 'Informe técnico final — Grupo 10',
  styles: {
    default: { document: { run: { font: FUENTE, size: 24 }, paragraph: { spacing: { line: 360, lineRule: LineRuleType.AUTO, after: 120 } } } },
    paragraphStyles: [
      { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: FUENTE, size: 30, bold: true, color: '7A1F1F' }, paragraph: { spacing: { before: 240, after: 160 }, keepNext: true, outlineLevel: 0 } },
      { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: FUENTE, size: 26, bold: true, color: '1F3A5F' }, paragraph: { spacing: { before: 200, after: 120 }, keepNext: true, outlineLevel: 1 } },
      { id: 'Heading3', name: 'Heading 3', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: FUENTE, size: 24, bold: true }, paragraph: { spacing: { before: 160, after: 80 }, keepNext: true, outlineLevel: 2 } },
    ],
  },
  numbering: {
    config: [{ reference: 'vinetas', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] }],
  },
  sections: [
    {
      properties: { page: { margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 } } },
      footers: { default: new Footer({ children: [new Paragraph('')] }) },
      children: portada,
    },
    {
      properties: { page: { margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 }, pageNumbers: { start: 1 } } },
      footers: {
        default: new Footer({
          children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ children: [PageNumber.CURRENT], size: 20 })] })],
        }),
      },
      children: cuerpo,
    },
  ],
});

const salida = path.join(RAIZ, 'informe', 'Informe-Final-Grupo10.docx');
Packer.toBuffer(doc).then((b) => {
  fs.writeFileSync(salida, b);
  console.log('Generado', path.relative(process.cwd(), salida));
});
void ANCHO;
