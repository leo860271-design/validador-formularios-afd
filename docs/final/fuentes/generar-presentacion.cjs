/**
 * Genera docs/final/presentacion/Defensa-Grupo10.pptx: estructura editable de 17 diapositivas para la
 * defensa. Tema, diseños (layouts) y secciones definidos aquí: los colores y fuentes se cambian en THEME.
 * Lo marcado en recuadros amarillos "[Completar …]" es contenido propio del grupo (demostraciones,
 * resultados finales, conclusiones). Las notas del orador indican quién expone cada diapositiva.
 *
 * Requiere pptxgenjs (no es dependencia del proyecto):
 *   npm install --no-save pptxgenjs && node docs/final/fuentes/generar-presentacion.cjs
 * Regenerar SOBRESCRIBE el archivo. Elaborado con asistencia de IA (Anexo B).
 */
const fs = require('fs');
const path = require('path');
const pptxgen = require('pptxgenjs');
const D = require('./datos.cjs');

const RAIZ = path.resolve(__dirname, '..');
const SALIDA = path.join(RAIZ, 'presentacion', 'Defensa-Grupo10.pptx');

const THEME = {
  name: 'ESPOCH Grupo 10',
  headFontFace: 'Cambria',
  bodyFontFace: 'Calibri',
  colors: {
    dk1: '1A1A1A', lt1: 'FFFFFF', dk2: '7A1F1F', lt2: 'F1F3F6',
    accent1: '7A1F1F', accent2: '1F3A5F', accent3: 'B8892B', accent4: '5B6B7B', accent5: 'FFF2B3', accent6: '2E7D32',
    hlink: '1F3A5F', folHlink: '5B6B7B',
  },
};

const pres = new pptxgen();
pres.layout = 'LAYOUT_WIDE'; // 13,333" × 7,5"
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.title = 'Defensa — Grupo 10';
pres.author = 'Grupo 10';
const C = pres.SchemeColor;
const W = 13.333;
const M = 0.6;

// ---------- Diseños (layouts) ----------
pres.defineSlideMaster({
  title: 'PORTADA',
  background: { color: THEME.colors.accent1 },
  objects: [
    { placeholder: { options: { name: 'title', type: 'title', x: M, y: 2.0, w: W - 2 * M, h: 1.9, fontSize: 36, bold: true, color: C.background1, valign: 'middle', align: 'left' }, text: '' } },
    { placeholder: { options: { name: 'body', type: 'body', x: M, y: 4.1, w: W - 2 * M, h: 2.6, fontSize: 16, color: C.background1, valign: 'top' }, text: '' } },
  ],
});
pres.defineSlideMaster({
  title: 'SECCION',
  background: { color: THEME.colors.accent2 },
  objects: [
    { placeholder: { options: { name: 'title', type: 'title', x: M + 1.6, y: 2.6, w: W - 2 * M - 1.6, h: 1.2, fontSize: 40, bold: true, color: C.background1, valign: 'middle', align: 'left' }, text: '' } },
    { placeholder: { options: { name: 'body', type: 'body', x: M + 1.6, y: 3.8, w: W - 2 * M - 1.6, h: 0.9, fontSize: 18, color: C.background1, valign: 'top' }, text: '' } },
  ],
  slideNumber: { x: W - M - 0.6, y: 6.95, w: 0.6, h: 0.3, fontSize: 10, color: C.background1, align: 'right' },
});
pres.defineSlideMaster({
  title: 'CONTENIDO',
  background: { color: THEME.colors.lt1 },
  margin: [0.5, M, 0.6, M],
  objects: [
    { placeholder: { options: { name: 'title', type: 'title', x: M, y: 0.35, w: W - 2 * M, h: 0.9, fontSize: 36, bold: true, color: C.accent1, valign: 'middle', margin: 0 }, text: '' } },
    { text: { text: 'Grupo 10 · Matemática Discreta I · ESPOCH', options: { x: M, y: 6.95, w: 6, h: 0.3, fontSize: 10, color: C.accent4, margin: 0 } } },
  ],
  slideNumber: { x: W - M - 0.6, y: 6.95, w: 0.6, h: 0.3, fontSize: 10, color: C.accent4, align: 'right' },
});

