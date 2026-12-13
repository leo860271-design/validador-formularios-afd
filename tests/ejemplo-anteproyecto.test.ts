/**
 * PRIMER CASO DE PRUEBA OBLIGATORIO (Instructivo Fin de Ciclo, cap. 6.1)
 * Ejemplo mínimo del anteproyecto, sección 4.1: M₁ con L(M₁) = D⁺.
 * Responsable: Cristian Cruz. Los resultados esperados son los calculados a mano en la Fase I.
 *
 * Se activa sola cuando existan src/core/dfa.ts → ejecutar y src/automata → M1_NUMERICO.
 * Mientras tanto aparece como omitida (skipped) con la etiqueta [PENDIENTE].
 * Se compara la traza completa, no solo aceptado/rechazado.
 * Si el Matemático cambia los nombres de los estados, actualizar las trazas de abajo.
 */
import { describe, expect, it } from 'vitest';
import { catalogo, nucleo } from '../src/integracion/nucleo';
import { etiquetaPendiente } from './helpers/casos';

const M1 = catalogo.M1_NUMERICO;
const ejecutar = nucleo.ejecutar;
const listo = M1 !== undefined && ejecutar !== undefined;
const titulo = 'Ejemplo del anteproyecto — M₁ (sección 4.1)';

describe.skipIf(!listo)(listo ? titulo : `${titulo} ${etiquetaPendiente('M1_NUMERICO y ejecutar')}`, () => {
  it('"2026" se acepta: q₀ → q₁ → q₁ → q₁ → q₁ y δ*(q₀, "2026") = q₁ ∈ F', () => {
    const r = ejecutar!(M1!, '2026');
    expect(r.estados).toEqual(['q0', 'q1', 'q1', 'q1', 'q1']);
    expect(r.final).toBe('q1');
    expect(r.aceptada).toBe(true);
  });

  it('"20a6" se rechaza: q₀ → q₁ → q₁ → qₑ → qₑ y qₑ ∉ F', () => {
    const r = ejecutar!(M1!, '20a6');
    expect(r.estados).toEqual(['q0', 'q1', 'q1', 'qe', 'qe']);
    expect(r.aceptada).toBe(false);
    expect(r.posicionError).toBe(2);
  });

  it('ε se rechaza: δ*(q₀, ε) = q₀ ∉ F (campo obligatorio vacío)', () => {
    const r = ejecutar!(M1!, '');
    expect(r.estados).toEqual(['q0']);
    expect(r.pasos).toEqual([]);
    expect(r.aceptada).toBe(false);
  });
});
