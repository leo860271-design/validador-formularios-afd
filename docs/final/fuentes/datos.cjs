/**
 * Datos compartidos por los generadores del informe, del artículo y de la presentación.
 * Todo lo que aparece aquí es un dato real del repositorio (fecha de corte indicada) o un texto
 * marcado explícitamente como pendiente. Si cambia un resultado, actualizarlo aquí y regenerar.
 * Elaborado con asistencia de IA (Anexo B).
 */

const CORTE = '13 de diciembre de 2026';

const INSTITUCION = {
  universidad: 'ESCUELA SUPERIOR POLITÉCNICA DE CHIMBORAZO',
  facultad: 'FACULTAD DE INFORMÁTICA Y ELECTRÓNICA',
  carrera: 'CARRERA DE INGENIERÍA DE SOFTWARE',
  asignatura: 'MATEMÁTICA DISCRETA I — PAO 3',
  grupo: 'GRUPO 10',
  docente: 'Lcda. Miriam Ávila, Mg.',
  periodo: 'Septiembre 2026 – febrero 2027',
  ciudad: 'Riobamba – Ecuador',
  titulo:
    'Validador de Formularios Web implementado como Autómata Finito Determinista (AFD) con Generador Visual de Diagramas de Estados',
  repositorio: 'https://github.com/leo860271-design/validador-formularios-afd',
};

/** Nombres según la lista del líder. Confirmar ortografía con cada integrante. */
const INTEGRANTES = [
  { nombre: 'Leo Jahir Concha Vásquez', rol: 'Líder / Product Owner', issue: 1 },
  { nombre: 'Giordan Snaider Macas Poma', rol: 'Matemático / Modelador Formal', issue: 2 },
  { nombre: 'Matthew Eloy De la Cruz Trigero', rol: 'Desarrollador de Algoritmos', issue: 3 },
  { nombre: 'Anthony Israel Vinueza Alcivar', rol: 'Full Stack / UI', issue: 4 },
  { nombre: 'Cristian Geremy Cruz Aguilar', rol: 'QA Engineer', issue: 5 },
  { nombre: 'Diego Andres Shagnay Sepa', rol: 'Documentador / DevOps', issue: 6 },
];

/** Resultado real de `npm test` (Vitest 5.1.2) en la fecha de corte. */
const PRUEBAS = {
  total: 93,
  aprobadas: 35,
  fallidas: 0,
  omitidas: 44,
  todo: 14,
  porArchivo: [
    ['tests/helpers/infraestructura.test.ts', 7, 0, 0, 'Infraestructura de pruebas'],
    ['tests/visualization/toCytoscape.test.ts', 7, 0, 0, 'Diagrama: AFD → Cytoscape'],
    ['tests/ui/mensajes.test.ts', 6, 1, 0, 'Mensajes de aceptación/rechazo'],
    ['tests/ui/integracion.test.ts', 5, 0, 0, 'Integración interfaz ↔ motor'],
    ['tests/ejemplo-anteproyecto.test.ts', 0, 3, 0, 'Ejemplo del anteproyecto (M₁)'],
    ['tests/core/dfa.test.ts', 10, 0, 0, 'δ, δ*, aceptación, recorrido'],
    ['tests/core/product.test.ts', 0, 4, 0, 'Autómata producto'],
    ['tests/automata/numeric.test.ts', 0, 13, 0, 'M₁ numérico'],
    ['tests/automata/cedula.test.ts', 0, 7, 2, 'M₂ cédula'],
    ['tests/automata/email.test.ts', 0, 6, 3, 'M₃ correo'],
    ['tests/automata/password.test.ts', 0, 4, 3, 'M₄ contraseña'],
    ['tests/propositions/prop1-correccion-M1.test.ts', 0, 1, 0, 'Proposición 1'],
    ['tests/propositions/prop2-interseccion.test.ts', 0, 3, 0, 'Proposición 2'],
    ['tests/propositions/prop3-digito-verificador.test.ts', 0, 0, 2, 'Proposición 3'],
    ['tests/complementary/passwordMatch.test.ts', 0, 2, 1, 'Confirmación de contraseña'],
    ['tests/complementary/cedulaCheckDigit.test.ts', 0, 0, 3, 'Dígito verificador (U5)'],
  ],
  cobertura:
    '100 % de líneas (20/20), sentencias (20/20), funciones (4/4) y ramas (6/6) en src/core, src/automata y src/complementary. Solo existe src/core/dfa.ts: el porcentaje cambiará al agregar M₁–M₄, el producto y las validaciones complementarias. Umbral configurado: 70 %.',
};