// ---------- Ayudas de composición ----------
let n = 0;
const id = (s) => `${s}-${++n}`;
const texto = (sl, t, o) => sl.addText(t, { isTextBox: true, fontSize: 16, color: C.text1, valign: 'top', objectName: id('texto'), ...o });
function tarjeta(sl, x, y, w, h, o = {}) {
  sl.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x, y, w, h, rectRadius: 0.12, fill: { color: o.fill ?? C.background2 }, line: { color: o.fill ?? C.background2, width: 0.75 },
    objectName: id('tarjeta'),
  });
}
/** Recuadro amarillo con borde discontinuo: contenido que debe escribir el grupo. */
function pendiente(sl, x, y, w, h, t, tam = 14) {
  sl.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x, y, w, h, rectRadius: 0.12, fill: { color: C.accent5 }, line: { color: C.accent3, width: 1.25, dashType: 'dash' }, objectName: id('pendiente'),
  });
  texto(sl, `[Completar: ${t}]`, { x: x + 0.2, y: y + 0.15, w: w - 0.4, h: h - 0.3, fontSize: tam, italic: true, color: C.text1, valign: 'middle' });
}
/** Círculo con un texto corto (número o iniciales): motivo visual de toda la presentación. */
function circulo(sl, x, y, d, t, color = C.accent1, tam = 16) {
  sl.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color }, line: { color, width: 0.75 }, objectName: id('circulo') });
  texto(sl, t, { x, y, w: d, h: d, fontSize: tam, bold: true, color: C.background1, align: 'center', valign: 'middle', margin: 0 });
}
const iniciales = (nombre) => nombre.split(' ').filter((_, i) => i === 0 || i === 2).map((p) => p[0]).join('');
const presenta = (quien, guion) => `Expone: ${quien}.\n${guion}`;
const img = (f) => path.join(RAIZ, 'figuras', f);
const nueva = (masterName, sectionTitle) => pres.addSlide({ masterName, sectionTitle });
const [LEO, GIORDAN, MATTHEW, ANTHONY, CRISTIAN, DIEGO] = D.INTEGRANTES.map((i) => i.nombre);

// ========== 1. Introducción ==========
pres.addSection({ title: 'Introducción' });
let s = nueva('PORTADA', 'Introducción');
s.addText(D.INSTITUCION.titulo, { placeholder: 'title' });
s.addText(
  [
    { text: `${D.INSTITUCION.universidad} · ${D.INSTITUCION.facultad}`, options: { breakLine: true } },
    { text: `${D.INSTITUCION.carrera} · ${D.INSTITUCION.asignatura}`, options: { breakLine: true } },
    { text: `${D.INSTITUCION.grupo} · Docente: ${D.INSTITUCION.docente}`, options: { breakLine: true } },
    { text: `${D.INSTITUCION.ciudad} · [Completar: fecha de la defensa]`, options: {} },
  ],
  { placeholder: 'body' },
);
s.addNotes(presenta(LEO, 'Saludo, nombre del proyecto y presentación del grupo (≈ 30 s).'));

