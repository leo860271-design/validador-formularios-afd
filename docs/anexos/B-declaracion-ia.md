# Anexo B — Declaración de uso de herramientas de IA

> Registrar **cada** uso, incluso los menores. La columna “Cómo se verificó” la completa el grupo
> **después** de revisar el resultado: quién lo revisó, qué comprobó y con qué evidencia
> (prueba ejecutada, cálculo a mano, revisión del PR). Mientras diga _pendiente_ no está verificado.
> Los commits hechos con IA tienen como autor “Claude” y la línea `Co-Authored-By: Claude`, por lo que
> se distinguen en el historial de los commits de los integrantes.

| N.º | Herramienta | Sección o archivo donde se usó | Propósito | PR | Cómo se verificó el resultado |
|---|---|---|---|---|---|
| 1 | Claude (Anthropic) | Planificación del proyecto (requisitos, arquitectura, reparto de módulos, ramas) | Orientación y organización | — | _pendiente_ |
| 2 | Claude (Anthropic) | Estructura inicial del repositorio: configuración (Vite, TypeScript, Vitest, CI), plantillas de archivos, README inicial | Generar el andamiaje sin el núcleo algorítmico | #7 | Comprobado localmente por Leo Concha (`npm ci`, `npm run dev`), según el PR #7. _Completar_ |
| 3 | Claude (Anthropic) | `src/core/types.ts`, `src/integracion/nucleo.ts`, encabezados de `src/core`, `src/automata`, `src/complementary` | Contrato de tipos y firmas del núcleo (sin implementar el motor) | #8 | _pendiente_ |
| 4 | Claude (Anthropic) | `tests/helpers`, `tests/fixtures`, pruebas de contrato en `tests/core`, `tests/automata`, `tests/propositions`, `tests/complementary`, `tests/ejemplo-anteproyecto.test.ts`, `tests/README.md` | Infraestructura de pruebas y pruebas que se activan con el núcleo | #8 | _pendiente_ |
| 5 | Claude (Anthropic) | `.github/workflows/ci.yml` | Bloqueo de expresiones regulares en el núcleo, artefacto de cobertura | #8 | _pendiente_ |
| 6 | Claude (Anthropic) | `docs/guias/contratos-nucleo.md` | Guía de contratos, ejemplo pequeño y lista de revisión | #8 | _pendiente_ |
| 7 | Claude (Anthropic) | `src/visualization/toCytoscape.ts`, `src/ui/**`, `src/App.tsx`, `tests/visualization`, `tests/ui` | Interfaz, diagramas, recorrido paso a paso, mensajes | #9 | _pendiente_ |
| 8 | Claude (Anthropic) | `docs/modelo/guia-formalizacion.md`, plantillas `M1`–`M4`, `proposiciones.md` (estructura y estrategia), `correspondencia.md`, `pseudocodigo-complejidad.md` | Plantillas y estrategias; **las demostraciones no fueron generadas** | #10 | _pendiente_ |
| 9 | Claude (Anthropic) | README, `docs/manual-*.md`, `docs/arquitectura.md`, `docs/final/plantilla-*.md`, `docs/seguimiento/plan-trabajo.md`, anexos | Documentación auxiliar y plantillas | #11 | _pendiente_ |
| 10 | Claude Code | Fusión de los PR #8, #9, #10 y #11 en `main` (merge commit), por encargo del líder | Integración | #8–#11 | Antes de cada fusión: sin conflictos y CI en verde; después: `npm ci`, verificación de tipos, compilación y `npm test` en `main`. Revisión humana: _pendiente_ |
| 11 | Claude Code | `src/ui/validacion.ts`, `StateDiagram.tsx` (Centrar, Descargar PNG), `scripts/medicion.medir.ts`, `docs/guias/tareas-nucleo.md`, plantillas de issues | Mejoras de interfaz, medición de tiempos y guía de tareas del núcleo (pseudocódigo orientativo, sin implementar el núcleo) | #12 | Verificación de tipos, compilación y pruebas; exportación PNG probada con Playwright. Revisión humana: _pendiente_ |
| 12 | Claude Code | `docs/final/informe`, `docs/final/articulo`, `docs/final/presentacion`, `docs/final/fuentes`, `docs/final/figuras`, `docs/final/referencias.md`, `ESTADO-ENTREGA.md` | Estructuras editables con datos reales del repositorio; **sin redactar** resumen, análisis, demostraciones ni conclusiones | #13 | Documentos renderizados y revisados visualmente (LibreOffice). Referencias **no** verificadas en línea. Revisión humana: _pendiente_ |
| 13 | ChatGPT (OpenAI) | _[Completar por el grupo: sección o archivo]_ | _[Completar]_ | — | _[Completar]_ |
| 14 | Claude Code | Fusión de los PR #12 y #13 en `main` por encargo del líder; `docs/final/pdf/` (PDF de las plantillas); actualización de `ESTADO-ENTREGA.md` | Integración y exportación | #16 | CI en verde antes de cada fusión; en `main`: `npm ci`, verificación de tipos, compilación, `npm test` y `npm run medir`. Revisión humana: _pendiente_ |
| 15 | ChatGPT (OpenAI) | `src/core/dfa.ts` (`delta`, `deltaEstrella`, `acepta`, `ejecutar`), implementado por Leo Concha | Asistencia en la implementación del motor, según lo declarado por el autor | #18 | Leo Concha: `npm run typecheck` sin errores y `tests/core/dfa.test.ts` con 10 de 10 aprobadas. Revisión de Claude Code: cumple el contrato, sin expresiones regulares, CI en verde. _Completar: qué partes sugirió ChatGPT y cuáles escribió el autor_ |
| 16 | Claude Code | Revisión de `src/core/dfa.ts`; `tests/ui/integracion.test.ts` (integración interfaz ↔ motor); fusión del PR #18 | Revisión, prueba de integración e integración | #18 | Pruebas, tipos, compilación y CI ejecutados. Revisión humana: _pendiente_ |
| 17 | Claude Code | Consulta única de decisiones de modelado (respondida por Leo Concha); `src/ui/components/StateDiagram.tsx` (diagrama compacto), ayudas de `campos.ts`; casos de prueba de M₂, M₃, M₄ y confirmación; esqueletos de `src/core` y `src/automata` en la rama `feature/modulos-nucleo` (estados, clases y cableado; **las celdas δ, F, clasificadores, `producto` y `contrasenasCoinciden` quedan para el estudiante**); `src/core/tabla.ts` | Interfaz, pruebas y estructura | #20 | Pruebas validadas contra una implementación desechable **no incluida en el repositorio** (106 aprobadas); prueba de los cuatro formularios en el navegador con esa versión desechable. Revisión humana: _pendiente_ |
| 18 | | | | | |

**Lo que NO se generó con IA** (completar y mantener cierto): implementación de δ, δ*, producto y los cuatro autómatas; tablas de transición aprobadas; demostraciones de las proposiciones; redacción del informe y del artículo.

☐ Declaramos que no utilizamos herramientas de inteligencia artificial generativa en este trabajo.

Declaramos que la información anterior es verídica y que todos los integrantes comprendemos y podemos explicar el contenido entregado, incluidos los desarrollos matemáticos y el código.

| Integrante | Firma |
|---|---|
| Leo Jahir Concha Vásquez | |
| Giordan Snaider Macas Poma | |
| Matthew Eloy De la Cruz Trigero | |
| Anthony Israel Vinueza Alcivar | |
| Cristian Geremy Cruz Aguilar | |
| Diego Andres Shagnay Sepa | |
