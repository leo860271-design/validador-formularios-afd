# M₃ — Correo institucional simplificado

> Responsable: Giordan Macas (Matemático). Estado: **pendiente**.
>
> Fijar primero la gramática simplificada (dominio exacto, caracteres admitidos) y registrarla como limitación.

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

- **Decidido el 13/12/2026 (Leo Concha, issue #15):** usuario que empieza con letra ASCII y sigue con letras, dígitos, «.» o «_», seguido exactamente de «@espoch.edu.ec» (minúsculas).
- Limitaciones que se declaran: admite puntos seguidos o al final del usuario; no admite «-», «ñ» ni tildes; un solo dominio.

Guía y errores frecuentes: [`guia-formalizacion.md`](guia-formalizacion.md).

## 6. Aprobación

- Revisado por (Algoritmos):
- Fecha:
