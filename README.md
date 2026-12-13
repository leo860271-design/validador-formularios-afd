# Validador de Formularios Web con AFD

**Español** · [English](#english)

Validador de formularios web implementado como **Autómata Finito Determinista (AFD)**, con generador visual de diagramas de estados.
Proyecto integrador de **Matemática Discreta I** — Carrera de Ingeniería de Software, Facultad de Informática y Electrónica (FIE), ESPOCH — Grupo 10 — Período septiembre 2026 – febrero 2027.

> **Estado:** la interfaz, la visualización, los contratos del núcleo y la infraestructura de pruebas están preparados. El **núcleo algorítmico** (δ, δ*, autómata producto, los cuatro AFD y las validaciones complementarias) y las **demostraciones** están **pendientes de implementación por el equipo**. Mientras falte una parte, la aplicación muestra ese campo como pendiente y las pruebas correspondientes aparecen omitidas con la etiqueta `[PENDIENTE]`.

## Funcionalidades

- Validación en tiempo real de número, cédula, correo institucional y contraseña con AFD; confirmación de contraseña como validación complementaria.
- Diagrama de estados generado automáticamente desde la tabla δ (estado inicial, de aceptación y de error diferenciados).
- Recorrido carácter por carácter: paso a paso en el diagrama, en la tabla de la traza y en la tabla de transiciones.
- Mensajes de aceptación y rechazo con el carácter y la posición del error.
- Dígito verificador de la cédula en ℤ₁₀ (Unidad 5) como validación complementaria, **pendiente de aprobación docente**.

## Base matemática

Cada campo del formulario se modela como un AFD M = (Q, Σ, δ, q₀, F). Una cadena w se acepta si y solo si δ*(q₀, w) ∈ F, donde δ* es la función de transición extendida. Las reglas compuestas (por ejemplo, la contraseña) se construyen con el **autómata producto**, que garantiza la cerradura de los lenguajes regulares bajo intersección. Las reglas que no dependen solo del formato de un campo se tratan como **validaciones complementarias**, separadas del AFD.

Campos previstos: numérico, cédula, correo institucional y contraseña.
Modelo formal: [`docs/modelo/`](docs/modelo/).

## Tecnologías

React · TypeScript · Vite · Cytoscape.js (solo para dibujar el diagrama) · Vitest · GitHub Actions.
La decisión de aceptar o rechazar una cadena la toma siempre el núcleo propio (`src/core`), nunca una biblioteca externa.

## Requisitos

- Node.js 22.12 o superior (`node -v`)
- npm

## Instalación y ejecución

```bash
npm install        # instala las dependencias
npm run dev        # servidor de desarrollo en http://localhost:5173
npm run build      # verificación de tipos + compilación
```

## Pruebas

```bash
npm test
```

Medición de tiempos para el informe: `npm run medir`.

Ejecuta toda la suite de `tests/` con Vitest y mide la cobertura del núcleo (`src/core`, `src/automata`, `src/complementary`), con un umbral mínimo del **70 %**. El reporte HTML queda en `coverage/index.html`.

> Mientras el núcleo no tenga código, la cobertura aparece como 100 % (0 de 0 líneas). Ese valor no tiene significado: el umbral empieza a medir de verdad cuando existan implementaciones. Las pruebas omitidas (`[PENDIENTE]`) no cuentan como aprobadas; ver [`tests/README.md`](tests/README.md).

## Estructura

```
src/core/            núcleo: tipos de la quíntupla, clasificador de símbolos, δ*, autómata producto
src/automata/        los cuatro AFD, como datos tomados de las tablas aprobadas
src/complementary/   validaciones fuera del AFD
src/integracion/     detecta qué exportaciones del núcleo existen (contrato)
src/visualization/   conversión AFD → elementos de Cytoscape
src/ui/              interfaz (React)
tests/               pruebas automatizadas
docs/                modelo formal, anexos, evidencias e informe final
```

## Documentación

| Documento | Contenido |
|---|---|
| [Manual de instalación](docs/manual-instalacion.md) | Requisitos, instalación, comandos, problemas frecuentes |
| [Manual de usuario](docs/manual-usuario.md) | Uso de la interfaz y convenciones del diagrama |
| [Arquitectura](docs/arquitectura.md) | Módulos, flujo de validación, decisiones de diseño |
| [Guía de contratos del núcleo](docs/guias/contratos-nucleo.md) | Firmas que debe exportar el núcleo, ejemplo y lista de revisión |
| [Tareas del núcleo](docs/guias/tareas-nucleo.md) | Orden de trabajo, pseudocódigo orientativo y criterios de aceptación |
| [Modelo formal](docs/modelo/) | M₁–M₄, proposiciones, correspondencia, pseudocódigo |
| [Pruebas](tests/README.md) | Cómo leer el reporte y qué está pendiente |
| [Plan de trabajo](docs/seguimiento/plan-trabajo.md) | Tareas y commits por integrante |
| [Informe](docs/final/plantilla-informe.md) · [Artículo IEEE](docs/final/plantilla-articulo-ieee.md) | Plantillas |
| [Anexos](docs/anexos/) | A: coevaluación · B: uso de IA · C: observaciones |

## Flujo de trabajo

- Ramas `feature/<nombre>` creadas desde `main`.
- Cada cambio entra por un pull request revisado por otro integrante, usando la plantilla del repositorio.
- Usar "Create a merge commit" (no "Squash") para conservar el historial de cada autor.
- Mensajes de commit descriptivos, por ejemplo: `feat(core): ...`, `test: ...`, `docs(modelo): ...`.

## Integrantes

| Integrante | Rol |
|---|---|
| Leo Jahir Concha Vásquez | Líder / Product Owner |
| Giordan Snaider Macas Poma | Matemático / Modelador Formal |
| Matthew Eloy De la Cruz Trigero | Desarrollador de Algoritmos |
| Anthony Israel Vinueza Alcivar | Desarrollador Full Stack / UI |
| Cristian Geremy Cruz Aguilar | QA Engineer / Verificador |
| Diego Andres Shagnay Sepa | Documentador / DevOps |

Docente: Lcda. Miriam Ávila, Mg.

## Uso de IA

El uso de herramientas de IA se declara en [`docs/anexos/B-declaracion-ia.md`](docs/anexos/B-declaracion-ia.md).

---

<a id="english"></a>

# Web Form Validator with DFA

[Español](#validador-de-formularios-web-con-afd) · **English**

A web form validator implemented as a **Deterministic Finite Automaton (DFA)**, with a visual state-diagram generator.
Capstone project for **Discrete Mathematics I** — Software Engineering, FIE, ESPOCH — Group 10 — September 2026 – February 2027.

> **Status:** the interface, the visualization, the core contracts and the test infrastructure are in place. The **algorithmic core** (δ, δ*, product automaton, the four DFAs and the complementary validations) and the **proofs** are **pending implementation by the team**. While a part is missing, the app shows that field as pending and the related tests are reported as skipped with the `[PENDIENTE]` tag.

## Features

- Real-time validation of number, national ID, institutional email and password with DFAs; password confirmation as a complementary validation.
- State diagram generated automatically from the transition table (initial, accepting and error states shown differently).
- Character-by-character run: step through the diagram, the trace table and the transition table.
- Acceptance and rejection messages with the offending character and position.
- National ID check digit in ℤ₁₀ (Unit 5) as a complementary validation, **pending instructor approval**.

## Mathematical basis

Each form field is modeled as a DFA M = (Q, Σ, δ, q₀, F). A string w is accepted if and only if δ*(q₀, w) ∈ F, where δ* is the extended transition function. Compound rules (such as the password) are built with the **product automaton**, which guarantees that regular languages are closed under intersection. Rules that do not depend only on the format of a single field are handled as **complementary validations**, kept separate from the DFA.

Planned fields: numeric, national ID (cédula), institutional email and password.
Formal model: [`docs/modelo/`](docs/modelo/).

## Tech stack

React · TypeScript · Vite · Cytoscape.js (drawing only) · Vitest · GitHub Actions.
The decision to accept or reject a string is always made by the team's own core (`src/core`), never by an external library.

## Requirements

- Node.js 22.12 or later (`node -v`)
- npm

## Install and run

```bash
npm install        # install dependencies
npm run dev        # dev server at http://localhost:5173
npm run build      # type check + production build
```

## Tests

```bash
npm test
```

Runs the whole `tests/` suite with Vitest and measures coverage of the core (`src/core`, `src/automata`, `src/complementary`), with a minimum threshold of **70%**. The HTML report is written to `coverage/index.html`.

> While the core has no code, coverage shows 100% (0 of 0 lines). That number is meaningless; the threshold starts measuring for real once implementations exist. Skipped tests (`[PENDIENTE]`) do not count as passed.

## Documentation

Installation and user manuals, architecture, core contracts, formal model, tests, work plan, report and IEEE article templates, and annexes are in [`docs/`](docs/) (Spanish). Start with [`docs/manual-instalacion.md`](docs/manual-instalacion.md) and [`docs/arquitectura.md`](docs/arquitectura.md).

## Workflow

- `feature/<name>` branches created from `main`.
- Every change goes through a pull request reviewed by another team member, using the repository template.
- Use "Create a merge commit" (not "Squash") to keep each author's history.

## Contributors

| Member | Role |
|---|---|
| Leo Jahir Concha Vásquez | Team Lead / Product Owner |
| Giordan Snaider Macas Poma | Mathematician / Formal Modeler |
| Matthew Eloy De la Cruz Trigero | Algorithm Developer |
| Anthony Israel Vinueza Alcivar | Full Stack / UI Developer |
| Cristian Geremy Cruz Aguilar | QA Engineer / Verifier |
| Diego Andres Shagnay Sepa | Technical Writer / DevOps |

Instructor: Lcda. Miriam Ávila, Mg.

## AI use

Use of AI tools is declared in [`docs/anexos/B-declaracion-ia.md`](docs/anexos/B-declaracion-ia.md).