s = nueva('CONTENIDO', 'Introducción');
s.addText('Equipo y responsabilidades', { placeholder: 'title' });
D.INTEGRANTES.forEach((p, i) => {
  const col = i % 3, fila = Math.floor(i / 3);
  const x = M + col * 4.1, y = 1.6 + fila * 2.55, w = 3.85, h = 2.25;
  tarjeta(s, x, y, w, h);
  circulo(s, x + 0.3, y + 0.35, 0.9, iniciales(p.nombre), fila === 0 ? C.accent1 : C.accent2, 18);
  texto(s, p.nombre, { x: x + 1.4, y: y + 0.25, w: w - 1.6, h: 0.9, fontSize: 15, bold: true, valign: 'middle', margin: 0 });
  texto(s, p.rol, { x: x + 1.4, y: y + 1.15, w: w - 1.6, h: 0.6, fontSize: 14, color: C.accent4, margin: 0 });
  texto(s, `Issue #${p.issue}`, { x: x + 1.4, y: y + 1.8, w: w - 1.6, h: 0.35, fontSize: 12, color: C.accent4, margin: 0 });
});
s.addNotes(presenta(LEO, 'Roles según el plan de trabajo; cada integrante expone su parte (ver notas de cada diapositiva).'));

s = nueva('CONTENIDO', 'Introducción');
s.addText('Problema y objetivos', { placeholder: 'title' });
tarjeta(s, M, 1.6, 5.8, 4.9, { fill: C.accent1 });
texto(s, 'Problema', { x: M + 0.35, y: 1.85, w: 5.1, h: 0.5, fontSize: 20, bold: true, color: C.background1, margin: 0 });
texto(s, 'Los formularios web validan sus campos con reglas opacas. Proponemos validarlos con autómatas finitos deterministas que se pueden demostrar, visualizar y recorrer carácter por carácter.', {
  x: M + 0.35, y: 2.45, w: 5.1, h: 2.2, fontSize: 16, color: C.background1, margin: 0,
});
const objetivos = [
  'Modelar cuatro campos como AFD (número, cédula, correo, contraseña)',
  'Demostrar propiedades de los autómatas (Proposiciones 1–3)',
  'Implementar el núcleo sin expresiones regulares ni librerías de autómatas',
  'Visualizar diagrama, tabla δ y recorrido en tiempo real',
];
objetivos.forEach((o, i) => {
  circulo(s, 7.0, 1.7 + i * 1.2, 0.6, String(i + 1), C.accent2);
  texto(s, o, { x: 7.8, y: 1.6 + i * 1.2, w: 4.9, h: 0.8, fontSize: 16, valign: 'middle', margin: 0 });
});
pendiente(s, M + 0.35, 5.0, 5.1, 1.2, 'motivación propia con un ejemplo de formulario real', 14);
s.addNotes(presenta(LEO, 'Plantear el problema y los objetivos del anteproyecto. Ajustar la redacción a la aprobada por la docente.'));

// ========== 2. Modelo formal ==========
pres.addSection({ title: 'Modelo formal' });
s = nueva('SECCION', 'Modelo formal');
circulo(s, M, 2.75, 1.2, '1', C.accent3, 28);
s.addText('Modelo formal', { placeholder: 'title' });
s.addText(`Expone: ${GIORDAN}`, { placeholder: 'body' });
s.addNotes(presenta(GIORDAN, 'Transición a la parte matemática.'));

s = nueva('CONTENIDO', 'Modelo formal');
s.addText('Autómata finito determinista', { placeholder: 'title' });
tarjeta(s, M, 1.6, 6.0, 4.9);
texto(
  s,
  [
    { text: 'M = (Q, Σ, δ, q₀, F)', options: { fontSize: 28, bold: true, color: C.accent1, breakLine: true } },
    { text: ' ', options: { fontSize: 10, breakLine: true } },
    { text: 'δ*(q, ε) = q', options: { fontSize: 20, breakLine: true } },
    { text: 'δ*(q, wa) = δ(δ*(q, w), a)', options: { fontSize: 20, breakLine: true } },
    { text: ' ', options: { fontSize: 10, breakLine: true } },
    { text: 'L(M) = { w ∈ Σ* : δ*(q₀, w) ∈ F }', options: { fontSize: 20, bold: true, color: C.accent2 } },
  ],
  { x: M + 0.4, y: 1.9, w: 5.2, h: 4.3, valign: 'middle', margin: 0 },
);
const ideas = [
  ['Clases de símbolos', 'δ se define sobre clases: δ(q, a) = δ_C(q, c(a)); así la tabla es pequeña.'],
  ['Estado de error', 'Estado sumidero no final: toda cadena que entra en él es rechazada.'],
  ['Autómata producto', 'Para combinar condiciones: F = F₁ × F₂ (cerradura bajo intersección).'],
];
ideas.forEach(([t, d], i) => {
  texto(s, t, { x: 7.1, y: 1.6 + i * 1.65, w: 5.6, h: 0.45, fontSize: 18, bold: true, color: C.accent2, margin: 0 });
  texto(s, d, { x: 7.1, y: 2.05 + i * 1.65, w: 5.6, h: 1.0, fontSize: 16, margin: 0 });
});
s.addNotes(presenta(GIORDAN, 'Definición formal (Hopcroft et al., 2007; Sipser, 2013) y las tres ideas que usa el proyecto.'));

