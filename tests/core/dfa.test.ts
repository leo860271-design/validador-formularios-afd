// Responsable: Cristian Cruz
// Pruebas del CONTRATO del motor (src/core/dfa.ts) sobre AFD de juguete (tests/fixtures/juguete.ts),
// independientes de los cuatro autómatas del proyecto. Se activan cuando el motor exporte cada función.
import { describe, expect, it } from 'vitest';
import { nucleo } from '../../src/integracion/nucleo';
import { cadenasHasta } from '../helpers/cadenas';
import { etiquetaPendiente } from '../helpers/casos';
import { oraculoParDeA, oraculoTerminaEnB, PAR_DE_A, TERMINA_EN_B } from '../fixtures/juguete';

const { delta, deltaEstrella, acepta, ejecutar } = nucleo;
const nombre = (titulo: string, ok: boolean, falta: string) => (ok ? titulo : `${titulo} ${etiquetaPendiente(falta)}`);

describe.skipIf(!delta)(nombre('δ — una transición', !!delta, 'delta'), () => {
  it('δ(q, a) = δ_C(q, c(a))', () => {
    expect(delta!(PAR_DE_A, 'par', 'a')).toBe('impar');
    expect(delta!(PAR_DE_A, 'impar', 'b')).toBe('impar');
    expect(delta!(TERMINA_EN_B, 's0', 'ñ')).toBe('err');
  });
});

describe.skipIf(!deltaEstrella)(nombre('δ* — función de transición extendida', !!deltaEstrella, 'deltaEstrella'), () => {
  it('δ*(q, ε) = q (caso base de la definición recursiva)', () => {
    for (const q of PAR_DE_A.estados) expect(deltaEstrella!(PAR_DE_A, q, '')).toBe(q);
  });

  it('δ*(q, wa) = δ(δ*(q, w), a) para toda w de longitud ≤ 5', () => {
    for (const w of cadenasHasta(['a', 'b', 'x'], 5)) {
      for (const a of ['a', 'b', 'x']) {
        const izquierda = deltaEstrella!(TERMINA_EN_B, 's0', w + a);
        const intermedio = deltaEstrella!(TERMINA_EN_B, 's0', w);
        expect(izquierda).toBe(TERMINA_EN_B.delta[intermedio][TERMINA_EN_B.clasificar(a)]);
      }
    }
  });

  it('δ*(q, uv) = δ*(δ*(q, u), v)', () => {
    expect(deltaEstrella!(TERMINA_EN_B, 's0', 'aab' + 'ab')).toBe(
      deltaEstrella!(TERMINA_EN_B, deltaEstrella!(TERMINA_EN_B, 's0', 'aab'), 'ab'),
    );
  });
});

describe.skipIf(!acepta)(nombre('L(M) — aceptación', !!acepta, 'acepta'), () => {
  it('coincide con el oráculo en Σ^{≤6}', () => {
    for (const w of cadenasHasta(['a', 'b', 'c'], 6)) {
      expect(acepta!(PAR_DE_A, w)).toBe(oraculoParDeA(w));
      expect(acepta!(TERMINA_EN_B, w)).toBe(oraculoTerminaEnB(w));
    }
  });
});

describe.skipIf(!ejecutar)(nombre('Traza del recorrido', !!ejecutar, 'ejecutar'), () => {
  it('aplica δ una vez por carácter y la traza tiene longitud |w| + 1', () => {
    const r = ejecutar!(TERMINA_EN_B, 'abab');
    expect(r.pasos).toHaveLength(4);
    expect(r.estados).toEqual(['s0', 's0', 's1', 's0', 's1']);
    expect(r.final).toBe('s1');
    expect(r.aceptada).toBe(true);
    r.pasos.forEach((p, i) => {
      expect(p.indice).toBe(i);
      expect(p.desde).toBe(r.estados[i]);
      expect(p.hacia).toBe(r.estados[i + 1]);
    });
  });

  it('un carácter fuera de Σ lleva a la clase "otro" y se informa su posición', () => {
    const r = ejecutar!(TERMINA_EN_B, 'ab#b');
    expect(r.pasos[2]).toMatchObject({ simbolo: '#', clase: 'otro', desde: 's1', hacia: 'err' });
    expect(r.posicionError).toBe(2);
    expect(r.aceptada).toBe(false);
  });

  it('cuenta caracteres Unicode, no unidades UTF-16 (emoji = 1 paso)', () => {
    const r = ejecutar!(TERMINA_EN_B, 'a😀b');
    expect(r.pasos).toHaveLength(3);
    expect(r.pasos[1].simbolo).toBe('😀');
    expect(r.posicionError).toBe(1);
  });

  it('ε: cero pasos, estados = [q₀]', () => {
    const r = ejecutar!(PAR_DE_A, '');
    expect(r.estados).toEqual(['par']);
    expect(r.aceptada).toBe(true);
    expect(r.posicionError).toBeUndefined();
  });

  it('coincide con acepta() en Σ^{≤5}', () => {
    if (!acepta) return;
    for (const w of cadenasHasta(['a', 'b', 'c'], 5)) {
      expect(ejecutar!(TERMINA_EN_B, w).aceptada).toBe(acepta(TERMINA_EN_B, w));
    }
  });
});
