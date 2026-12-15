/**
 * Motor matemático general para Autómatas Finitos Deterministas (AFD).
 *
 * Implementa M = (Q, Σ, δ, q₀, F) con funciones de transición totales explícitas,
 * transición individual δ(q, a), transición extendida δ*(q, w), detección del primer
 * error, recorrido completo y validación rápida sin traza en memoria O(1).
 */

import type {
  DfaDefinition,
  DfaEvaluationResult,
  FirstErrorInfo,
  QuintupleSummary,
  TransitionStep,
  ValidationStatus,
} from './types';

/**
 * Verifica que la definición de un AFD sea matemáticamente válida y que
 * su función de transición δ sea total sobre Q × Σ.
 */
export function validateDfaDefinition<S extends string, C extends string>(
  dfa: DfaDefinition<S, C>,
): void {
  if (dfa.states.length === 0) {
    throw new Error(`El autómata "${dfa.id}" debe tener al menos un estado en Q.`);
  }

  const stateSet = new Set<S>(dfa.states);
  if (!stateSet.has(dfa.initialState)) {
    throw new Error(
      `El estado inicial "${dfa.initialState}" del autómata "${dfa.id}" no pertenece a Q.`,
    );
  }

  for (const accepting of dfa.acceptingStates) {
    if (!stateSet.has(accepting)) {
      throw new Error(
        `El estado de aceptación "${accepting}" del autómata "${dfa.id}" no pertenece a Q.`,
      );
    }
  }

  if (dfa.sinkState !== undefined && !stateSet.has(dfa.sinkState)) {
    throw new Error(
      `El estado sumidero "${dfa.sinkState}" del autómata "${dfa.id}" no pertenece a Q.`,
    );
  }

  for (const state of dfa.states) {
    const row = dfa.transitions[state];
    if (!row) {
      throw new Error(
        `Falta la fila de transiciones para el estado "${state}" en "${dfa.id}".`,
      );
    }
    for (const symbol of dfa.alphabet) {
      const target = row[symbol.id];
      if (target === undefined) {
        throw new Error(
          `Transición indefinida δ(${state}, ${symbol.id}) en "${dfa.id}". La función debe ser total.`,
        );
      }
      if (!stateSet.has(target)) {
        throw new Error(
          `La transición δ(${state}, ${symbol.id}) = "${target}" apunta fuera de Q en "${dfa.id}".`,
        );
      }
    }
  }
}

/**
 * Procesa una transición individual: δ(estadoActual, clasificar(carácter)) → siguienteEstado.
 */
export function stepTransition<S extends string, C extends string>(
  dfa: DfaDefinition<S, C>,
  currentState: S,
  char: string,
): { nextState: S; symbolClass: C } {
  const symbolClass = dfa.classifyChar(char);
  const row = dfa.transitions[currentState];
  if (!row) {
    throw new Error(`Estado inválido "${currentState}" en el autómata "${dfa.id}".`);
  }
  const nextState = row[symbolClass];
  if (nextState === undefined) {
    throw new Error(
      `Transición no definida δ(${currentState}, ${symbolClass}) en "${dfa.id}".`,
    );
  }
  return { nextState, symbolClass };
}

/**
 * Función de transición extendida δ*(q, w).
 * Procesa una cadena completa carácter por carácter usando `for...of` (soporte Unicode).
 */
export function extendedTransition<S extends string, C extends string>(
  dfa: DfaDefinition<S, C>,
  startState: S,
  input: string,
): S {
  let current = startState;
  for (const ch of input) {
    const symbolClass = dfa.classifyChar(ch);
    current = dfa.transitions[current][symbolClass];
  }
  return current;
}

/**
 * Determina si la cadena pertenece al lenguaje L(M) sin almacenar traza ni historial.
 * Complejidad temporal: O(n), Complejidad espacial auxiliar: O(1).
 */
export function accepts<S extends string, C extends string>(
  dfa: DfaDefinition<S, C>,
  input: string,
): boolean {
  const finalState = extendedTransition(dfa, dfa.initialState, input);
  return dfa.acceptingStates.includes(finalState);
}

/**
 * Evalúa una cadena completa conservando los estados recorridos, cada transición,
 * el estado final, la detección del primer error y el estado de validación.
 * Complejidad temporal: O(n), Complejidad espacial: O(n).
 */
