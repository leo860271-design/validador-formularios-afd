import { describe, expect, it } from 'vitest';
import { accepts } from '../../src/core/dfa';
import { buildProductDfa } from '../../src/core/product';
import {
  classifyPasswordChar,
  PASSWORD_ALPHABET,
  type PasswordSymbolClass,
} from '../../src/core/alphabet';
import {
  passwordDigitAutomaton,
  passwordLengthAutomaton,
  passwordUpperAutomaton,
} from '../../src/automata/password';
import { numericAutomaton } from '../../src/automata/numeric';
import type { DfaDefinition } from '../../src/core/types';

describe('producto cartesiano de autómatas (src/core/product.ts)', () => {
  it('construye A2 × A3 y cumple L(A2 × A3) = L(A2) ∩ L(A3)', () => {
    const product = buildProductDfa(passwordDigitAutomaton, passwordUpperAutomaton, {
      id: 'A2xA3',
      name: 'Dígito y Mayúscula',
      shortTitle: 'A2 × A3',
      description: 'Intersección de dígito y mayúscula',
      formalLanguage: 'L(A2) ∩ L(A3)',
    });

    expect(product.dfa.states).toHaveLength(4);
    expect(product.dfa.initialState).toBe('(D0,U0)');
    expect(product.dfa.acceptingStates).toEqual(['(D1,U1)']);

    const samples = ['', 'abc', '123', 'ABC', 'a1B', '9Z', 'áéí', '🚀A1'];
    for (const sample of samples) {
      const expected =
        accepts(passwordDigitAutomaton, sample) && accepts(passwordUpperAutomaton, sample);
      expect(accepts(product.dfa, sample)).toBe(expected);
    }
  });

  it('rechaza construir producto con alfabetos incompatibles', () => {
    const incompatible: DfaDefinition<'s0', PasswordSymbolClass> = {
      id: 'INC',
      name: 'Inc',
      shortTitle: 'Inc',
      description: 'Inc',
      formalLanguage: '∅',
      states: ['s0'],
      stateMeta: { s0: { label: 's0', description: 's0' } },
      alphabet: PASSWORD_ALPHABET,
      classifyChar: classifyPasswordChar,
      transitions: { s0: { DIGIT: 's0', UPPER: 's0', OTHER: 's0' } },
      initialState: 's0',
      acceptingStates: [],
    };

    expect(() =>
      buildProductDfa(
        numericAutomaton as unknown as DfaDefinition<string, string>,
        incompatible as unknown as DfaDefinition<string, string>,
        {
          id: 'BAD',
          name: 'Bad',
          shortTitle: 'Bad',
          description: 'Bad',
          formalLanguage: '∅',
        },
      ),
    ).toThrow(/alfabetos/i);

    expect(passwordLengthAutomaton.states).toHaveLength(9);
  });
});
