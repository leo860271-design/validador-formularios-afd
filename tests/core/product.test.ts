// Responsable: Cristian Cruz
// Pruebas del CONTRATO de src/core/product.ts sobre AFD de juguete. Se activan cuando existan
// producto y deltaEstrella. No suponen una codificación concreta de los pares (p, q).
import { describe, expect, it } from 'vitest';
import { nucleo } from '../../src/integracion/nucleo';
import { etiquetaPendiente } from '../helpers/casos';
import { problemasQuintupla } from '../helpers/quintupla';
import { PAR_DE_A, TERMINA_EN_B } from '../fixtures/juguete';

const { producto, deltaEstrella } = nucleo;
const listo = producto !== undefined && deltaEstrella !== undefined;
const titulo = 'Autómata producto';

describe.skipIf(!listo)(listo ? titulo : `${titulo} ${etiquetaPendiente('producto y deltaEstrella')}`, () => {
  const P = listo ? producto!(PAR_DE_A, TERMINA_EN_B) : undefined;

  it('el resultado es una quíntupla bien formada', () => {
    expect(problemasQuintupla(P!)).toEqual([]);
  });

  it('|Q| ≤ |Q₁|·|Q₂| y |F| ≤ |F₁|·|F₂|', () => {
    expect(P!.estados.length).toBeLessThanOrEqual(PAR_DE_A.estados.length * TERMINA_EN_B.estados.length);
    expect(P!.aceptacion.length).toBeLessThanOrEqual(PAR_DE_A.aceptacion.length * TERMINA_EN_B.aceptacion.length);
  });

  it('el estado inicial es (q₀₁, q₀₂): es distinto de los demás pares en su comportamiento', () => {
    // δ*((q₀₁, q₀₂), ε) = (q₀₁, q₀₂) ∉ F porque q₀₂ = s0 ∉ F₂
    expect(deltaEstrella!(P!, P!.inicial, '')).toBe(P!.inicial);
    expect(P!.aceptacion).not.toContain(P!.inicial);
  });

  it('δ se aplica componente a componente: "aab" lleva a un estado de F (par, s1)', () => {
    expect(P!.aceptacion).toContain(deltaEstrella!(P!, P!.inicial, 'aab'));
    expect(P!.aceptacion).not.toContain(deltaEstrella!(P!, P!.inicial, 'ab')); // impar
    expect(P!.aceptacion).not.toContain(deltaEstrella!(P!, P!.inicial, 'aa')); // no termina en b
  });
});