export function evaluateDfa<S extends string, C extends string>(
  dfa: DfaDefinition<S, C>,
  input: string,
): DfaEvaluationResult<S, C> {
  const symbolLabelMap = new Map<C, string>();
  for (const sym of dfa.alphabet) {
    symbolLabelMap.set(sym.id, sym.label);
  }

  let currentState = dfa.initialState;
  const visitedStates: S[] = [currentState];
  const trace: TransitionStep<S, C>[] = [];

  let firstSinkError: FirstErrorInfo<S, C> | null = null;
  let reachedSink = dfa.sinkState !== undefined && currentState === dfa.sinkState;
  let charIndex = 0;

  for (const ch of input) {
    const { nextState, symbolClass } = stepTransition(dfa, currentState, ch);
    const enteredSink =
      dfa.sinkState !== undefined &&
      currentState !== dfa.sinkState &&
      nextState === dfa.sinkState;

    if (enteredSink) {
      reachedSink = true;
      if (firstSinkError === null) {
        firstSinkError = {
          type: 'TRANSICION_SUMIDERO',
          charIndex,
          position: charIndex + 1,
          char: ch,
          symbolClass,
          fromState: currentState,
          message: `Posición del error: carácter #${charIndex + 1} ('${ch}') desde ${currentState} condujo al estado sumidero ${dfa.sinkState}.`,
        };
      }
    }

    trace.push({
      stepIndex: charIndex + 1,
      charIndex,
      char: ch,
      symbolClass,
      symbolLabel: symbolLabelMap.get(symbolClass) ?? symbolClass,
      fromState: currentState,
      toState: nextState,
      enteredSink,
    });

    currentState = nextState;
    visitedStates.push(currentState);
    charIndex += 1;
  }

  const finalState = currentState;
  const accepted = dfa.acceptingStates.includes(finalState);

  let status: ValidationStatus;
  let statusLabel: string;
  let firstError: FirstErrorInfo<S, C> | null = null;

  if (accepted) {
    status = 'accepted';
    statusLabel = 'Cadena aceptada';
  } else if (reachedSink) {
    status = 'rejected';
    statusLabel = 'Cadena rechazada';
    firstError = firstSinkError;
  } else {
    const reason = dfa.describeNonAcceptingEnd
      ? dfa.describeNonAcceptingEnd(finalState, input)
      : {
          type: charIndex === 0 ? ('ENTRADA_INCOMPLETA' as const) : ('CONDICION_INCUMPLIDA' as const),
          message:
            charIndex === 0
              ? 'Entrada vacía: no alcanza un estado de aceptación.'
              : `Condición incumplida: la cadena terminó en ${finalState}, que no pertenece a F.`,
          state: finalState,
        };

    status = reason.type === 'ENTRADA_INCOMPLETA' ? 'incomplete' : 'rejected';
    statusLabel =
      reason.type === 'ENTRADA_INCOMPLETA' ? 'Entrada incompleta' : 'Cadena rechazada';
    firstError = {
      type: reason.type,
      charIndex: null,
      position: null,
      char: null,
      symbolClass: null,
      fromState: finalState,
      message: reason.message,
    };
  }

  return {
    automatonId: dfa.id,
    input,
    symbolsCount: charIndex,
    accepted,
    status,
    statusLabel,
    initialState: dfa.initialState,
    finalState,
    visitedStates,
    trace,
    firstError,
    reachedSink,
  };
}

/**
 * Construye el resumen formal de la quíntupla M = (Q, Σ, δ, q₀, F).
 */
export function toQuintupleSummary<S extends string, C extends string>(
  dfa: DfaDefinition<S, C>,
): QuintupleSummary<S, C> {
  const qList = `{${dfa.states.join(', ')}}`;
  const sigmaList = `{${dfa.alphabet.map((s) => s.label).join(', ')}}`;
  const fList = `{${dfa.acceptingStates.join(', ')}}`;

  return {
    states: dfa.states,
    alphabet: dfa.alphabet,
    initialState: dfa.initialState,
    acceptingStates: dfa.acceptingStates,
    sinkState: dfa.sinkState ?? null,
    transitionsCount: dfa.states.length * dfa.alphabet.length,
    formalNotation: `M = (${qList}, ${sigmaList}, δ, ${dfa.initialState}, ${fList})`,
  };
}