s = nueva('CONTENIDO', 'Modelo formal');
s.addText('Los cuatro autómatas', { placeholder: 'title' });
const automatas = [
  ['M₁', 'Número', 'Una o más cifras decimales'],
  ['M₂', 'Cédula', '10 dígitos; dígito verificador módulo 10 (pendiente de aprobación)'],
  ['M₃', 'Correo institucional', 'usuario@dominio institucional'],
  ['M₄', 'Contraseña', 'Producto de AFD de componentes (longitud, tipos de carácter)'],
];
automatas.forEach(([m, nom, d], i) => {
  const x = M + i * 3.07, w = 2.85;
  tarjeta(s, x, 1.6, w, 3.3);
  circulo(s, x + (w - 0.9) / 2, 1.85, 0.9, m, C.accent1, 20);
  texto(s, nom, { x: x + 0.2, y: 2.9, w: w - 0.4, h: 0.5, fontSize: 18, bold: true, align: 'center', margin: 0 });
  texto(s, d, { x: x + 0.2, y: 3.45, w: w - 0.4, h: 1.3, fontSize: 14, color: C.accent4, align: 'center', margin: 0 });
});
pendiente(s, M, 5.25, W - 2 * M, 1.3, 'diagrama y tabla δ de un autómata representativo (exportar el PNG desde la aplicación con «Descargar PNG»)', 14);
s.addNotes(presenta(GIORDAN, 'Las descripciones son de alcance; las quíntuplas definitivas las fija el grupo (docs/modelo/M1–M4). La confirmación de la confirmación de contraseña es una validación complementaria, no un AFD.'));

s = nueva('CONTENIDO', 'Modelo formal');
s.addText('Proposiciones', { placeholder: 'title' });
const props = [
  ['Proposición 1', 'Corrección de M₁ (inducción sobre |w|)'],
  ['Proposición 2', 'Autómata producto: L(M₁ × M₂) = L(M₁) ∩ L(M₂)'],
  ['Proposición 3', 'Dígito verificador de la cédula (opción por aprobar)'],
];
props.forEach(([t, d], i) => {
  const x = M + i * 4.1, w = 3.85;
  texto(s, t, { x, y: 1.55, w, h: 0.45, fontSize: 18, bold: true, color: C.accent2, margin: 0 });
  texto(s, d, { x, y: 2.0, w, h: 0.8, fontSize: 14, color: C.accent4, margin: 0 });
  pendiente(s, x, 2.95, w, 3.6, 'enunciado aprobado e idea central de la demostración (redacción propia)', 14);
});
s.addNotes(presenta(GIORDAN, 'Exponer solo la idea de cada demostración; la versión completa está en el informe. No usar demostraciones no revisadas por el grupo.'));

// ========== 3. Implementación ==========
pres.addSection({ title: 'Implementación' });
s = nueva('SECCION', 'Implementación');
circulo(s, M, 2.75, 1.2, '2', C.accent3, 28);
s.addText('Implementación', { placeholder: 'title' });
s.addText(`Exponen: ${MATTHEW} y ${ANTHONY}`, { placeholder: 'body' });
s.addNotes(presenta(MATTHEW, 'Transición a la implementación.'));