/** Versiones instaladas (package-lock.json). */
const TECNOLOGIAS = [
  ['TypeScript', '7.0.2', 'Lenguaje del núcleo y de la interfaz (modo estricto)'],
  ['React', '19.3.1', 'Interfaz de usuario'],
  ['Vite', '8.4.2', 'Servidor de desarrollo y compilación'],
  ['Cytoscape.js', '3.35.1', 'Dibujo del diagrama de estados (no decide la aceptación)'],
  ['Vitest', '5.1.2', 'Pruebas automatizadas'],
  ['@vitest/coverage-v8', '5.1.2', 'Medición de cobertura'],
  ['Node.js', '≥ 22.12 (CI: 22)', 'Entorno de ejecución'],
  ['GitHub Actions', '—', 'Integración continua en cada pull request'],
];

/** Commits por autor en main (git shortlog -sne --no-merges), fecha de corte. */
const COMMITS = [
  ['Claude (asistente de IA, declarado en el Anexo B)', 42],
  ['Leo Concha (dos identidades de Git distintas)', 3],
  ['Giordan Macas', 0],
  ['Matthew De la Cruz', 0],
  ['Anthony Vinueza', 0],
  ['Cristian Cruz', 0],
  ['Diego Shagnay', 0],
];

const PULL_REQUESTS = [
  ['#7', 'Estructura inicial del proyecto', 'Fusionado'],
  ['#8', 'Contratos del núcleo AFD e infraestructura de pruebas', 'Fusionado'],
  ['#9', 'Interfaz web: validación en tiempo real, diagramas y recorrido', 'Fusionado'],
  ['#10', 'Modelo matemático: guía, proposiciones (estructura), correspondencia', 'Fusionado'],
  ['#11', 'Documentación: README, manuales, arquitectura, anexos', 'Fusionado'],
  ['#12', 'Revisión del software: PNG, medición de tiempos, guía del núcleo', 'Fusionado'],
  ['#13', 'Entregables: informe, artículo, presentación, referencias, estado', 'Fusionado'],
  ['#16', 'Cierre: PDF de los entregables y estado final', 'Fusionado'],
  ['#17', 'Guía de cierre del núcleo', 'Fusionado'],
  ['#18', 'Motor del AFD (Leo Concha) e integración con la interfaz', 'Fusionado'],
];

/** Requisitos funcionales y su estado real. */
const REQUISITOS = [
  ['Validador de campo numérico (M₁)', 'Interfaz y pruebas listas; AFD y motor pendientes del equipo'],
  ['Validador de cédula de 10 dígitos (M₂)', 'Interfaz y pruebas parciales listas; modelo y AFD pendientes'],
  ['Validador de correo institucional (M₃)', 'Interfaz y pruebas parciales listas; gramática y AFD pendientes'],
  ['Validador de contraseña (M₄, producto)', 'Interfaz y pruebas parciales listas; componentes y producto pendientes'],
  ['Confirmación de contraseña', 'Interfaz y pruebas listas; función pendiente'],
  ['Validación en tiempo real', 'Interfaz y motor implementados y probados juntos; faltan los AFD M₁–M₄'],
  ['Diagramas de estados automáticos', 'Implementado (Cytoscape.js), probado con datos de prueba'],
  ['Recorrido de cada carácter', 'Implementado (paso a paso, tablas sincronizadas)'],
  ['Estados inicial, final y de error', 'Implementado en diagrama y tabla δ'],
  ['Tabla de transiciones', 'Implementada (lee la tabla del AFD)'],
  ['Mensajes de aceptación y rechazo', 'Implementados y probados'],
  ['Dígito verificador en ℤ₁₀ (U5)', 'Pendiente de aprobación docente'],
];

