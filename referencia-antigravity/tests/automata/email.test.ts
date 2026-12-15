import { describe, expect, it } from 'vitest';
import { accepts, evaluateDfa, validateDfaDefinition } from '../../src/core/dfa';
import { emailAutomaton } from '../../src/automata/email';

describe('M3: Validador de correo institucional (@espoch.edu.ec)', () => {
  it('tiene tabla total de 17 estados × 14 clases de símbolos', () => {
    expect(() => validateDfaDefinition(emailAutomaton)).not.toThrow();
    expect(emailAutomaton.states).toHaveLength(17);
    expect(emailAutomaton.alphabet).toHaveLength(14);
    expect(emailAutomaton.acceptingStates).toEqual(['q15']);
  });

  it('acepta los correos institucionales válidos requeridos', () => {
    const validEmails = [
      'leo@espoch.edu.ec',
      'leo.concha@espoch.edu.ec',
      'usuario2026@espoch.edu.ec',
      'A_1.b@espoch.edu.ec',
    ];
    for (const email of validEmails) {
      expect(accepts(emailAutomaton, email)).toBe(true);
      const res = evaluateDfa(emailAutomaton, email);
      expect(res.finalState).toBe('q15');
    }
  });

  it('rechaza los correos inválidos requeridos y detecta la posición del error', () => {
    const invalidCases = [
      { input: 'leo@gmail.com', pos: 5, char: 'g' },
      { input: '@espoch.edu.ec', pos: 1, char: '@' },
      { input: 'leo@espoch.edu.com', pos: 16, char: 'c' },
      { input: 'leo@@espoch.edu.ec', pos: 5, char: '@' },
      { input: '123@espoch.edu.ec', pos: 1, char: '1' },
      { input: 'leo@espoch.edu.ec.ec', pos: 18, char: '.' },
      { input: 'leo@ESPOCH.edu.ec', pos: 5, char: 'E' },
      { input: 'leó@espoch.edu.ec', pos: 3, char: 'ó' },
    ];

    for (const c of invalidCases) {
      const res = evaluateDfa(emailAutomaton, c.input);
      expect(res.accepted).toBe(false);
      expect(res.finalState).toBe('qe');
      expect(res.firstError?.position).toBe(c.pos);
      expect(res.firstError?.char).toBe(c.char);
    }

    const incomplete = evaluateDfa(emailAutomaton, 'leo@espoch.edu');
    expect(incomplete.accepted).toBe(false);
    expect(incomplete.status).toBe('incomplete');
    expect(incomplete.finalState).toBe('q12');
  });
});