s = nueva('CONTENIDO', 'Implementación');
s.addText('Arquitectura', { placeholder: 'title' });
s.addImage({ path: img('arquitectura.png'), x: M, y: 1.55, w: 9.6, h: 9.6 * (860 / 1920), altText: 'Diagrama de arquitectura: núcleo, integración, visualización e interfaz', objectName: id('figura') });
texto(
  s,
  [
    { text: 'El núcleo decide', options: { bold: true, color: C.accent1, breakLine: true } },
    { text: 'Solo el núcleo acepta o rechaza; la interfaz muestra.', options: { breakLine: true } },
    { text: ' ', options: { fontSize: 8, breakLine: true } },
    { text: 'Contratos tipados', options: { bold: true, color: C.accent1, breakLine: true } },
    { text: 'Las pruebas se escriben contra src/core/types.ts.', options: {} },
  ],
  { x: 10.5, y: 1.6, w: 2.25, h: 4.2, fontSize: 14, margin: 0 },
);
s.addNotes(presenta(ANTHONY, 'Recorrer la figura de izquierda a derecha: núcleo (equipo), integración, visualización con Cytoscape.js, interfaz React.'));

s = nueva('CONTENIDO', 'Implementación');
s.addText('Algoritmo de aceptación', { placeholder: 'title' });
tarjeta(s, M, 1.6, 6.2, 4.9, { fill: C.accent2 });
texto(
  s,
  [
    'Acepta(M, w):',
    '  q ← q₀',
    '  para cada símbolo a de w:',
    '    q ← δ(q, clase(a))',
    '  devolver q ∈ F',
  ].map((l, i, a) => ({ text: l, options: { breakLine: i < a.length - 1 } })),
  { x: M + 0.4, y: 1.9, w: 5.4, h: 2.6, fontFace: 'Courier New', fontSize: 18, color: C.background1, margin: 0 },
);
texto(s, 'Pseudocódigo orientativo (docs/guias/tareas-nucleo.md)', { x: M + 0.4, y: 5.7, w: 5.4, h: 0.5, fontSize: 12, italic: true, color: C.background1, margin: 0 });
circulo(s, 7.3, 1.7, 1.5, 'Θ(n)', C.accent1, 22);
texto(s, 'Una transición por símbolo, cada una en tiempo constante (búsqueda en tabla).', { x: 9.0, y: 1.7, w: 3.7, h: 1.5, fontSize: 16, valign: 'middle', margin: 0 });
pendiente(s, 7.3, 3.6, 5.4, 2.9, `implementación del núcleo hecha por el grupo y medición con npm run medir (${MATTHEW})`, 14);
s.addNotes(presenta(MATTHEW, 'Explicar el recorrido y la complejidad. Mostrar el código real del núcleo cuando esté implementado; no mostrar código que no sea del grupo.'));

s = nueva('CONTENIDO', 'Implementación');
s.addText('Interfaz', { placeholder: 'title' });
const hEsc = 5.0;
s.addImage({ path: img('interfaz-escritorio.png'), x: M, y: 1.5, w: hEsc * (2560 / 2904), h: hEsc, altText: 'Captura de la interfaz en escritorio', objectName: id('figura') });
s.addImage({ path: img('interfaz-movil.png'), x: M + 4.75, y: 1.5, w: hEsc * (780 / 1688), h: hEsc, altText: 'Captura de la interfaz en móvil', objectName: id('figura') });
const ui = ['Validación en tiempo real', 'Diagrama de estados con el estado actual resaltado', 'Tabla δ y quíntupla', 'Recorrido paso a paso', 'Exportación del diagrama a PNG', 'Diseño adaptable a móvil'];
ui.forEach((t, i) => {
  circulo(s, 8.1, 1.6 + i * 0.8, 0.45, String(i + 1), C.accent2, 12);
  texto(s, t, { x: 8.75, y: 1.55 + i * 0.8, w: 4.0, h: 0.55, fontSize: 16, valign: 'middle', margin: 0 });
});
texto(s, `Capturas del ${D.CORTE}: el núcleo aún muestra «pendiente».`, { x: M, y: 6.55, w: 8, h: 0.35, fontSize: 11, italic: true, color: C.accent4, margin: 0 });
s.addNotes(presenta(ANTHONY, 'Reemplazar las capturas por unas con el núcleo funcionando (node docs/final/fuentes/capturar-interfaz.cjs).'));

