# Arquitectura

## 1. Principio

El **núcleo** (`src/core`, `src/automata`, `src/complementary`) es TypeScript puro, sin React ni bibliotecas de autómatas: es el único que decide si una cadena se acepta. La interfaz y la visualización solo **leen** sus resultados. Esto permite probar el núcleo de forma aislada y medir su cobertura.

```mermaid
flowchart LR
  subgraph Núcleo [Núcleo algorítmico — implementado por el equipo]
    T[core/types.ts<br/>contrato de la quíntupla]
    A[core/alphabet.ts<br/>c: Σ → C]
    D[core/dfa.ts<br/>δ, δ*, acepta, ejecutar]
    P[core/product.ts<br/>M₁ × M₂]
    AU[automata/*<br/>M₁…M₄ como datos]
    C[complementary/*<br/>confirmación, dígito verificador]
  end
  I[integracion/nucleo.ts<br/>detecta exportaciones]
  V[visualization/toCytoscape.ts<br/>AFD → grafo]
  U[ui/* + App.tsx<br/>React]
  CY[(Cytoscape.js<br/>solo dibuja)]
  TS[tests/*<br/>Vitest]

  A --> AU
  T --> D & P & AU & C
  AU --> P
  D & P & AU & C --> I
  I --> U
  I --> TS
  V --> U
  U --> CY
  V --> TS
```

## 2. Módulos

| Carpeta | Responsabilidad | Depende de | Responsable |
|---|---|---|---|
| `src/core` | Tipos de la quíntupla, clasificador, δ/δ*, producto | — | Matthew De la Cruz |
| `src/automata` | M₁–M₄ como datos (tablas aprobadas) | `core` | Matthew De la Cruz / Giordan Macas |
| `src/complementary` | Validaciones fuera del AFD | `core/types` | Matthew De la Cruz |
| `src/integracion` | Lee las exportaciones del núcleo según el contrato | núcleo | — |
| `src/visualization` | Conversión pura AFD + recorrido → elementos de Cytoscape | `core/types` | Anthony Vinueza |
| `src/ui`, `src/App.tsx` | Formulario, diagrama, tablas, mensajes | `integracion`, `visualization` | Anthony Vinueza |
| `tests` | Pruebas de contrato, de casos y de proposiciones | todo lo anterior | Cristian Cruz |

## 3. Flujo de una validación

1. El usuario escribe en un campo → React actualiza el estado `valores`.
2. `validar()` llama a `ejecutar(M, w)` del núcleo.
3. El núcleo recorre w carácter por carácter: aᵢ → c(aᵢ) → δ(rᵢ₋₁, c(aᵢ)) = rᵢ, y devuelve el `Recorrido`.
4. `describirResultado()` arma el mensaje; `aElementosCytoscape()` marca el camino en el grafo; las tablas resaltan el paso k.

Complejidad de la validación en tiempo real: cada tecla vuelve a evaluar la cadena completa, Θ(n) por tecla. Para los tamaños de un formulario es despreciable; el análisis formal va en `docs/modelo/pseudocodigo-complejidad.md`.

## 4. Decisiones de diseño

| Decisión | Motivo |
|---|---|
| δ sobre clases de símbolos | Σ real es Unicode; las clases mantienen la tabla pequeña y δ total |
| Tipos con uniones de literales | El compilador detecta celdas faltantes en la tabla δ |
| Recorrido con `estados` de longitud n + 1 | Coincide con la sucesión r₀…rₙ del formalismo |
| Validaciones complementarias separadas | Comparar dos campos no es un lenguaje sobre un solo campo |
| Cytoscape solo para dibujar | Restricción académica: no usar bibliotecas que resuelvan el AFD |
| Sin base de datos ni autenticación | Fuera del alcance del proyecto |
| Pruebas omitidas con `[PENDIENTE]` | Distinguir lo no implementado de lo aprobado |

## 5. Integración continua

`.github/workflows/ci.yml` se ejecuta en cada PR hacia `main`: instalación, verificación de tipos, búsqueda de expresiones regulares en el núcleo (prohibidas), pruebas con umbral de cobertura del 70 % y compilación. El reporte de cobertura queda como artefacto.
