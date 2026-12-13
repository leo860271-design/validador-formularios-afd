/**
 * Genera docs/final/articulo/Articulo-IEEE-Grupo10.docx: plantilla editable con la estructura de un
 * artículo de conferencia IEEE (título y autores a una columna; cuerpo a dos columnas; Times 10 pt).
 * Antes de enviar, verificar el formato con la plantilla oficial de IEEE o la que indique la docente.
 * Regenerar SOBRESCRIBE el archivo. Uso: node docs/final/fuentes/generar-articulo.cjs
 * Elaborado con asistencia de IA (Anexo B).
 */
const fs = require('fs');
const path = require('path');
const {
  AlignmentType, BorderStyle, Document, ImageRun, LineRuleType, Packer, Paragraph, SectionType, ShadingType,
  Table, TableCell, TableRow, TextRun, WidthType,
} = require('docx');
const D = require('./datos.cjs');

const RAIZ = path.resolve(__dirname, '..');
const F = 'Times New Roman';
const COL = 4896; // ancho de una columna en DXA (Letter, márgenes 0,625", separación 0,25")

const r = (text, o = {}) => new TextRun({ text, font: F, size: 20, ...o });
const par = (hijos, o = {}) =>
  new Paragraph({ alignment: AlignmentType.JUSTIFIED, spacing: { line: 240, lineRule: LineRuleType.AUTO, after: 60 }, indent: { firstLine: 202 }, ...o, children: hijos });
const t = (s) => par([r(s)]);
const pend = (s) => par([r(`[${s}]`, { highlight: 'yellow', italics: true })]);
const seccion = (s) =>
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 160, after: 80 }, keepNext: true, children: [r(s.toUpperCase(), { size: 20 })] });
const subseccion = (s) => new Paragraph({ spacing: { before: 100, after: 60 }, keepNext: true, children: [r(s, { italics: true })] });
const leyenda = (s) => new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 100 }, children: [r(s, { size: 16 })] });

const borde = { style: BorderStyle.SINGLE, size: 4, color: '000000' };
function tabla(enc, filas, anchos) {
  const celda = (x, i, c) =>
    new TableCell({
      borders: { top: borde, bottom: borde, left: borde, right: borde },
      width: { size: anchos[i], type: WidthType.DXA },
      shading: c ? { type: ShadingType.CLEAR, color: 'auto', fill: 'EEEEEE' } : undefined,
      margins: { top: 30, bottom: 30, left: 60, right: 60 },
      children: [new Paragraph({ children: [r(String(x), { size: 16, bold: c, highlight: /^\[.*\]$/.test(String(x)) ? 'yellow' : undefined })] })],
    });
  return new Table({
    width: { size: anchos.reduce((a, b) => a + b, 0), type: WidthType.DXA },
    columnWidths: anchos,
    rows: [new TableRow({ children: enc.map((x, i) => celda(x, i, true)) }), ...filas.map((f) => new TableRow({ children: f.map((x, i) => celda(x, i, false)) }))],
  });
}

const encabezado = [
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 200 }, children: [r(D.INSTITUCION.titulo, { size: 48 })] }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 60 },
    children: [r(D.INTEGRANTES.map((i) => i.nombre).join(', '), { size: 22 })],
  }),
  new Paragraph({ alignment: AlignmentType.CENTER, children: [r('Carrera de Ingeniería de Software, Facultad de Informática y Electrónica', { size: 20, italics: true })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, children: [r('Escuela Superior Politécnica de Chimborazo (ESPOCH), Riobamba, Ecuador', { size: 20, italics: true })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 240 }, children: [r('[correos institucionales de los autores]', { size: 20, highlight: 'yellow' })] }),
];

const refsIEEE = [
  'K. H. Rosen, Discrete Mathematics and Its Applications, 8th ed. McGraw-Hill Education, 2019.',
  'R. Johnsonbaugh, Discrete Mathematics, 8th ed. Pearson, 2018.',
  'R. P. Grimaldi, Discrete and Combinatorial Mathematics: An Applied Introduction, 5th ed. Pearson Addison-Wesley, 2004.',
  'J. E. Hopcroft, R. Motwani, and J. D. Ullman, Introduction to Automata Theory, Languages, and Computation, 3rd ed. Pearson Addison-Wesley, 2007.',
  'M. Sipser, Introduction to the Theory of Computation, 3rd ed. Cengage Learning, 2013.',
  'M. O. Rabin and D. Scott, "Finite automata and their decision problems," IBM J. Res. Dev., vol. 3, no. 2, pp. 114–125, 1959, doi: 10.1147/rd.32.0114.',
  'M. Franz et al., "Cytoscape.js: A graph theory library for visualisation and analysis," Bioinformatics, vol. 32, no. 2, pp. 309–311, 2016, doi: 10.1093/bioinformatics/btv557.',
  'S. H. Rodger and T. W. Finley, JFLAP: An Interactive Formal Languages and Automata Package. Jones and Bartlett, 2006.',
  'L. D\'Antoni et al., "How can automatic feedback help students construct automata?," ACM Trans. Comput.-Hum. Interact., vol. 22, no. 2, Art. no. 9, 2015, doi: 10.1145/2723163.',
  'P. Chakraborty, P. C. Saxena, and C. P. Katti, "Fifty years of automata simulation: A review," ACM Inroads, vol. 2, no. 4, pp. 59–70, 2011, doi: 10.1145/2038876.2038893.',
];

