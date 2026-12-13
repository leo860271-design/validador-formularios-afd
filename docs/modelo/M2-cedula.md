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

- ¿Código de provincia y tercer dígito dentro del AFD? (guía, tabla 2)
- ¿Dígito verificador como validación complementaria o dentro del AFD? (Proposición 3)

Guía y errores frecuentes: [`guia-formalizacion.md`](guia-formalizacion.md).

## 6. Aprobación

- Revisado por (Algoritmos):
- Fecha:
