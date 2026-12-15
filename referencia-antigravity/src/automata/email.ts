/**
 * M3: Validador de correo institucional (@espoch.edu.ec).
 *
 * Gramática simplificada para fines académicos (no validador universal RFC 5322):
 * - El nombre de usuario comienza con una letra ASCII (A-Z o a-z).
 * - Los caracteres siguientes del usuario pueden ser letras ASCII, dígitos, '.' o '_'.
 * - Debe existir exactamente una '@'.
 * - El dominio '@espoch.edu.ec' se reconoce carácter por carácter mediante estados.
 */

import {
  classifyEmailChar,
  EMAIL_ALPHABET,
  EMAIL_LETTER_CLASSES,
  type EmailSymbolClass,
} from '../core/alphabet';
import { validateDfaDefinition } from '../core/dfa';
import type { DfaDefinition, StateMetadata } from '../core/types';

export type EmailState =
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
  | 'q11'
  | 'q12'
  | 'q13'
  | 'q14'
  | 'q15'
  | 'qe';

const EMAIL_STATES: readonly EmailState[] = [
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
  'q11',
  'q12',
  'q13',
  'q14',
  'q15',
  'qe',
];

const DOMAIN_SEQUENCE: readonly {
  from: EmailState;
  expected: EmailSymbolClass;
  to: EmailState;
  prefix: string;
}[] = [
  { from: 'q2', expected: 'e', to: 'q3', prefix: '@e' },
  { from: 'q3', expected: 's', to: 'q4', prefix: '@es' },
  { from: 'q4', expected: 'p', to: 'q5', prefix: '@esp' },
  { from: 'q5', expected: 'o', to: 'q6', prefix: '@espo' },
  { from: 'q6', expected: 'c', to: 'q7', prefix: '@espoc' },
  { from: 'q7', expected: 'h', to: 'q8', prefix: '@espoch' },
  { from: 'q8', expected: 'DOT', to: 'q9', prefix: '@espoch.' },
  { from: 'q9', expected: 'e', to: 'q10', prefix: '@espoch.e' },
  { from: 'q10', expected: 'd', to: 'q11', prefix: '@espoch.ed' },
  { from: 'q11', expected: 'u', to: 'q12', prefix: '@espoch.edu' },
  { from: 'q12', expected: 'DOT', to: 'q13', prefix: '@espoch.edu.' },
  { from: 'q13', expected: 'e', to: 'q14', prefix: '@espoch.edu.e' },
  { from: 'q14', expected: 'c', to: 'q15', prefix: '@espoch.edu.ec' },
];

function createRow(
  overrides: Partial<Record<EmailSymbolClass, EmailState>>,
  defaultTarget: EmailState = 'qe',
): Record<EmailSymbolClass, EmailState> {
  const row = {} as Record<EmailSymbolClass, EmailState>;
  for (const sym of EMAIL_ALPHABET) {
    row[sym.id] = overrides[sym.id] ?? defaultTarget;
  }
  return row;
}

function buildEmailStateMeta(): Record<EmailState, StateMetadata> {
  const meta: Record<EmailState, StateMetadata> = {
    q0: { label: 'q₀', description: 'Estado inicial (espera una letra ASCII inicial).' },
    q1: {
      label: 'q₁',
      description: 'Usuario válido en lectura (acepta letras, dígitos, . o _; @ inicia dominio).',
    },
    q2: { label: 'q₂', description: "Se leyó '@' (espera 'e' de espoch.edu.ec)." },
    q3: { label: 'q₃', description: "Prefijo '@e' reconocido." },
    q4: { label: 'q₄', description: "Prefijo '@es' reconocido." },
    q5: { label: 'q₅', description: "Prefijo '@esp' reconocido." },
    q6: { label: 'q₆', description: "Prefijo '@espo' reconocido." },
    q7: { label: 'q₇', description: "Prefijo '@espoc' reconocido." },
    q8: { label: 'q₈', description: "Prefijo '@espoch' reconocido." },
    q9: { label: 'q₉', description: "Prefijo '@espoch.' reconocido." },
    q10: { label: 'q₁₀', description: "Prefijo '@espoch.e' reconocido." },
    q11: { label: 'q₁₁', description: "Prefijo '@espoch.ed' reconocido." },
    q12: { label: 'q₁₂', description: "Prefijo '@espoch.edu' reconocido." },
    q13: { label: 'q₁₃', description: "Prefijo '@espoch.edu.' reconocido." },
    q14: { label: 'q₁₄', description: "Prefijo '@espoch.edu.e' reconocido." },
    q15: {
      label: 'q₁₅',
      description: 'Estado de aceptación: correo institucional @espoch.edu.ec completo.',
    },
    qe: {
      label: 'qₑ',
      description: 'Estado sumidero: formato de usuario inválido, arroba extra o dominio distinto.',
    },
  };
  return meta;
}

