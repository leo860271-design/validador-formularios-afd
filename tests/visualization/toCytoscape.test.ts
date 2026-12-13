// Responsable: Cristian Cruz / Anthony Vinueza
// La traza se escribe a mano (no depende del motor): estas pruebas se ejecutan siempre.
import { describe, expect, it } from 'vitest';
import type { ElementDefinition } from 'cytoscape';
import { aElementosCytoscape, aristasAgrupadas, ID_INICIO } from '../../src/visualization/toCytoscape';
import type { Recorrido } from '../../src/core/types';
import { TERMINA_EN_B } from '../fixtures/juguete';

const nodos = (els: ElementDefinition[]) => els.filter((e) => e.group === 'nodes' && e.data.id !== ID_INICIO);
const aristas = (els: ElementDefinition[]) => els.filter((e) => e.group === 'edges');
const clasesDe = (els: ElementDefinition[], id: string) =>
  (els.find((e) => e.data.id === id)?.classes as string | undefined)?.split(' ').filter(Boolean) ?? [];

// Traza de "ab#" en TERMINA_EN_B, calculada a mano: s0 —a→ s0 —b→ s1 —#→ err
const TRAZA: Recorrido = {
  cadena: 'ab#',
  pasos: [
    { indice: 0, simbolo: 'a', clase: 'a', desde: 's0', hacia: 's0' },
    { indice: 1, simbolo: 'b', clase: 'b', desde: 's0', hacia: 's1' },
    { indice: 2, simbolo: '#', clase: 'otro', desde: 's1', hacia: 'err' },
  ],
  estados: ['s0', 's0', 's1', 'err'],
  final: 'err',
  aceptada: false,
  posicionError: 2,
};

describe('Conversión AFD → Cytoscape', () => {
  it('un nodo por estado de Q, más el nodo auxiliar de la flecha inicial', () => {
    const els = aElementosCytoscape(TERMINA_EN_B);
    expect(nodos(els).map((e) => e.data.id)).toEqual(['s0', 's1', 'err']);
    expect(els.some((e) => e.data.id === ID_INICIO)).toBe(true);
  });

  it('marca el estado inicial, los de F y el de error', () => {
    const els = aElementosCytoscape(TERMINA_EN_B);
    expect(clasesDe(els, 's0')).toContain('inicial');
    expect(clasesDe(els, 's1')).toContain('aceptacion');
    expect(clasesDe(els, 'err')).toContain('error');
    expect(clasesDe(els, 's0')).not.toContain('aceptacion');
  });

  it('agrupa en una arista las clases con el mismo origen y destino', () => {
    const grupos = aristasAgrupadas(TERMINA_EN_B);
    expect(grupos.get('err→err')?.clases).toEqual(['a', 'b', 'otro']);
    // 3 estados × 3 clases = 9 transiciones, pero solo 7 pares (origen, destino) distintos
    expect(grupos.size).toBe(7);
    const els = aElementosCytoscape(TERMINA_EN_B);
    expect(aristas(els)).toHaveLength(7 + 1); // + flecha inicial
    expect(els.find((e) => e.data.id === 'err→err')?.data.label).toBe('a, b, otro');
    expect(clasesDe(els, 'err→err')).toEqual(expect.arrayContaining(['lazo', 'lazo-error']));
  });

  it('la traza marca los nodos y aristas recorridos', () => {
    const els = aElementosCytoscape(TERMINA_EN_B, TRAZA);
    expect(clasesDe(els, 's0')).toContain('visitado');
    expect(clasesDe(els, 'err')).toContain('actual');
    expect(clasesDe(els, 's0→s1')).toContain('recorrida');
    expect(clasesDe(els, 's1→err')).toEqual(expect.arrayContaining(['recorrida', 'actual', 'hacia-error']));
    expect(clasesDe(els, 's1→s0')).not.toContain('recorrida');
  });

  it('con paso = k solo muestra los k primeros caracteres', () => {
    const els = aElementosCytoscape(TERMINA_EN_B, TRAZA, 1);
    expect(clasesDe(els, 's0')).toContain('actual');
    expect(clasesDe(els, 's0→s0')).toEqual(expect.arrayContaining(['recorrida', 'actual', 'lazo']));
    expect(clasesDe(els, 's1')).not.toContain('visitado');
    expect(clasesDe(els, 's0→s1')).not.toContain('recorrida');
  });

  it('con paso = 0 solo q₀ está activo; un paso fuera de rango se acota', () => {
    expect(clasesDe(aElementosCytoscape(TERMINA_EN_B, TRAZA, 0), 's0')).toContain('actual');
    expect(clasesDe(aElementosCytoscape(TERMINA_EN_B, TRAZA, 99), 'err')).toContain('actual');
    expect(clasesDe(aElementosCytoscape(TERMINA_EN_B, TRAZA, -4), 's0')).toContain('actual');
  });

  it('no dibuja transiciones indefinidas (δ parcial)', () => {
    const parcial = { ...TERMINA_EN_B, delta: { ...TERMINA_EN_B.delta, s1: { a: 's0', b: 's1' } } } as typeof TERMINA_EN_B;
    expect(aristasAgrupadas(parcial).has('s1→err')).toBe(false);
  });
});