// ========== 4. Verificación ==========
pres.addSection({ title: 'Verificación' });
s = nueva('SECCION', 'Verificación');
circulo(s, M, 2.75, 1.2, '3', C.accent3, 28);
s.addText('Verificación y resultados', { placeholder: 'title' });
s.addText(`Expone: ${CRISTIAN}`, { placeholder: 'body' });
s.addNotes(presenta(CRISTIAN, 'Transición a pruebas y resultados.'));

s = nueva('CONTENIDO', 'Verificación');
s.addText('Pruebas automatizadas', { placeholder: 'title' });
const cifras = [
  [String(D.PRUEBAS.aprobadas), 'aprobadas', C.accent6],
  [String(D.PRUEBAS.fallidas), 'fallidas', C.accent1],
  [String(D.PRUEBAS.omitidas), 'omitidas (faltan los AFD)', C.accent4],
  [String(D.PRUEBAS.todo), 'por escribir', C.accent3],
];
cifras.forEach(([v, et, col], i) => {
  const x = M + i * 3.07, w = 2.85;
  tarjeta(s, x, 1.6, w, 2.3);
  texto(s, v, { x, y: 1.75, w, h: 1.2, fontSize: 60, bold: true, color: col, align: 'center', valign: 'middle', fontFace: THEME.headFontFace, margin: 0 });
  texto(s, et, { x: x + 0.15, y: 3.0, w: w - 0.3, h: 0.7, fontSize: 14, color: C.accent4, align: 'center', margin: 0 });
});
texto(s, `npm test al ${D.CORTE} · cobertura del núcleo 100 % de 20 líneas (solo el motor) · meta: ≥ 70 % de líneas`, { x: M, y: 4.1, w: W - 2 * M, h: 0.45, fontSize: 14, italic: true, color: C.accent4, margin: 0 });
pendiente(s, M, 4.75, W - 2 * M, 1.8, 'resultados finales reales: pruebas aprobadas, cobertura de src/core, src/automata y src/complementary, y tiempos medidos', 16);
s.addNotes(presenta(CRISTIAN, 'Las cifras de arriba son reales a la fecha de corte; reemplazarlas por la última ejecución de npm test (incluye la cobertura) antes de la defensa.'));

s = nueva('CONTENIDO', 'Verificación');
s.addText('Demostración en vivo', { placeholder: 'title' });
const demo = [
  ['Número', '«2026» → aceptada; «20a6» → error en el 3.er carácter'],
  ['Cédula', '[cédula de ejemplo válida acordada por el grupo]'],
  ['Correo', '[correo institucional de ejemplo]'],
  ['Contraseña', 'débil → rechazada; fuerte y confirmada → aceptada'],
];
demo.forEach(([t, d], i) => {
  const y = 1.6 + i * 1.2;
  circulo(s, M, y, 0.8, String(i + 1), C.accent1, 18);
  texto(s, t, { x: M + 1.1, y, w: 2.6, h: 0.8, fontSize: 18, bold: true, valign: 'middle', margin: 0 });
  texto(s, d, { x: M + 3.8, y, w: 8.3, h: 0.8, fontSize: 16, valign: 'middle', margin: 0, highlight: d.startsWith('[') ? THEME.colors.accent5 : undefined });
});
texto(s, 'Plan B: video o capturas por si falla la red o el equipo.', { x: M, y: 6.4, w: 10, h: 0.4, fontSize: 14, italic: true, color: C.accent4, margin: 0 });
s.addNotes(presenta(`${CRISTIAN} (con ${ANTHONY} en el equipo)`, 'Ensayar la demostración con npm run dev. Mostrar el recorrido y el estado de error. Los resultados de los ejemplos deben comprobarse con el núcleo real antes de la defensa.'));

