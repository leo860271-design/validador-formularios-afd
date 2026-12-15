# Validador de Formularios Web implementado como Autómata Finito Determinista (AFD) / Web Form Validator Implemented as a Deterministic Finite Automaton (DFA)

**Institución / Institution:** Escuela Superior Politécnica de Chimborazo (ESPOCH) — Facultad de Informática y Electrónica — Carrera de Ingeniería de Software  
**Asignatura / Course:** Matemática Discreta I (PAO 3) — Grupo 10  
**Docente / Lecturer:** Miriam Ávila  
**Líder / Team Lead:** Leo Jahir Concha Vásquez  

> **Aviso de procedencia y asistencia de IA / AI Provenance Notice:**  
> Esta base de código es una **implementación de referencia generada con asistencia de IA** para demostrar la arquitectura, el motor matemático AFD sin expresiones regulares, las pruebas automatizadas y la visualización con Cytoscape.js. **No debe presentarse como autoría estudiantil directa del núcleo algorítmico**; el equipo debe revisar, sustentar, elaborar las demostraciones matemáticas formales y gestionar sus aportes individuales conforme al instructivo académico.

---

## Español

### 1. Descripción del proyecto
Aplicación web local que valida campos de un formulario mediante **Autómatas Finitos Deterministas (AFD)** representados formalmente como $M = (Q, \Sigma, \delta, q_0, F)$, sin utilizar expresiones regulares para reemplazar la lógica de estados. Cada carácter Unicode se procesa mediante `for...of` y rangos de puntos de código (`codePointAt(0)`), actualizando en tiempo real:
- Estado de aceptación, rechazo o entrada incompleta.
- Posición exacta del primer error o condición incumplida.
- Diagrama de estados interactivo generado automáticamente desde la definición matemática en Cytoscape.js (con exportación a PNG).
- Tabla explícita y total de transiciones $\delta(q, \sigma)$, tabla de recorrido carácter por carácter ($\delta^*$) y quíntupla formal.

### 2. Objetivos
1. Implementar un motor general AFD con tablas de transición totales, $\delta(q, a)$, $\delta^*(q, w)$, traza completa, detección de primer error y producto cartesiano $M_1 \times M_2$.
2. Modelar e implementar los cuatro autómatas obligatorios ($M_1, M_2, M_3, M_4 = A_1 \times A_2 \times A_3$) y validaciones complementarias separadas (confirmación de contraseña y dígito verificador experimental de la Unidad 5).
3. Visualizar automáticamente los estados y recorridos en una interfaz universitaria limpia y en español.
4. Verificar formalmente las propiedades mediante pruebas unitarias, de propiedades, integración y análisis de rendimiento.

### 3. Tecnologías utilizadas
- **React 19** + **TypeScript 5.7** + **Vite 6**
- **Cytoscape.js 3.30** para diagramas interactivos y exportación PNG
- **Vitest 3** + **@vitest/coverage-v8** + **Testing Library** + **jsdom**
- **CSS simple** (`src/ui/styles.css`), sin bases de datos, servidores externos ni frameworks pesados
- **GitHub Actions** (`.github/workflows/ci.yml`)

### 4. Arquitectura
```text
validador-formularios-afd/
├── .github/workflows/ci.yml           # Integración continua (Node 22)
├── docs/
│   ├── modelo/                        # Definiciones formales, correspondencia y guía de demostraciones
│   ├── evidencias/                    # Capturas reales de verificación en navegador
│   └── final/                         # Resultados de benchmark (JSON y Markdown)
├── scripts/benchmark.ts               # Análisis de complejidad O(n) rápida vs traza completa
├── src/
│   ├── core/                          # Motor matemático AFD (types, alphabet, dfa, product)
│   ├── automata/                      # Definiciones M1, M2, M3 y M4 = A1 × A2 × A3
│   ├── complementary/                 # Dígito verificador Unidad 5 y coincidencia de contraseñas
│   ├── visualization/                 # Conversor automático DfaDefinition -> Cytoscape
│   └── ui/                            # Componentes React, hook de validación y estilos CSS
└── tests/                             # Pruebas core, automata, complementary, propositions, visualization, integration
```

### 5. Instalación y comandos de ejecución
Requisitos: **Node.js 22 LTS** y **npm**.

```bash
# Instalación limpia desde package-lock.json
npm ci

# Servidor de desarrollo local
npm run dev

# Verificación de tipos TypeScript
npm run typecheck

# Compilación de producción
npm run build

# Pruebas automatizadas
npm test

# Reporte de cobertura
npm run test:coverage

# Análisis de rendimiento (10 a 100.000 caracteres)
npm run benchmark
```

### 6. Funcionamiento de los cuatro autómatas y ejemplos
- **$M_1$ — Validador numérico ($D^+$):** estados $\{q_0, q_1, q_e\}$, $F = \{q_1\}$.  
  - Válidos: `2026`, `123456`, `0`.  
  - Inválidos: `""`, `abc`, `20a6`, `-25`, `12.5`, `" "`.
