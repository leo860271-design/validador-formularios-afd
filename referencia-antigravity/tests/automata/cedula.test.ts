import { describe, expect, it } from 'vitest';
import { accepts, evaluateDfa, validateDfaDefinition } from '../../src/core/dfa';
import { cedulaAutomaton } from '../../src/automata/cedula';

describe('M2: Validador de cédula (formato exacto D¹⁰)', () => {
  it('tiene estados q0..q10 y qe con tabla total', () => {
    expect(() => validateDfaDefinition(cedulaAutomaton)).not.toThrow();
    expect(cedulaAutomaton.states).toHaveLength(12);
    expect(cedulaAutomaton.acceptingStates).toEqual(['q10']);
    expect(cedulaAutomaton.sinkState).toBe('qe');
  });

  it('acepta exactamente diez dígitos ASCII independientemente del dígito verificador', () => {
    for (const validFormat of ['1710034065', '1710034069', '0000000000', '9999999999']) {
      expect(accepts(cedulaAutomaton, validFormat)).toBe(true);
      const res = evaluateDfa(cedulaAutomaton, validFormat);
      expect(res.finalState).toBe('q10');
      expect(res.visitedStates).toEqual([
        'q0',
        'q1',
        'q2',
        'q3',
        'q4',
        'q5',
        'q6',
        'q7',
        'q8',
        'q9',
        'q10',
      ]);
    }
  });

  it('rechaza cadenas con menos de 10 dígitos como entrada incompleta', () => {
    const shortRes = evaluateDfa(cedulaAutomaton, '17100');
    expect(shortRes.accepted).toBe(false);
    expect(shortRes.status).toBe('incomplete');
    expect(shortRes.finalState).toBe('q5');
    expect(shortRes.reachedSink).toBe(false);

    const emptyRes = evaluateDfa(cedulaAutomaton, '');
    expect(emptyRes.accepted).toBe(false);
    expect(emptyRes.finalState).toBe('q0');
  });

  it('rechaza cadenas con más de 10 dígitos o caracteres no numéricos enviando a qe', () => {
    const tooLong = evaluateDfa(cedulaAutomaton, '17100340651');
    expect(tooLong.accepted).toBe(false);
    expect(tooLong.finalState).toBe('qe');
    expect(tooLong.firstError?.position).toBe(11);

    const nonDigit = evaluateDfa(cedulaAutomaton, '17100-4065');
    expect(nonDigit.accepted).toBe(false);
    expect(nonDigit.finalState).toBe('qe');
    expect(nonDigit.firstError?.position).toBe(6);
    expect(nonDigit.firstError?.char).toBe('-');

    const unicodeChar = evaluateDfa(cedulaAutomaton, '171003406🚀');
    expect(unicodeChar.accepted).toBe(false);
    expect(unicodeChar.firstError?.position).toBe(10);
  });
});