/**
 * Referencias en APA 7. Estado: no fue posible verificarlas en línea desde el entorno de trabajo
 * (servicio de búsqueda bibliográfica no disponible). Son obras reales y conocidas, pero el grupo
 * debe confirmar edición, año, editorial y DOI contra el ejemplar o la base de datos que consulte.
 */
const REFERENCIAS = {
  libros: [
    'Epp, S. S. (2020). Discrete mathematics with applications (5th ed.). Cengage Learning.',
    'Grimaldi, R. P. (2004). Discrete and combinatorial mathematics: An applied introduction (5th ed.). Pearson Addison-Wesley.',
    'Hopcroft, J. E., Motwani, R., & Ullman, J. D. (2007). Introduction to automata theory, languages, and computation (3rd ed.). Pearson Addison-Wesley.',
    'Johnsonbaugh, R. (2018). Discrete mathematics (8th ed.). Pearson.',
    'Rosen, K. H. (2019). Discrete mathematics and its applications (8th ed.). McGraw-Hill Education.',
    'Sipser, M. (2013). Introduction to the theory of computation (3rd ed.). Cengage Learning.',
  ],
  articulos: [
    'Franz, M., Lopes, C. T., Huck, G., Dong, Y., Sumer, O., & Bader, G. D. (2016). Cytoscape.js: A graph theory library for visualisation and analysis. Bioinformatics, 32(2), 309–311. https://doi.org/10.1093/bioinformatics/btv557',
    'Rabin, M. O., & Scott, D. (1959). Finite automata and their decision problems. IBM Journal of Research and Development, 3(2), 114–125. https://doi.org/10.1147/rd.32.0114',
    'Thompson, K. (1968). Programming techniques: Regular expression search algorithm. Communications of the ACM, 11(6), 419–422. https://doi.org/10.1145/363347.363387',
  ],
  relacionados: [
    'Chakraborty, P., Saxena, P. C., & Katti, C. P. (2011). Fifty years of automata simulation: A review. ACM Inroads, 2(4), 59–70. https://doi.org/10.1145/2038876.2038893',
    "D'Antoni, L., Kini, D., Alur, R., Gulwani, S., Viswanathan, M., & Hartmann, B. (2015). How can automatic feedback help students construct automata? ACM Transactions on Computer-Human Interaction, 22(2), Artículo 9. https://doi.org/10.1145/2723163",
    'Rodger, S. H., & Finley, T. W. (2006). JFLAP: An interactive formal languages and automata package. Jones and Bartlett.',
  ],
  documentacion: [
    'Cytoscape Consortium. (s. f.). Cytoscape.js [Documentación]. Recuperado el [fecha de consulta] de https://js.cytoscape.org/',
    'GitHub. (s. f.). GitHub Actions documentation. Recuperado el [fecha de consulta] de https://docs.github.com/en/actions',
    'Meta Platforms. (s. f.). React [Documentación]. Recuperado el [fecha de consulta] de https://react.dev/',
    'Microsoft. (s. f.). TypeScript handbook. Recuperado el [fecha de consulta] de https://www.typescriptlang.org/docs/handbook/intro.html',
    'Vitest. (s. f.). Vitest [Documentación]. Recuperado el [fecha de consulta] de https://vitest.dev/',
  ],
  pendientes: [
    'Fuente oficial del algoritmo del dígito verificador de la cédula ecuatoriana (Registro Civil u otra norma oficial): por buscar.',
    'Edición en español de los libros de Matemática Discreta que el grupo consulte en la biblioteca de la ESPOCH: por confirmar.',
  ],
};