function buildEmailTransitions(): Record<EmailState, Record<EmailSymbolClass, EmailState>> {
  const q0Overrides: Partial<Record<EmailSymbolClass, EmailState>> = {};
  const q1Overrides: Partial<Record<EmailSymbolClass, EmailState>> = {
    DIGIT: 'q1',
    DOT: 'q1',
    UNDERSCORE: 'q1',
    AT: 'q2',
  };

  for (const letterClass of EMAIL_LETTER_CLASSES) {
    q0Overrides[letterClass] = 'q1';
    q1Overrides[letterClass] = 'q1';
  }

  const table = {} as Record<EmailState, Record<EmailSymbolClass, EmailState>>;
  table.q0 = createRow(q0Overrides, 'qe');
  table.q1 = createRow(q1Overrides, 'qe');

  for (const step of DOMAIN_SEQUENCE) {
    table[step.from] = createRow({ [step.expected]: step.to }, 'qe');
  }

  table.q15 = createRow({}, 'qe');
  table.qe = createRow({}, 'qe');
  return table;
}

const EXPECTED_BY_DOMAIN_STATE: Partial<Record<EmailState, string>> = {
  q2: '@espoch.edu.ec',
  q3: 'spoch.edu.ec',
  q4: 'poch.edu.ec',
  q5: 'och.edu.ec',
  q6: 'ch.edu.ec',
  q7: 'h.edu.ec',
  q8: '.edu.ec',
  q9: 'edu.ec',
  q10: 'du.ec',
  q11: 'u.ec',
  q12: '.ec',
  q13: 'ec',
  q14: 'c',
};

export const emailAutomaton: DfaDefinition<EmailState, EmailSymbolClass> = {
  id: 'M3',
  name: 'M3: Validador de Correo Institucional',
  shortTitle: 'Correo (@espoch.edu.ec)',
  description:
    'Reconoce usuario que inicia con letra seguido de letras, dígitos, puntos o guiones bajos, una única arroba y el dominio exacto @espoch.edu.ec.',
  formalLanguage:
    'L(M3) = { u@espoch.edu.ec | u ∈ L · (L ∪ D ∪ {., _})* }',
  academicNote:
    'Gramática simplificada diseñada con fines académicos para validar el formato institucional @espoch.edu.ec; no constituye un validador universal RFC 5322.',
  states: EMAIL_STATES,
  stateMeta: buildEmailStateMeta(),
  alphabet: EMAIL_ALPHABET,
  classifyChar: classifyEmailChar,
  transitions: buildEmailTransitions(),
  initialState: 'q0',
  acceptingStates: ['q15'],
  sinkState: 'qe',
  describeNonAcceptingEnd: (finalState) => {
    if (finalState === 'q0') {
      return {
        type: 'ENTRADA_INCOMPLETA',
        state: finalState,
        message: 'Entrada incompleta: el usuario debe iniciar con una letra ASCII.',
      };
    }
    if (finalState === 'q1') {
      return {
        type: 'ENTRADA_INCOMPLETA',
        state: finalState,
        message: "Entrada incompleta: falta '@' y el dominio institucional @espoch.edu.ec.",
      };
    }
    const missing = EXPECTED_BY_DOMAIN_STATE[finalState];
    return {
      type: 'ENTRADA_INCOMPLETA',
      state: finalState,
      message: `Entrada incompleta: falta completar '${missing ?? '@espoch.edu.ec'}' para el dominio institucional.`,
    };
  },
};

validateDfaDefinition(emailAutomaton);
