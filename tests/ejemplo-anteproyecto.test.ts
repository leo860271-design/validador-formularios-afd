/**
 * PRIMER CASO DE PRUEBA OBLIGATORIO (Instructivo Fin de Ciclo, cap. 6.1)
 * Ejemplo mínimo del anteproyecto, sección 4.1: M₁ con L(M₁) = D⁺.
 * Responsable: Cristian Cruz. Los resultados esperados son los calculados a mano en la Fase I.
 *
 * PENDIENTE: reemplazar cada it.todo por it(...) cuando exista src/core/dfa.ts y src/automata/numeric.ts.
 * Comparar también la traza completa, no solo aceptado/rechazado.
 */
import { describe, it } from 'vitest';

describe('Ejemplo del anteproyecto — M₁ (sección 4.1)', () => {
  it.todo('"2026" se acepta: q₀ → q₁ → q₁ → q₁ → q₁ y δ*(q₀, "2026") = q₁ ∈ F');
  it.todo('"20a6" se rechaza: q₀ → q₁ → q₁ → qₑ → qₑ y qₑ ∉ F');
  it.todo('ε se rechaza: δ*(q₀, ε) = q₀ ∉ F (campo obligatorio vacío)');
});
