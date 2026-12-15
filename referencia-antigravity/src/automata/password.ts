/**
 * M4: Validador de contraseña segura construido como producto cartesiano de tres AFD:
 *
 * - A1: Longitud mínima de 8 caracteres (L0..L8, F1 = {L8})
 * - A2: Al menos un dígito ASCII 0-9 (D0, D1, F2 = {D1})
 * - A3: Al menos una letra mayúscula ASCII A-Z (U0, U1, F3 = {U1})
 *
 * M4 = A1 × A2 × A3, donde L(M4) = L(A1) ∩ L(A2) ∩ L(A3).
 */

import {
  classifyPasswordChar,
  PASSWORD_ALPHABET,
  type PasswordSymbolClass,
} from '../core/alphabet';
import { validateDfaDefinition } from '../core/dfa';
import { buildProductDfa } from '../core/product';
import type { DfaDefinition, StateMetadata } from '../core/types';

export type LengthState = 'L0' | 'L1' | 'L2' | 'L3' | 'L4' | 'L5' | 'L6' | 'L7' | 'L8';
export type DigitPresenceState = 'D0' | 'D1';
export type UpperPresenceState = 'U0' | 'U1';

const LENGTH_STATES: readonly LengthState[] = [
  'L0',
  'L1',
  'L2',
  'L3',
  'L4',
  'L5',
  'L6',
  'L7',
  'L8',
];

function buildLengthMeta(): Record<LengthState, StateMetadata> {
  const meta = {} as Record<LengthState, StateMetadata>;
  for (let i = 0; i <= 8; i += 1) {
    const id = `L${i}` as LengthState;
    meta[id] =
      i === 8
        ? { label: 'L₈', description: 'Longitud ≥ 8 caracteres cumplida' }
        : { label: `L${i}`, description: `Longitud actual: ${i} de 8` };
  }
  return meta;
}

function buildLengthTransitions(): Record<LengthState, Record<PasswordSymbolClass, LengthState>> {
  const table = {} as Record<LengthState, Record<PasswordSymbolClass, LengthState>>;
  for (let i = 0; i < 8; i += 1) {
    const cur = `L${i}` as LengthState;
    const nxt = `L${i + 1}` as LengthState;
    table[cur] = { DIGIT: nxt, UPPER: nxt, OTHER: nxt };
  }
  table.L8 = { DIGIT: 'L8', UPPER: 'L8', OTHER: 'L8' };
  return table;
}

export const passwordLengthAutomaton: DfaDefinition<LengthState, PasswordSymbolClass> = {
  id: 'A1',
  name: 'A1: Longitud mínima (≥ 8)',
  shortTitle: 'Longitud ≥ 8',
  description: 'Acepta cadenas de longitud mayor o igual a ocho símbolos.',
  formalLanguage: 'L(A1) = { w ∈ Σ* | |w| ≥ 8 }',
  states: LENGTH_STATES,
  stateMeta: buildLengthMeta(),
  alphabet: PASSWORD_ALPHABET,
  classifyChar: classifyPasswordChar,
  transitions: buildLengthTransitions(),
  initialState: 'L0',
  acceptingStates: ['L8'],
};

export const passwordDigitAutomaton: DfaDefinition<DigitPresenceState, PasswordSymbolClass> = {
  id: 'A2',
  name: 'A2: Al menos un dígito (0-9)',
  shortTitle: 'Al menos 1 dígito',
  description: 'Acepta cadenas que contienen al menos un dígito ASCII del 0 al 9.',
  formalLanguage: 'L(A2) = { w ∈ Σ* | ∃c ∈ w, c ∈ {0..9} }',
  states: ['D0', 'D1'],
  stateMeta: {
    D0: { label: 'D₀', description: 'Sin dígito aún' },
    D1: { label: 'D₁', description: 'Al menos un dígito detectado' },
  },
  alphabet: PASSWORD_ALPHABET,
  classifyChar: classifyPasswordChar,
  transitions: {
    D0: { DIGIT: 'D1', UPPER: 'D0', OTHER: 'D0' },
    D1: { DIGIT: 'D1', UPPER: 'D1', OTHER: 'D1' },
  },
  initialState: 'D0',
  acceptingStates: ['D1'],
};

