import { describe, expect, it } from 'vitest';
import { accepts, evaluateDfa, validateDfaDefinition } from '../../src/core/dfa';
import { numericAutomaton } from '../../src/automata/numeric';

describe('M1: Validador numérico (D⁺)', () => {
  it('tiene tabla de transición total y quíntupla válida', () => {
    expect(() => validateDfaDefinition(numericAutomaton)).not.toThrow();
    expect(numericAutomaton.states).toEqual(['q0', 'q1', 'qe']);
    expect(numericAutomaton.acceptingStates).toEqual(['q1']);
  });

  it('acepta los ejemplos válidos obligatorios', () => {
    for (const valid of ['2026', '123456', '0', '00001']) {
      expect(accepts(numericAutomaton, valid)).toBe(true);
      const res = evaluateDfa(numericAutomaton, valid);
      expect(res.finalState).toBe('q1');
      expect(res.statusLabel).toBe('Cadena aceptada');
    }
  });

  it('rechaza los ejemplos inválidos obligatorios y detecta el primer error', () => {
    expect(accepts(numericAutomaton, '')).toBe(false);

    const invalidCases = [
      { input: 'abc', expectedPos: 1, expectedChar: 'a' },
      { input: '20a6', expectedPos: 3, expectedChar: 'a' },
      { input: '-25', expectedPos: 1, expectedChar: '-' },
      { input: '12.5', expectedPos: 3, expectedChar: '.' },
      { input: ' ', expectedPos: 1, expectedChar: ' ' },
      { input: '12 3', expectedPos: 3, expectedChar: ' ' },
      { input: '2026ñ', expectedPos: 5, expectedChar: 'ñ' },
    ];

    for (const testCase of invalidCases) {
      const res = evaluateDfa(numericAutomaton, testCase.input);
      expect(res.accepted).toBe(false);
      expect(res.finalState).toBe('qe');
      expect(res.firstError?.position).toBe(testCase.expectedPos);
      expect(res.firstError?.char).toBe(testCase.expectedChar);
    }
  });
});