/** Registro de uso de IA (Anexo B). Solo hechos ocurridos; la verificación la completa el grupo. */
const USO_IA = [
  ['Claude (Anthropic)', 'Planificación inicial, requisitos, arquitectura y reparto de módulos', 'Orientación', '—', 'Pendiente (grupo)'],
  ['Claude (Anthropic)', 'Estructura inicial del repositorio (PR #7)', 'Andamiaje sin núcleo', '#7', 'Leo Concha: npm ci y npm run dev en local (según PR #7)'],
  ['Claude Code', 'Contratos del núcleo e infraestructura de pruebas', 'Tipos, pruebas de contrato, CI', '#8', 'CI en verde; pruebas validadas contra un núcleo desechable no incluido. Revisión humana: pendiente'],
  ['Claude Code', 'Interfaz, diagramas y recorrido', 'Componentes React y visualización', '#9', 'CI en verde; capturas con Playwright. Revisión humana: pendiente'],
  ['Claude Code', 'Guía de formalización y estructura de proposiciones', 'Plantillas y estrategias (sin demostraciones)', '#10', 'Pendiente (Giordan Macas)'],
  ['Claude Code', 'README, manuales, arquitectura y anexos', 'Documentación auxiliar', '#11', 'Pendiente (Diego Shagnay)'],
  ['Claude Code', 'Fusión de #8–#11 por encargo del líder', 'Integración', '—', 'CI y compilación verificados tras cada fusión'],
  ['Claude Code', 'Exportación PNG, medición de tiempos y guía de tareas del núcleo', 'Software y guía', '#12', 'Pendiente (Anthony Vinueza, Matthew De la Cruz)'],
  ['Claude Code', 'Estructura del informe, artículo, presentación, referencias y estado de la entrega', 'Plantillas con datos reales', '#13', 'Pendiente (Diego Shagnay, Leo Concha)'],
  ['Claude Code', 'Fusión de #12 y #13 por encargo del líder; PDF de las plantillas', 'Integración y exportación', '#16', 'CI y compilación verificadas tras cada fusión. Revisión humana: pendiente'],
  ['ChatGPT (OpenAI)', 'src/core/dfa.ts, implementado por Leo Concha (declarado por el autor)', 'Asistencia en la implementación del motor', '#18', 'Leo Concha: typecheck y 10/10 pruebas del motor; revisión de Claude Code'],
  ['Claude Code', 'Revisión de dfa.ts, prueba de integración interfaz ↔ motor, fusión de #18', 'Revisión e integración', '#18', 'Pruebas, tipos, compilación y CI ejecutados'],
  ['ChatGPT (OpenAI)', '[Completar por el grupo: otros usos]', '[Completar]', '—', '[Completar]'],
];

const OBSERVACIONES = [
  ['1', 'Demostrar las dos proposiciones (inducción en M₁ y cerradura bajo intersección)', 'Estructura, estrategia y pruebas automatizadas preparadas (PR #8, #10). Falta redactar las demostraciones', 'En curso'],
  ['2', 'Formalizar los tres autómatas restantes', 'Plantillas y decisiones pendientes (PR #10). Faltan quíntuplas y tablas', 'En curso'],
  ['3', 'Repositorio con historial distribuido entre los seis integrantes', 'Repositorio y plan de commits por integrante. Faltan los commits de los integrantes', 'En curso'],
  ['4', '[Por confirmar con el acta]', '—', 'Pendiente'],
  ['5', 'Completar la verificación del contenido elaborado con IA', 'Registro ampliado en el Anexo B. Falta la verificación del grupo', 'En curso'],
  ['—', 'Identificación del grupo (Grupo 10) y nombres', 'Unificados en README y documentos. Confirmar con cada integrante', 'En curso'],
];

module.exports = {
  CORTE, INSTITUCION, INTEGRANTES, PRUEBAS, TECNOLOGIAS, COMMITS, PULL_REQUESTS, REQUISITOS,
  REFERENCIAS, USO_IA, OBSERVACIONES,
};
