// Pruebas de la propia infraestructura de pruebas (se ejecutan siempre).
import { describe, expect, it } from 'vitest';
import { cadenasHasta, totalCadenas } from './cadenas';
import { problemasClasificador, problemasQuintupla, SIMBOLOS_BORDE } from './quintupla';
import { oraculoParDeA, oraculoTerminaEnB, PAR_DE_A, TERMINA_EN_B } from '../fixtures/juguete';
import type { AFD } from '../../src/core/types';

describe('Generador de Σ^{≤k}', () => {
  it('produce exactamente Σ|Σ|^i cadenas, sin repetir', () => {
    const todas = [...cadenasHasta(['0', 'a', ' '], 4)];
    expect(todas.length).toBe(totalCadenas(3, 4));
    expect(new Set(todas).size).toBe(todas.length);
    expect(todas[0]).toBe('');
  });

  it('k = 0 produce solo ε', () => {
    expect([...cadenasHasta(['x'], 0)]).toEqual(['']);
  });
});

describe('Verificador de la quíntupla', () => {
  it('acepta los AFD de juguete bien formados', () => {
    expect(problemasQuintupla(PAR_DE_A)).toEqual([]);
    expect(problemasQuintupla(TERMINA_EN_B)).toEqual([]);
    expect(problemasClasificador(TERMINA_EN_B, SIMBOLOS_BORDE)).toEqual([]);
  });

  it('detecta δ parcial, F ⊄ Q, q₀ ∉ Q y un estado de error que no es sumidero', () => {
    const roto = {
      ...TERMINA_EN_B,
      inicial: 'q9',
      aceptacion: ['s1', 'fantasma'],
      delta: { ...TERMINA_EN_B.delta, s1: { a: 's0', b: 's1' }, err: { a: 's0', b: 'err', otro: 'err' } },
    } as unknown as AFD;
    const problemas = problemasQuintupla(roto).join('\n');
    expect(problemas).toContain('q₀ = q9 no pertenece a Q');
    expect(problemas).toContain('fantasma no pertenece a Q');
    expect(problemas).toContain('δ(s1, otro) no está definida');
    expect(problemas).toContain('no es sumidero');
  });

  it('detecta un clasificador que no es total', () => {
    const parcial = { ...PAR_DE_A, clasificar: (s: string) => (s === 'a' ? 'a' : 'desconocida') } as unknown as AFD;
    expect(problemasClasificador(parcial, ['a', 'ñ'])).toHaveLength(1);
  });
});

describe('Oráculos independientes', () => {
  it('par de a', () => {
    expect(oraculoParDeA('')).toBe(true);
    expect(oraculoParDeA('aba')).toBe(true);
    expect(oraculoParDeA('ab')).toBe(false);
  });
  it('termina en b', () => {
    expect(oraculoTerminaEnB('')).toBe(false);
    expect(oraculoTerminaEnB('aab')).toBe(true);
    expect(oraculoTerminaEnB('ba')).toBe(false);
    expect(oraculoTerminaEnB('acb')).toBe(false);
  });
});