const cuerpo = [
  par([r('Abstract—', { bold: true, italics: true, size: 18 }), r('[150–250 palabras, redacción propia con resultados reales finales.]', { bold: true, size: 18, highlight: 'yellow' })], { indent: { firstLine: 0 } }),
  par([r('Index Terms—', { bold: true, italics: true, size: 18 }), r('[autómata finito determinista, validación de formularios, autómata producto, aritmética modular]', { bold: true, size: 18, highlight: 'yellow' })], { indent: { firstLine: 0 } }),

  seccion('I. Introducción'),
  pend('Redacción propia: motivación, problema, contribución y organización del artículo (≈ ½ página).'),

  seccion('II. Fundamentos y trabajos relacionados'),
  t('Un AFD es una quíntupla M = (Q, Σ, δ, q₀, F) y acepta w si y solo si δ*(q₀, w) ∈ F [4], [5].'),
  pend('Redacción propia: lenguajes regulares, cerradura bajo intersección, aritmética modular [1]–[3]. Trabajos relacionados: simuladores y herramientas educativas de autómatas [8]–[10]; indicar en qué se diferencia este proyecto (validación de formularios reales y recorrido carácter por carácter).'),

  seccion('III. Modelo formal'),
  pend('M₁–M₄: una tabla y un diagrama representativos; resumen de las demostraciones de las Proposiciones 1–3 (las completas van en el informe).'),
  tabla(['δ', 'dígito', 'otro'], [['→ q₀', '[ ]', '[ ]'], ['* q₁', '[ ]', '[ ]'], ['qₑ', '[ ]', '[ ]']], [1632, 1632, 1632]),
  leyenda('TABLA I. Función de transición de M₁ (por completar).'),

  seccion('IV. Implementación'),
  t('El núcleo (TypeScript) es el único que decide la aceptación; la interfaz (React) y Cytoscape.js [7] solo muestran el diagrama, el recorrido y la tabla δ (Fig. 1). Las pruebas se escriben contra un contrato de tipos y se ejecutan con Vitest en GitHub Actions.'),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { line: 240, lineRule: LineRuleType.AUTO, before: 60 },
    children: [new ImageRun({ type: 'png', data: fs.readFileSync(path.join(RAIZ, 'figuras', 'arquitectura.png')), transformation: { width: 320, height: 143 } })],
  }),
  leyenda('Fig. 1. Arquitectura del sistema.'),
  pend('Redacción propia: correspondencia formalismo ↔ software y complejidad Θ(n) justificada.'),

  seccion('V. Evaluación'),
  tabla(
    ['Indicador', `Valor al ${D.CORTE}`],
    [
      ['Pruebas aprobadas', String(D.PRUEBAS.aprobadas)],
      ['Pruebas fallidas', String(D.PRUEBAS.fallidas)],
      ['Pruebas omitidas (faltan AFD)', String(D.PRUEBAS.omitidas)],
      ['Pruebas sin escribir (todo)', String(D.PRUEBAS.todo)],
      ['Cobertura del núcleo', '100 % de 20 líneas (solo dfa.ts)'],
      ['Valores finales', '[completar]'],
    ],
    [3200, 1696],
  ),
  leyenda('TABLA II. Resultados de npm test (reemplazar por los finales).'),
  pend('Redacción propia: resultados finales reales (pruebas, cobertura ≥ 70 %, tiempos de npm run medir) y su análisis.'),

  seccion('VI. Conclusiones'),
  pend('Redacción propia: conclusiones y trabajo futuro.'),

  seccion('Referencias'),
  ...refsIEEE.map(
    (x, i) =>
      new Paragraph({ spacing: { after: 40 }, indent: { left: 360, hanging: 360 }, children: [r(`[${i + 1}] `, { size: 16 }), r(x, { size: 16 })] }),
  ),
  new Paragraph({ children: [r('[Verificar cada referencia con la fuente consultada; agregar la documentación oficial citada.]', { size: 16, highlight: 'yellow' })] }),
];

const pagina = { size: { width: 12240, height: 15840 }, margin: { top: 1080, bottom: 1440, left: 900, right: 900 } };
const doc = new Document({
  creator: 'Grupo 10',
  title: 'Artículo IEEE — Grupo 10',
  styles: { default: { document: { run: { font: F, size: 20 } } } },
  sections: [
    { properties: { page: pagina }, children: encabezado },
    { properties: { type: SectionType.CONTINUOUS, page: pagina, column: { count: 2, space: 360, equalWidth: true } }, children: cuerpo },
  ],
});

const salida = path.join(RAIZ, 'articulo', 'Articulo-IEEE-Grupo10.docx');
Packer.toBuffer(doc).then((b) => {
  fs.writeFileSync(salida, b);
  console.log('Generado', path.relative(process.cwd(), salida));
});
void COL;
