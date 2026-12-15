/**
 * Construcción del producto cartesiano de dos AFD sobre el mismo alfabeto Σ:
 * M₁ × M₂ = (Q₁ × Q₂, Σ, δ₁×₂, (q₀₁, q₀₂), F₁ × F₂)
 *
 * Propiedad matemática fundamental: L(M₁ × M₂) = L(M₁) ∩ L(M₂).
 */

import { validateDfaDefinition } from './dfa';
import type { DfaDefinition, NonAcceptingReason, StateMetadata } from './types';

export interface ProductDfaOptions<SA extends string, SB extends string> {
  readonly id: string;
  readonly name: string;
  readonly shortTitle: string;
  readonly description: string;
  readonly formalLanguage: string;
  readonly academicNote?: string;
  readonly formatStateId?: (stateA: SA, stateB: SB) => string;
  readonly describeNonAcceptingEnd?: (
    stateA: SA,
    stateB: SB,
    input: string,
  ) => NonAcceptingReason<string>;
}

export interface ProductDfaResult<
  SA extends string,
  SB extends string,
  C extends string,
> {
  readonly dfa: DfaDefinition<string, C>;
  readonly componentsByState: Readonly<Record<string, readonly [SA, SB]>>;
}

function assertCompatibleAlphabets<SA extends string, SB extends string, C extends string>(
  dfaA: DfaDefinition<SA, C>,
  dfaB: DfaDefinition<SB, C>,
): void {
  if (dfaA.alphabet.length !== dfaB.alphabet.length) {
    throw new Error(
      `Los autómatas "${dfaA.id}" y "${dfaB.id}" tienen alfabetos de distinto tamaño.`,
    );
  }
  const idsB = new Set(dfaB.alphabet.map((s) => s.id));
  for (const sym of dfaA.alphabet) {
    if (!idsB.has(sym.id)) {
      throw new Error(
        `El símbolo "${sym.id}" de "${dfaA.id}" no existe en el alfabeto de "${dfaB.id}".`,
      );
    }
  }
}

/**
 * Construye el autómata producto M = A × B cuya aceptación corresponde a L(A) ∩ L(B).
 */
export function buildProductDfa<
  SA extends string,
  SB extends string,
  C extends string,
>(
  dfaA: DfaDefinition<SA, C>,
  dfaB: DfaDefinition<SB, C>,
  options: ProductDfaOptions<SA, SB>,
): ProductDfaResult<SA, SB, C> {
  validateDfaDefinition(dfaA);
  validateDfaDefinition(dfaB);
  assertCompatibleAlphabets(dfaA, dfaB);

  const formatId = options.formatStateId ?? ((a: SA, b: SB) => `(${a},${b})`);

  const states: string[] = [];
  const stateMeta: Record<string, StateMetadata> = {};
  const acceptingStates: string[] = [];
  const transitions: Record<string, Record<C, string>> = {};
  const componentsByState: Record<string, readonly [SA, SB]> = {};

  const acceptingSetA = new Set<SA>(dfaA.acceptingStates);
  const acceptingSetB = new Set<SB>(dfaB.acceptingStates);

  for (const stateA of dfaA.states) {
    for (const stateB of dfaB.states) {
      const pairId = formatId(stateA, stateB);
      states.push(pairId);
      componentsByState[pairId] = [stateA, stateB];

      const metaA = dfaA.stateMeta[stateA];
      const metaB = dfaB.stateMeta[stateB];
      stateMeta[pairId] = {
        label: pairId,
        description: `${metaA.description} ∧ ${metaB.description}`,
      };

      if (acceptingSetA.has(stateA) && acceptingSetB.has(stateB)) {
        acceptingStates.push(pairId);
      }

      const row = {} as Record<C, string>;
      for (const sym of dfaA.alphabet) {
        const nextA = dfaA.transitions[stateA][sym.id];
        const nextB = dfaB.transitions[stateB][sym.id];
        row[sym.id] = formatId(nextA, nextB);
      }
      transitions[pairId] = row;
    }
  }

  const initialState = formatId(dfaA.initialState, dfaB.initialState);

  const dfa: DfaDefinition<string, C> = {
    id: options.id,
    name: options.name,
    shortTitle: options.shortTitle,
    description: options.description,
    formalLanguage: options.formalLanguage,
    academicNote: options.academicNote,
    states,
    stateMeta,
    alphabet: dfaA.alphabet,
    classifyChar: dfaA.classifyChar,
    transitions,
    initialState,
    acceptingStates,
    describeNonAcceptingEnd: options.describeNonAcceptingEnd
      ? (finalState, input) => {
          const pair = componentsByState[finalState];
          if (!pair) {
            return {
              type: 'CONDICION_INCUMPLIDA',
              message: `Estado final inesperado: ${finalState}`,
              state: finalState,
            };
          }
          return options.describeNonAcceptingEnd!(pair[0], pair[1], input);
        }
      : undefined,
  };

  validateDfaDefinition(dfa);
  return { dfa, componentsByState };
}
