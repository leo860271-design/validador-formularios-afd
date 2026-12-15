import { describe, expect, it } from 'vitest';
import { evaluateDfa } from '../../src/core/dfa';
import { numericAutomaton } from '../../src/automata/numeric';
import { emailAutomaton } from '../../src/automata/email';
import { passwordAutomaton } from '../../src/automata/password';
import { buildCytoscapeElements } from '../../src/visualization/toCytoscape';

describe('generación automática de diagramas Cytoscape (src/visualization/toCytoscape.ts)', () => {
  it('genera nodos, flecha inicial, doble circunferencia y sumidero directamente desde el AFD', () => {
    const evalResult = evaluateDfa(numericAutomaton, '20a');
    const elements = buildCytoscapeElements(numericAutomaton, evalResult);

    const startAnchor = elements.find((e) => e.data.id === '__start__');
    const startEdge = elements.find((e) => e.data.id === '__start_edge__');
    expect(startAnchor).toBeDefined();
    expect(startEdge?.data.target).toBe('q0');

    const q1Node = elements.find((e) => e.data.id === 'q1');
    expect(q1Node?.classes).toContain('accepting');
    expect(q1Node?.classes).toContain('visited');

    const qeNode = elements.find((e) => e.data.id === 'qe');
    expect(qeNode?.classes).toContain('sink');
    expect(qeNode?.classes).toContain('current');
    expect(qeNode?.classes).toContain('current-rejected');

    const errorEdge = elements.find((e) => e.data.id === 'edge_q1__qe');
    expect(errorEdge?.classes).toContain('traversed');
    expect(errorEdge?.classes).toContain('traversed-error');
  });

  it('agrupa transiciones paralelas en M3 sin perder símbolos de Σ', () => {
    const elements = buildCytoscapeElements(emailAutomaton);
    const edgeToQ3 = elements.find((e) => e.data.id === 'edge_q2__q3');
    expect(edgeToQ3?.data.symbolIds).toEqual(['e']);

    const edgeToSinkFromQ2 = elements.find((e) => e.data.id === 'edge_q2__qe');
    expect(edgeToSinkFromQ2?.data.symbolIds).toHaveLength(13);
    expect(edgeToSinkFromQ2?.data.label).toContain('Σ \\');
  });

  it('soporta subgrafo de traza activa para el autómata producto M4 (36 estados)', () => {
    const evalM4 = evaluateDfa(passwordAutomaton, 'Clave2026');
    const fullElements = buildCytoscapeElements(passwordAutomaton, evalM4);
    const fullStateNodes = fullElements.filter((e) =>
      String(e.classes).includes('dfa-state'),
    );
    expect(fullStateNodes).toHaveLength(36);

    const activeElements = buildCytoscapeElements(passwordAutomaton, evalM4, {
      activeTraceOnly: true,
    });
    const activeStateNodes = activeElements.filter((e) =>
      String(e.classes).includes('dfa-state'),
    );
    expect(activeStateNodes.length).toBeLessThan(36);
    expect(activeStateNodes.some((n) => n.data.id === '(L8,D1,U1)')).toBe(true);
  });
});
