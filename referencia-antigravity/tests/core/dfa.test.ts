import { describe, expect, it } from 'vitest';
import {
  accepts,
  evaluateDfa,
  extendedTransition,
  stepTransition,
  toQuintupleSummary,
  validateDfaDefinition,
} from '../../src/core/dfa';
import { classifyDigitChar, DIGIT_ALPHABET } from '../../src/core/alphabet';
import type { DfaDefinition } from '../../src/core/types';
import { numericAutomaton } from '../../src/automata/numeric';

describe('motor general AFD (src/core/dfa.ts)', () => {
  it('procesa una transición individual δ(q, a)', () => {
    const step1 = stepTransition(numericAutomaton, 'q0', '5');
    expect(step1).toEqual({ nextState: 'q1', symbolClass: 'DIGIT' });

    const step2 = stepTransition(numericAutomaton, 'q1', 'x');
    expect(step2).toEqual({ nextState: 'qe', symbolClass: 'OTHER' });
  });

  it('calcula correctamente la función de transición extendida δ*(q, w)', () => {
    expect(extendedTransition(numericAutomaton, 'q0', '')).toBe('q0');
    expect(extendedTransition(numericAutomaton, 'q0', '2026')).toBe('q1');
    expect(extendedTransition(numericAutomaton, 'q1', '2026')).toBe('q1');
    expect(extendedTransition(numericAutomaton, 'q0', '20a6')).toBe('qe');
  });

  it('acepta o rechaza en modo rápido O(1) espacial mediante accepts()', () => {
    expect(accepts(numericAutomaton, '42')).toBe(true);
    expect(accepts(numericAutomaton, '')).toBe(false);
    expect(accepts(numericAutomaton, '4a2')).toBe(false);
  });

  it('conserva todos los estados recorridos, traza completa y posición exacta del primer error', () => {
    const result = evaluateDfa(numericAutomaton, '12🚀4');
    expect(result.accepted).toBe(false);
    expect(result.status).toBe('rejected');
    expect(result.symbolsCount).toBe(4);
    expect(result.visitedStates).toEqual(['q0', 'q1', 'q1', 'qe', 'qe']);
    expect(result.finalState).toBe('qe');
    expect(result.reachedSink).toBe(true);
    expect(result.firstError).toMatchObject({
      type: 'TRANSICION_SUMIDERO',
      charIndex: 2,
      position: 3,
      char: '🚀',
      symbolClass: 'OTHER',
      fromState: 'q1',
    });
    expect(result.trace).toHaveLength(4);
    expect(result.trace[2]?.enteredSink).toBe(true);
    expect(result.trace[3]?.enteredSink).toBe(false);
  });

  it('maneja cadenas vacías distinguiendo entrada incompleta sin sumidero', () => {
    const emptyRes = evaluateDfa(numericAutomaton, '');
    expect(emptyRes.accepted).toBe(false);
    expect(emptyRes.status).toBe('incomplete');
    expect(emptyRes.visitedStates).toEqual(['q0']);
    expect(emptyRes.trace).toHaveLength(0);
    expect(emptyRes.reachedSink).toBe(false);
    expect(emptyRes.firstError?.type).toBe('ENTRADA_INCOMPLETA');
  });

  it('valida totalidad y consistencia de M = (Q, Σ, δ, q₀, F)', () => {
    expect(() => validateDfaDefinition(numericAutomaton)).not.toThrow();

    const brokenDfa = {
      ...numericAutomaton,
      transitions: {
        q0: { DIGIT: 'q1' },
        q1: { DIGIT: 'q1', OTHER: 'qe' },
        qe: { DIGIT: 'qe', OTHER: 'qe' },
      },
    } as unknown as DfaDefinition;

    expect(() => validateDfaDefinition(brokenDfa)).toThrow(/total/i);

    const invalidInitial: DfaDefinition = {
      ...numericAutomaton,
      initialState: 'q99' as 'q0',
    };
    expect(() => validateDfaDefinition(invalidInitial)).toThrow(/estado inicial/i);

    const badTarget = {
      ...numericAutomaton,
      transitions: {
        q0: { DIGIT: 'qX', OTHER: 'qe' },
        q1: { DIGIT: 'q1', OTHER: 'qe' },
        qe: { DIGIT: 'qe', OTHER: 'qe' },
      },
    } as unknown as DfaDefinition;
    expect(() => validateDfaDefinition(badTarget)).toThrow(/fuera de Q/i);
  });

  it('genera el resumen formal de la quíntupla', () => {
    const summary = toQuintupleSummary(numericAutomaton);
    expect(summary.states).toEqual(['q0', 'q1', 'qe']);
    expect(summary.initialState).toBe('q0');
    expect(summary.acceptingStates).toEqual(['q1']);
    expect(summary.sinkState).toBe('qe');
    expect(summary.transitionsCount).toBe(6);
    expect(summary.formalNotation).toContain('q0');
    expect(DIGIT_ALPHABET).toHaveLength(2);
    expect(classifyDigitChar('0')).toBe('DIGIT');
  });
});
