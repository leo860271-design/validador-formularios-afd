# Estado de Entrega del Proyecto

**Proyecto:** Validador de Formularios Web implementado como Autómata Finito Determinista (AFD) con Generador Visual de Diagramas de Estados  
**Institución:** Escuela Superior Politécnica de Chimborazo (ESPOCH) — Matemática Discreta I (PAO 3, Grupo 10)  
**Docente:** Miriam Ávila | **Líder:** Leo Jahir Concha Vásquez  

---

## 1. Declaración explícita de procedencia de IA

Esta base de código constituye una **implementación de referencia generada con asistencia de IA**.  
Dado que el instructivo académico restringe el uso de IA en el desarrollo directo del núcleo algorítmico entregado por los estudiantes, este repositorio **no se presenta como trabajo algorítmico manuscrito por los integrantes**, sino como referencia técnica comprobada sobre la cual el equipo debe estudiar, sustentar, adaptar y completar los requisitos académicos pendientes.

---

## 2. Requisitos técnicos alcanzados (verificados en entorno local)

| Requisito técnico | Estado | Evidencia / Resultado |
|---|---|---|
| Inicialización React + TypeScript + Vite + Node 22 | Alcanzado | `package.json`, `tsconfig.json`, `vite.config.ts` (Node.js v22.24.0) |
| Motor AFD formal $M = (Q, \Sigma, \delta, q_0, F)$ sin regex | Alcanzado | `src/core/types.ts`, `alphabet.ts`, `dfa.ts`, `product.ts` |
| Clasificación Unicode con `for...of` y puntos de código | Alcanzado | `src/core/alphabet.ts`, `tests/core/alphabet.test.ts` |
| Cuatro autómatas ($M_1, M_2, M_3, M_4 = A_1 \times A_2 \times A_3$) | Alcanzado | `src/automata/{numeric,cedula,email,password}.ts` |
| Validaciones complementarias separadas (Unidad 5 + confirmación) | Alcanzado | `src/complementary/{cedulaCheckDigit,passwordMatch}.ts` |
| Diagramas automáticos en Cytoscape.js + exportación PNG | Alcanzado | `src/visualization/toCytoscape.ts`, `StateDiagram.tsx`, `PasswordSummaryView.tsx` |
| Interfaz universitaria en español en tiempo real | Alcanzado | `src/App.tsx`, `src/ui/components/*`, `src/ui/styles.css` |
| Verificación de tipos y compilación (`typecheck`, `build`) | Alcanzado | 0 errores de TS; bundle Vite generado en `dist/` |
| Pruebas automatizadas y cobertura (`vitest`) | Alcanzado | 12 suites, 40/40 pruebas aprobadas; 95.79 % sentencias (91.92 % `src/core`) |
| Análisis de rendimiento (10 a 100.000 caracteres) | Alcanzado | `scripts/benchmark.ts`, `docs/final/benchmark-resultados.{md,json}` |
| Documentación de modelos y guía de demostraciones | Alcanzado | `docs/modelo/{definiciones-formales,correspondencia-software,guia-demostraciones}.md` |
| Workflow CI y plantilla de Pull Request | Alcanzado | `.github/workflows/ci.yml`, `.github/pull_request_template.md` |
| Verificación visual en navegador y capturas reales | Alcanzado | 0 errores en consola; 6 capturas reales en `docs/evidencias/` |

---

## 3. Requisitos académicos pendientes (responsabilidad del equipo)

- **Autoría estudiantil del núcleo algorítmico:** revisión, comprensión integral y/o reimplementación propia del motor AFD y los autómatas por parte del equipo según las reglas de la cátedra.
- **Demostraciones matemáticas formales:** redacción formal (inducción sobre $|w|$, corrección de $M_1..M_4$, teorema del producto y aritmética modular) usando como apoyo `docs/modelo/guia-demostraciones.md`.
- **Aportes individuales y mínimo de 20 commits reales:** distribución genuina de trabajo entre los 6 integrantes (Leo Jahir Concha Vásquez, Giordan Snaider Macas Poma, Matthew Eloy De la Cruz Trigero, Anthony Israel Vinueza Alcivar, Cristian Geremy Cruz Aguilar, Diego Andres Shagnay Sepa) sin fabricar commits ni atribuir autorías ficticias.
- **Aprobación docente de la Unidad 5:** la integración experimental del dígito verificador modular (`src/complementary/cedulaCheckDigit.ts`) permanece etiquetada como **propuesta pendiente de aprobación docente** por la Ing. Miriam Ávila.
- **Publicación en GitHub (pendiente de autenticación):** subida a la rama `feature/reimplementacion-completa`, apertura del Pull Request en `https://github.com/leo860271-design/validador-formularios-afd` y verificación de GitHub Actions en remoto.
- **Entregables finales escritos:** informe académico, artículo IEEE y diapositivas (diferidos para una fase posterior).
