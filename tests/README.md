# Pruebas automatizadas

Responsable: Cristian Cruz (QA). Ejecutar con `npm test` (Vitest + cobertura v8).

## Cómo leer el reporte

| Estado en Vitest | Significado en este proyecto |
|---|---|
| ✓ passed | Ejecutada realmente y aprobada. |
| ↓ skipped con `[PENDIENTE: falta …]` | Prueba **escrita** que espera una exportación del núcleo. Se activa sola cuando el módulo exporta el nombre del contrato (`docs/guias/contratos-nucleo.md`). **No cuenta como aprobada.** |
| todo | Prueba **no escrita**: depende de una decisión del modelo o de la aprobación docente. |

## Estructura

| Carpeta / archivo | Contenido | Estado inicial |
|---|---|---|
| `helpers/cadenas.ts` | Generador de Σ^{≤k} para pruebas exhaustivas acotadas | ejecutada |
| `helpers/quintupla.ts` | Verificador de la quíntupla (q₀ ∈ Q, F ⊆ Q, δ total, sumidero) y símbolos borde | ejecutada |
| `helpers/casos.ts` | Ejecuta tablas de casos `{ w, aceptada, motivo }` sobre un AFD | — |
| `fixtures/juguete.ts` | Dos AFD pequeños + oráculos, para probar el motor sin depender de M₁–M₄ | — |
| `ejemplo-anteproyecto.test.ts` | Primer caso obligatorio (sección 4.1), compara la traza completa | pendiente de M₁ y `ejecutar` |
| `core/` | Contrato de δ, δ*, `acepta`, `ejecutar`, `producto` | pendiente del núcleo |
| `automata/` | Casos válidos, inválidos y límite de M₁–M₄ | pendiente; casos válidos de M₂–M₄ en `todo` |
| `propositions/` | Una prueba por proposición (exhaustiva acotada) | P1 y P2 pendientes del núcleo; P3 en `todo` |
| `complementary/` | Confirmación de contraseña y dígito verificador | pendiente / `todo` |
| `visualization/` | Conversión AFD → Cytoscape | ver rama de interfaz |

## Cobertura

El umbral del 70 % se aplica a `src/core`, `src/automata` y `src/complementary`. Mientras esos módulos
no tengan código ejecutable el reporte muestra `0/0 = 100 %`, valor **sin significado**. No reducir el
umbral ni excluir archivos del núcleo para aprobar.

## Medición de tiempos

`npm run medir` ejecuta `scripts/medicion.medir.ts` con su propia configuración (no cuenta en `npm test`
ni en la cobertura). Mientras no exista el núcleo solo mide la línea base.

## Pendientes del QA

1. Completar los `it.todo` de M₂, M₃ y M₄ cuando el Matemático apruebe cada modelo.
2. Agregar la traza completa de cada ejemplo calculado a mano en `docs/modelo/M*.md`.
3. Escribir la prueba de la Proposición 3 cuando se apruebe su enunciado.
4. Guardar capturas del reporte de `npm test` y de `coverage/index.html` en `docs/evidencias/`.