export const passwordUpperAutomaton: DfaDefinition<UpperPresenceState, PasswordSymbolClass> = {
  id: 'A3',
  name: 'A3: Al menos una mayúscula (A-Z)',
  shortTitle: 'Al menos 1 mayúscula',
  description: 'Acepta cadenas que contienen al menos una letra mayúscula ASCII A-Z.',
  formalLanguage: 'L(A3) = { w ∈ Σ* | ∃c ∈ w, c ∈ {A..Z} }',
  states: ['U0', 'U1'],
  stateMeta: {
    U0: { label: 'U₀', description: 'Sin mayúscula aún' },
    U1: { label: 'U₁', description: 'Al menos una mayúscula detectada' },
  },
  alphabet: PASSWORD_ALPHABET,
  classifyChar: classifyPasswordChar,
  transitions: {
    U0: { DIGIT: 'U0', UPPER: 'U1', OTHER: 'U0' },
    U1: { DIGIT: 'U1', UPPER: 'U1', OTHER: 'U1' },
  },
  initialState: 'U0',
  acceptingStates: ['U1'],
};

validateDfaDefinition(passwordLengthAutomaton);
validateDfaDefinition(passwordDigitAutomaton);
validateDfaDefinition(passwordUpperAutomaton);

const productA1A2 = buildProductDfa(passwordLengthAutomaton, passwordDigitAutomaton, {
  id: 'A1xA2',
  name: 'A1 × A2',
  shortTitle: 'Longitud ≥ 8 ∧ Dígito',
  description: 'Producto intermedio de longitud mínima y presencia de dígito.',
  formalLanguage: 'L(A1) ∩ L(A2)',
  formatStateId: (l, d) => `${l},${d}`,
});

const productM4 = buildProductDfa(productA1A2.dfa, passwordUpperAutomaton, {
  id: 'M4',
  name: 'M4: Validador de Contraseña (A1 × A2 × A3)',
  shortTitle: 'Contraseña (Producto A1 × A2 × A3)',
  description:
    'Autómata producto cartesiano que exige simultáneamente longitud ≥ 8, al menos un dígito ASCII y al menos una mayúscula ASCII.',
  formalLanguage: 'L(M4) = L(A1) ∩ L(A2) ∩ L(A3)',
  academicNote:
    'Construido automáticamente mediante el producto cartesiano de A1, A2 y A3 (36 estados totales; único estado de aceptación (L8, D1, U1)). La confirmación de contraseña se valida por igualdad exacta aparte del AFD.',
  formatStateId: (ld, u) => `(${ld},${u})`,
  describeNonAcceptingEnd: (ld, u, input) => {
    const pair = productA1A2.componentsByState[ld];
    const lengthState = pair?.[0] ?? 'L0';
    const digitState = pair?.[1] ?? 'D0';

    if (input.length === 0) {
      return {
        type: 'ENTRADA_INCOMPLETA',
        state: `(${ld},${u})`,
        message:
          'Entrada incompleta: la contraseña requiere al menos 8 caracteres, un dígito (0-9) y una mayúscula (A-Z).',
      };
    }

    const missing: string[] = [];
    if (lengthState !== 'L8') {
      const len = Number(lengthState.slice(1));
      missing.push(`longitud mínima de 8 caracteres (actual: ${len})`);
    }
    if (digitState !== 'D1') {
      missing.push('al menos un dígito ASCII (0-9)');
    }
    if (u !== 'U1') {
      missing.push('al menos una letra mayúscula ASCII (A-Z)');
    }

    return {
      type: 'CONDICION_INCUMPLIDA',
      state: `(${ld},${u})`,
      message: `Condición incumplida: falta ${missing.join(', ')}.`,
    };
  },
});

export const passwordAutomaton: DfaDefinition<string, PasswordSymbolClass> = productM4.dfa;

export interface DecodedPasswordProductState {
  readonly productState: string;
  readonly lengthState: LengthState;
  readonly digitState: DigitPresenceState;
  readonly upperState: UpperPresenceState;
  readonly lengthCount: number;
  readonly lengthSatisfied: boolean;
  readonly digitSatisfied: boolean;
  readonly upperSatisfied: boolean;
}

/**
 * Descompone un estado producto "(Li,Dj,Uk)" en los estados individuales de A1, A2 y A3.
 */
export function decodePasswordProductState(productState: string): DecodedPasswordProductState {
  const outer = productM4.componentsByState[productState];
  if (!outer) {
    throw new Error(`Estado producto de contraseña inválido: "${productState}".`);
  }
  const [ldState, upperState] = outer;
  const inner = productA1A2.componentsByState[ldState];
  if (!inner) {
    throw new Error(`Subestado producto inválido: "${ldState}".`);
  }
  const [lengthState, digitState] = inner;
  const lengthCount = Number(lengthState.slice(1));

  return {
    productState,
    lengthState,
    digitState,
    upperState,
    lengthCount,
    lengthSatisfied: lengthState === 'L8',
    digitSatisfied: digitState === 'D1',
    upperSatisfied: upperState === 'U1',
  };
}
