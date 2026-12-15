/**
 * M2: Validador de formato de cédula (exactamente 10 dígitos ASCII, lenguaje D¹⁰).
 *
 * Estados: q0..q10 y estado sumidero qe. Único estado de aceptación: q10.
 * Importante: este AFD comprueba únicamente el formato de 10 dígitos; no verifica
 * la existencia real de una persona ni de una cédula.
 */

import { classifyDigitChar, DIGIT_ALPHABET, type DigitSymbolClass } from '../core/alphabet';
import { validateDfaDefinition } from '../core/dfa';
import type { DfaDefinition, StateMetadata } from '../core/types';

export type CedulaState =
  | 'q0'
  | 'q1'
  | 'q2'
  | 'q3'
  | 'q4'
  | 'q5'
  | 'q6'
  | 'q7'
  | 'q8'
  | 'q9'
  | 'q10'
  | 'qe';

const CEDULA_STATES: readonly CedulaState[] = [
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
  'qe',
];

function buildCedulaStateMeta(): Record<CedulaState, StateMetadata> {
  const meta = {} as Record<CedulaState, StateMetadata>;
  for (let i = 0; i <= 10; i += 1) {
    const id = `q${i}` as CedulaState;
    if (i === 0) {
      meta[id] = { label: 'q₀', description: 'Estado inicial (0 de 10 dígitos leídos).' };
    } else if (i === 10) {
      meta[id] = {
        label: 'q₁₀',
        description: 'Estado de aceptación: exactamente 10 dígitos ASCII leídos.',
      };
    } else {
      meta[id] = {
        label: `q${i}`,
        description: `${i} de 10 dígitos ASCII leídos.`,
      };
    }
  }
  meta.qe = {
    label: 'qₑ',
    description: 'Estado sumidero: carácter no numérico o longitud mayor a 10 dígitos.',
  };
  return meta;
}

function buildCedulaTransitions(): Record<CedulaState, Record<DigitSymbolClass, CedulaState>> {
  const table = {} as Record<CedulaState, Record<DigitSymbolClass, CedulaState>>;
  for (let i = 0; i < 10; i += 1) {
    const current = `q${i}` as CedulaState;
    const next = `q${i + 1}` as CedulaState;
    table[current] = { DIGIT: next, OTHER: 'qe' };
  }
  table.q10 = { DIGIT: 'qe', OTHER: 'qe' };
  table.qe = { DIGIT: 'qe', OTHER: 'qe' };
  return table;
}

function parseDigitProgress(state: CedulaState): number {
  if (state === 'qe') return -1;
  return Number(state.slice(1));
}

export const cedulaAutomaton: DfaDefinition<CedulaState, DigitSymbolClass> = {
  id: 'M2',
  name: 'M2: Validador de Cédula (Formato)',
  shortTitle: 'Cédula (10 dígitos exactos)',
  description: 'Acepta cadenas de exactamente diez dígitos ASCII (D¹⁰).',
  formalLanguage: 'L(M2) = { w ∈ {0..9}* | |w| = 10 } = D¹⁰',
  academicNote:
    'Este AFD valida únicamente el formato de 10 dígitos ASCII. No comprueba la existencia real de una persona o cédula; la comprobación modular del dígito verificador se ofrece como módulo complementario separado.',
  states: CEDULA_STATES,
  stateMeta: buildCedulaStateMeta(),
  alphabet: DIGIT_ALPHABET,
  classifyChar: classifyDigitChar,
  transitions: buildCedulaTransitions(),
  initialState: 'q0',
  acceptingStates: ['q10'],
  sinkState: 'qe',
  describeNonAcceptingEnd: (finalState) => {
    const count = parseDigitProgress(finalState);
    return {
      type: 'ENTRADA_INCOMPLETA',
      state: finalState,
      message: `Entrada incompleta: se requieren exactamente 10 dígitos ASCII (ingresados: ${count} de 10).`,
    };
  },
};

validateDfaDefinition(cedulaAutomaton);
