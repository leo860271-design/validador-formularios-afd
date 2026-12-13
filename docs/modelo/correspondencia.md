# Correspondencia modelo matemático ↔ software

> Responsables: Giordan Macas y Matthew De la Cruz. Mínimo cinco filas, ampliada respecto del anteproyecto.
> La columna “Representación” describe el **contrato** de `src/core/types.ts`; revisar que siga siendo
> cierta cuando el núcleo esté implementado. La última columna indica la prueba que lo comprueba.

| Elemento formal | Representación en el código | Archivo | Cómo se verifica la fidelidad |
|---|---|---|---|
| Q (estados) | `estados: readonly E[]`, con `E` unión de literales (`'q0' \| 'q1' \| 'qe'`) | `src/core/types.ts`, `src/automata/*` | `problemasQuintupla`: sin repetidos (`tests/helpers/quintupla.ts`) |
| Σ y c: Σ → C | `clasificar: (simbolo: string) => C`; `clases: readonly C[]` | `src/core/alphabet.ts`, `src/automata/*` | `problemasClasificador` con `SIMBOLOS_BORDE` (tildes, ñ, emoji, dígitos no ASCII) |
| δ: Q × Σ → Q | `delta: Record<E, Record<C, E>>` (δ_C) y `delta(m, q, a)` = `m.delta[q][m.clasificar(a)]` | `src/core/types.ts`, `src/core/dfa.ts` | El compilador exige una celda por (estado, clase); `tests/core/dfa.test.ts` |
| q₀ | `inicial: E` | `src/automata/*` | `problemasQuintupla`: q₀ ∈ Q |
| F ⊆ Q | `aceptacion: readonly E[]` | `src/automata/*` | `problemasQuintupla`: F ⊆ Q, error ∉ F |
| Estado de error | `error?: E` (sumidero) | `src/automata/*` | `problemasQuintupla`: δ(qₑ, c) = qₑ para toda c |
| δ* | `deltaEstrella(m, q, w)` | `src/core/dfa.ts` | δ*(q, ε) = q y δ*(q, wa) = δ(δ*(q, w), a) en Σ^{≤5} (`tests/core/dfa.test.ts`) |
| L(M) | `acepta(m, w)` ⇔ `m.aceptacion.includes(deltaEstrella(m, m.inicial, w))` | `src/core/dfa.ts` | Oráculos independientes en Σ^{≤6}; Proposición 1 |
| Recorrido r₀…rₙ | `ejecutar(m, w).estados` (longitud n + 1) y `.pasos` | `src/core/dfa.ts` | `tests/core/dfa.test.ts`, `tests/ejemplo-anteproyecto.test.ts` |
| M₁ × M₂ | `producto(m1, m2)`; estados pares codificados como texto; F = F₁ × F₂ | `src/core/product.ts` | `tests/core/product.test.ts`, Proposición 2 |
| M₄ = A₁ × A₂ × A₃ | `M4_CONTRASENA`, `COMPONENTES_CONTRASENA` | `src/automata/password.ts` | Proposición 2 sobre los componentes reales |
| Contraseña = confirmación | `contrasenasCoinciden(a, b)` (fuera del AFD) | `src/complementary/passwordMatch.ts` | `tests/complementary/passwordMatch.test.ts` |
| Dígito verificador en ℤ₁₀ (U5) | `verificarDigitoCedula(cedula)` (pendiente de aprobación) | `src/complementary/cedulaCheckDigit.ts` | Proposición 3 (pendiente) |
| Diagrama de estados | `aElementosCytoscape(m, recorrido, paso)`: nodos = Q, aristas = δ agrupada | `src/visualization/toCytoscape.ts` | `tests/visualization/toCytoscape.test.ts` |