// ========== 5. Cierre ==========
pres.addSection({ title: 'Cierre' });
s = nueva('CONTENIDO', 'Cierre');
s.addText('Proceso y herramientas', { placeholder: 'title' });
const proceso = [
  ['GitHub', 'Ramas por funcionalidad, pull requests revisados e issues por integrante'],
  ['Integración continua', 'GitHub Actions: tipos, prohibición de expresiones regulares en el núcleo, pruebas y cobertura'],
  ['Uso de IA declarado', 'Claude, Claude Code y ChatGPT registrados en el Anexo B con su verificación'],
];
proceso.forEach(([t, d], i) => {
  const x = M + i * 4.1, w = 3.85;
  tarjeta(s, x, 1.6, w, 2.9);
  circulo(s, x + 0.3, 1.85, 0.7, String(i + 1), C.accent2, 16);
  texto(s, t, { x: x + 1.15, y: 1.85, w: w - 1.35, h: 0.7, fontSize: 18, bold: true, valign: 'middle', margin: 0 });
  texto(s, d, { x: x + 0.3, y: 2.75, w: w - 0.6, h: 1.6, fontSize: 15, margin: 0 });
});
pendiente(s, M, 4.85, W - 2 * M, 1.7, 'commits y pull requests finales por integrante (git shortlog -sne) y verificación del contenido asistido por IA', 15);
s.addNotes(presenta(DIEGO, 'Mostrar el historial real del repositorio. Declarar el uso de IA tal como figura en el Anexo B.'));

s = nueva('CONTENIDO', 'Cierre');
s.addText('Conclusiones y trabajo futuro', { placeholder: 'title' });
pendiente(s, M, 1.6, 7.4, 4.9, 'tres conclusiones propias respaldadas por los resultados reales', 18);
texto(s, 'Trabajo futuro', { x: 8.4, y: 1.6, w: 4.3, h: 0.5, fontSize: 20, bold: true, color: C.accent2, margin: 0 });
pendiente(s, 8.4, 2.25, 4.3, 4.25, 'líneas de trabajo futuro (p. ej., minimización de AFD, otros campos)', 15);
s.addNotes(presenta(LEO, 'Cerrar con las conclusiones acordadas por el grupo.'));

s = nueva('PORTADA', 'Cierre');
s.addText('Gracias. ¿Preguntas?', { placeholder: 'title' });
s.addText(
  [
    { text: `Repositorio: ${D.INSTITUCION.repositorio}`, options: { breakLine: true } },
    { text: 'Referencias principales: Rosen (2019); Hopcroft, Motwani y Ullman (2007); Sipser (2013).', options: { breakLine: true } },
    { text: 'Lista completa en APA 7: docs/final/referencias.md', options: {} },
  ],
  { placeholder: 'body' },
);
s.addNotes(presenta('todo el grupo', 'Preguntas: cada integrante responde sobre su parte.'));

(async () => {
  fs.mkdirSync(path.dirname(SALIDA), { recursive: true });
  await pres.writeFile({ fileName: SALIDA });
  const tema = process.env.APLICAR_TEMA; // ruta a apply_theme.js de la skill pptx, si está disponible
  if (tema) await require(tema).applyTheme(SALIDA, THEME);
  else console.warn('Aviso: sin APLICAR_TEMA, los colores del tema quedan con la paleta estándar de Office.');
  console.log('Generado', path.relative(process.cwd(), SALIDA));
})();
