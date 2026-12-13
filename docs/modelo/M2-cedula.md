# M₂ — Cédula (formato)

> Responsable: Giordan Macas (Matemático). Estado: **pendiente**.


## 1. Lenguaje que se quiere aceptar

<!-- Descripción en palabras y como conjunto. -->

## 2. Quíntupla

M = (Q, Σ, δ, q₀, F)

- Q =
- Σ =
- Clases de símbolos c: Σ → C =
- q₀ =
- F =

## 3. Tabla de transición (δ total: una celda por estado y clase)

| Estado | | | |
|---|---|---|---|
| → q₀ | | | |

## 4. Trazas de ejemplo (calculadas a mano)

Formato: w = a₁…aₙ, sucesión r₀ = q₀, r₁ = δ(r₀, a₁), …, rₙ; conclusión rₙ ∈ F o ∉ F.
Copiar luego cada traza como caso en `tests/automata/` (comparando `estados`).

- Cadena aceptada:
- Cadena rechazada:
- Caso límite:

## 5. Decisiones de modelado

- **Decidido el 13/12/2026 (Leo Concha, issue #15):** el AFD reconoce exactamente 10 dígitos; el código de provincia y el tercer dígito **no** se validan.
- Dígito verificador (U5): **excluido** hasta la aprobación docente (issue #14).

Guía y errores frecuentes: [`guia-formalizacion.md`](guia-formalizacion.md).

## 6. Aprobación

- Revisado por (Algoritmos):
- Fecha:
