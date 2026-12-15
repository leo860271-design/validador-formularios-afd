/**
 * M1: Validador numérico (lenguaje D⁺, donde D = {0, 1, ..., 9}).
 *
 * Estados:
 * - q0: estado inicial (sin dígitos leídos aún)
 * - q1: uno o más dígitos ASCII válidos (estado de aceptación)
 * - qe: estado sumidero (cualquier símbolo distinto de dígito ASCII)
 */

import { classifyDigitChar, DIGIT_ALPHABET, type DigitSymbolClass } from '../core/alphabet';
import { validateDfaDefinition } from '../core/dfa';
import type { DfaDefinition } from '../core/types';

export type NumericState = 'q0' | 'q1' | 'qe';

export const numericAutomaton: DfaDefinition<NumericState, DigitSymbolClass> = {
  id: 'M1',
  name: 'M1: Validador Numérico',
  shortTitle: 'Número entero positivo (D⁺)',
  description: 'Acepta exclusivamente cadenas de uno o más dígitos ASCII del 0 al 9.',
  formalLanguage: 'L(M1) = { w ∈ Σ* | |w| ≥ 1 ∧ ∀c ∈ w, c ∈ {0..9} } = D⁺',
  states: ['q0', 'q1', 'qe'],
  stateMeta: {
    q0: {
      label: 'q₀',
      description: 'Estado inicial (cadena aún vacía; requiere al menos un dígito).',
    },
    q1: {
      label: 'q₁',
      description: 'Estado de aceptación: uno o más dígitos ASCII válidos leídos.',
    },
    qe: {
      label: 'qₑ',
      description: 'Estado sumidero: se detectó un carácter no numérico.',
    },
  },
  alphabet: DIGIT_ALPHABET,
  classifyChar: classifyDigitChar,
  transitions: {
    q0: { DIGIT: 'q1', OTHER: 'qe' },
    q1: { DIGIT: 'q1', OTHER: 'qe' },
    qe: { DIGIT: 'qe', OTHER: 'qe' },
  },
  initialState: 'q0',
  acceptingStates: ['q1'],
  sinkState: 'qe',
  describeNonAcceptingEnd: (finalState) => ({
    type: 'ENTRADA_INCOMPLETA',
    state: finalState,
    message: 'Entrada incompleta: ingrese al menos un dígito ASCII (0-9).',
  }),
};

validateDfaDefinition(numericAutomaton);