- **$M_2$ — Validador de cédula ($D^{10}$):** estados $\{q_0 \dots q_{10}, q_e\}$, $F = \{q_{10}\}$. Solo valida formato de 10 dígitos ASCII (no verifica existencia real de personas ni cédulas).  
  - Válidos: `1710034065`, `0000000000`.  
  - Inválidos: `17100` (incompleta), `17100340651` (excede 10), `17100A4065`.
  - *Extensión experimental Unidad 5 (separada de $M_2$):* cálculo modular base 10 con coeficientes alternados `[2,1,2,1,2,1,2,1,2]`, marcada como **propuesta pendiente de aprobación docente**.
- **$M_3$ — Validador de correo institucional (`@espoch.edu.ec`):** 17 estados ($q_0 \dots q_{15}, q_e$), usuario iniciado con letra ASCII seguido de letras, dígitos, `.` o `_`, exactamente una `@` y dominio reconocido carácter por carácter. Gramática académica simplificada (no RFC 5322 completo).  
  - Válidos: `leo@espoch.edu.ec`, `leo.concha@espoch.edu.ec`, `usuario2026@espoch.edu.ec`.  
  - Inválidos: `leo@gmail.com`, `@espoch.edu.ec`, `leo@espoch.edu.com`, `leo@@espoch.edu.ec`, `123@espoch.edu.ec`.
- **$M_4 = A_1 \times A_2 \times A_3$ — Validador de contraseña:** producto cartesiano de 36 estados ($9 \times 2 \times 2$), único estado de aceptación `(L8,D1,U1)`.  
  - Válidos: `Clave2026`, `Software1`, `Abcdefg1`.  
  - Inválidos: `Clave20`, `clave2026`, `ClaveXYZW`.  
  - La confirmación de contraseña se verifica por igualdad exacta independiente del AFD (rechaza confirmación vacía).

### 7. Pruebas y cobertura real medida
Ejecución de `npm run test:coverage` (Vitest + v8):
- **Suites aprobadas:** 12 / 12 archivos de prueba (**40 pruebas aprobadas, 0 fallidas**).
- **Cobertura global (`src/`):** **95.79 % sentencias**, **90.14 % ramas**, **95.79 % líneas**.
- **Cobertura por módulo:**
  - `src/core`: **91.92 %** sentencias / líneas (`alphabet.ts`: 100 %, `dfa.ts`: 89.39 %, `product.ts`: 88.88 %)
  - `src/automata`: **97.78 %** sentencias / líneas
  - `src/complementary`: **100 %** sentencias, ramas y líneas
  - `src/visualization`: **99.21 %** sentencias / líneas

### 8. Limitaciones
- $M_3$ implementa una gramática académica simplificada para `@espoch.edu.ec`, no un validador universal RFC 5322.
- $M_2$ valida únicamente formato de 10 dígitos; ni $M_2$ ni el módulo experimental de la Unidad 5 consultan registros civiles reales.
- Las pruebas de propiedades verifican casos empíricos, pero no reemplazan las demostraciones matemáticas formales.

---

## English

### 1. Project Overview
Local university web application built from scratch that validates web form inputs using **Deterministic Finite Automata (DFA)** modeled formally as $M = (Q, \Sigma, \delta, q_0, F)$ without regular expressions. Unicode inputs are traversed with `for...of` and classified via Unicode code points (`codePointAt(0)`), updating in real time:
- Validation status (`Cadena aceptada`, `Cadena rechazada`, `Entrada incompleta`).
- Exact first-error position or unsatisfied constraint.
- Interactive Cytoscape.js state diagrams automatically derived from the mathematical DFA definitions (with PNG export).
- Explicit total transition tables $\delta(q, \sigma)$, character-by-character traces ($\delta^*$), and formal quintuple metadata.

### 2. Tech Stack & Architecture
- **Frontend:** React 19, TypeScript 5.7, Vite 6, plain CSS (`src/ui/styles.css`)
- **Visualization:** Cytoscape.js 3.30 (`src/visualization/toCytoscape.ts`)
- **Testing & Coverage:** Vitest 3, `@vitest/coverage-v8`, React Testing Library, jsdom
- **Core Engine:** `src/core/{types,alphabet,dfa,product}.ts`, `src/automata/{numeric,cedula,email,password}.ts`, `src/complementary/{cedulaCheckDigit,passwordMatch}.ts`

### 3. Commands
```bash
npm ci
npm run dev
npm run typecheck
npm run build
npm test
npm run test:coverage
npm run benchmark
```

### 4. Test & Coverage Summary
- **Tests:** 12/12 test files passed, **40/40 tests passed, 0 failed**.
- **Measured Coverage (`vitest run --coverage`):** **95.79% Statements**, **90.14% Branches**, **95.79% Lines** (`src/core`: 91.92%, `src/automata`: 97.78%, `src/complementary`: 100%, `src/visualization`: 99.21%).

### 5. Team Members (Grupo 10 — ESPOCH)
- **Leo Jahir Concha Vásquez** (Líder)
- Giordan Snaider Macas Poma
- Matthew Eloy De la Cruz Trigero
- Anthony Israel Vinueza Alcivar
- Cristian Geremy Cruz Aguilar
- Diego Andres Shagnay Sepa
