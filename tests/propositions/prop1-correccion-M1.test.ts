// Responsable: Cristian Cruz (enunciado: Giordan Macas)
// Proposición 1: L(M₁) = D⁺. Comprobación EXHAUSTIVA ACOTADA: compara M₁ con un oráculo
// independiente para toda w ∈ Σ_r^{≤6} sobre un alfabeto reducido Σ_r. Respalda, pero no
// reemplaza, la demostración por inducción de docs/modelo/proposiciones.md.
import { describe, expect, it } from 'vitest';
import { catalogo, nucleo } from '../../src/integracion/nucleo';
import { cadenasHasta } from '../helpers/cadenas';
import { etiquetaPendiente } from '../helpers/casos';

const M1 = catalogo.M1_NUMERICO;
const acepta = nucleo.acepta;
const listo = M1 !== undefined && acepta !== undefined;

/** Oráculo de D⁺ escrito sin AFD ni expresiones regulares. */
const esDmas = (w: string): boolean => {
  const s = Array.from(w);
  return s.length >= 1 && s.every((c) => c >= '0' && c <= '9' && c.length === 1);
};

// Dos dígitos (bordes del rango), dos no-dígitos ASCII vecinos, una letra, un espacio y un dígito no ASCII.
const SIGMA_REDUCIDO = ['0', '9', '/', ':', 'a', ' ', '٣'];

describe.skipIf(!listo)(listo ? 'Proposición 1 — L(M₁) = D⁺' : `Proposición 1 — L(M₁) = D⁺ ${etiquetaPendiente('M1_NUMERICO y acepta')}`, () => {
  it('para toda w ∈ Σ_r^{≤6}: M₁ acepta w ⇔ w ∈ D⁺ (137 257 cadenas)', () => {
    let revisadas = 0;
    for (const w of cadenasHasta(SIGMA_REDUCIDO, 6)) {
      if (acepta!(M1!, w) !== esDmas(w)) {
        throw new Error(`Contraejemplo a la Proposición 1: ${JSON.stringify(w)}`);
      }
      revisadas++;
    }
    expect(revisadas).toBe(137257);
  });
});
