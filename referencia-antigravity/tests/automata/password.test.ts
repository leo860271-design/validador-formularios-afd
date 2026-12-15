import { describe, expect, it } from 'vitest';
import { accepts, evaluateDfa, validateDfaDefinition } from '../../src/core/dfa';
import {
  decodePasswordProductState,
  passwordAutomaton,
  passwordDigitAutomaton,
  passwordLengthAutomaton,
  passwordUpperAutomaton,
} from '../../src/automata/password';

describe('M4: Validador de contraseña (producto A1 × A2 × A3)', () => {
  it('mantiene tablas totales en los tres autómatas base y en el producto de 36 estados', () => {
    expect(() => validateDfaDefinition(passwordLengthAutomaton)).not.toThrow();
    expect(() => validateDfaDefinition(passwordDigitAutomaton)).not.toThrow();
    expect(() => validateDfaDefinition(passwordUpperAutomaton)).not.toThrow();
    expect(() => validateDfaDefinition(passwordAutomaton)).not.toThrow();

    expect(passwordAutomaton.states).toHaveLength(36);
    expect(passwordAutomaton.initialState).toBe('(L0,D0,U0)');
    expect(passwordAutomaton.acceptingStates).toEqual(['(L8,D1,U1)']);
  });

  it('acepta los ejemplos válidos obligatorios', () => {
    for (const valid of ['Clave2026', 'Software1', 'Abcdefg1', 'A1🚀abcdef']) {
      expect(accepts(passwordAutomaton, valid)).toBe(true);
      const res = evaluateDfa(passwordAutomaton, valid);
      expect(res.finalState).toBe('(L8,D1,U1)');
      const decoded = decodePasswordProductState(res.finalState);
      expect(decoded.lengthSatisfied).toBe(true);
      expect(decoded.digitSatisfied).toBe(true);
      expect(decoded.upperSatisfied).toBe(true);
    }
  });

  it('rechaza los ejemplos inválidos obligatorios e indica la condición incumplida', () => {
    const shortRes = evaluateDfa(passwordAutomaton, 'Clave20');
    expect(shortRes.accepted).toBe(false);
    expect(shortRes.firstError?.type).toBe('CONDICION_INCUMPLIDA');
    expect(shortRes.firstError?.message).toContain('longitud mínima de 8');

    const noUpperRes = evaluateDfa(passwordAutomaton, 'clave2026');
    expect(noUpperRes.accepted).toBe(false);
    expect(noUpperRes.firstError?.message).toContain('mayúscula');

    const noDigitRes = evaluateDfa(passwordAutomaton, 'ClaveXYZW');
    expect(noDigitRes.accepted).toBe(false);
    expect(noDigitRes.firstError?.message).toContain('dígito');

    const emptyRes = evaluateDfa(passwordAutomaton, '');
    expect(emptyRes.accepted).toBe(false);
    expect(emptyRes.status).toBe('incomplete');
  });
});
