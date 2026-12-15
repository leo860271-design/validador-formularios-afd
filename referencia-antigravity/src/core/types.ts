/**
 * Tipos matemáticos y estructurales del motor general de Autómatas Finitos Deterministas (AFD).
 *
 * Procedencia: Implementación de referencia generada con asistencia de IA para fines
 * demostrativos y de estudio (ESPOCH — Matemática Discreta I, PAO 3, Grupo 10).
 * No reemplaza la autoría académica ni las demostraciones formales requeridas.
 */

export interface SymbolDescriptor<C extends string = string> {
  readonly id: C;
  readonly label: string;
  readonly description: string;
}

export interface StateMetadata {
  readonly label: string;
  readonly description: string;
}

export interface NonAcceptingReason<S extends string = string> {
  readonly type: 'ENTRADA_INCOMPLETA' | 'CONDICION_INCUMPLIDA';
  readonly message: string;
  readonly state: S;
}

/**
 * Definición formal de un Autómata Finito Determinista:
 * M = (Q, Σ, δ, q₀, F)
 */
export interface DfaDefinition<S extends string = string, C extends string = string> {
  readonly id: string;
  readonly name: string;
  readonly shortTitle: string;
  readonly description: string;
  readonly formalLanguage: string;
  readonly academicNote?: string;
  readonly states: readonly S[];
  readonly stateMeta: Readonly<Record<S, StateMetadata>>;
  readonly alphabet: readonly SymbolDescriptor<C>[];
  readonly classifyChar: (char: string) => C;
  readonly transitions: Readonly<Record<S, Readonly<Record<C, S>>>>;
  readonly initialState: S;
  readonly acceptingStates: readonly S[];
  readonly sinkState?: S;
  describeNonAcceptingEnd?(finalState: S, input: string): NonAcceptingReason<S>;
}

export interface TransitionStep<S extends string = string, C extends string = string> {
  readonly stepIndex: number;
  readonly charIndex: number;
  readonly char: string;
  readonly symbolClass: C;
  readonly symbolLabel: string;
  readonly fromState: S;
  readonly toState: S;
  readonly enteredSink: boolean;
}

export interface FirstErrorInfo<S extends string = string, C extends string = string> {
  readonly type: 'TRANSICION_SUMIDERO' | 'ENTRADA_INCOMPLETA' | 'CONDICION_INCUMPLIDA';
  readonly charIndex: number | null;
  readonly position: number | null;
  readonly char: string | null;
  readonly symbolClass: C | null;
  readonly fromState: S | null;
  readonly message: string;
}

export type ValidationStatus = 'accepted' | 'incomplete' | 'rejected';

export interface DfaEvaluationResult<S extends string = string, C extends string = string> {
  readonly automatonId: string;
  readonly input: string;
  readonly symbolsCount: number;
  readonly accepted: boolean;
  readonly status: ValidationStatus;
  readonly statusLabel: string;
  readonly initialState: S;
  readonly finalState: S;
  readonly visitedStates: readonly S[];
  readonly trace: readonly TransitionStep<S, C>[];
  readonly firstError: FirstErrorInfo<S, C> | null;
  readonly reachedSink: boolean;
}

export interface QuintupleSummary<S extends string = string, C extends string = string> {
  readonly states: readonly S[];
  readonly alphabet: readonly SymbolDescriptor<C>[];
  readonly initialState: S;
  readonly acceptingStates: readonly S[];
  readonly sinkState: S | null;
  readonly transitionsCount: number;
  readonly formalNotation: string;
}
