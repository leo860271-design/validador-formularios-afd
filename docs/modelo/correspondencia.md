# Correspondencia modelo matemático ↔ software

> Responsables: Giordan Macas y Matthew De la Cruz. Mínimo cinco filas, ampliada respecto del anteproyecto.

| Elemento formal | Representación en el código | Archivo | Cómo se verifica la fidelidad |
|---|---|---|---|
| Q (estados) | | `src/core/types.ts` | |
| Σ y c: Σ → C | | `src/core/alphabet.ts` | |
| δ: Q × Σ → Q | | `src/core/types.ts`, `src/automata/*` | |
| q₀ | | | |
| F ⊆ Q | | | |
| δ* | | `src/core/dfa.ts` | |
| L(M) | | `src/core/dfa.ts` | |
| M₁ × M₂ | | `src/core/product.ts` | |
| Estructura U4/U5 | | `src/complementary/` | |
