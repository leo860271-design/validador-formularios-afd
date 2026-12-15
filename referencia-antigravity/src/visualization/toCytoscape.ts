/**
 * Transformación automática de una definición matemática DfaDefinition M = (Q, Σ, δ, q₀, F)
 * a elementos y estilos de Cytoscape.js.
 *
 * Garantiza correspondencia exacta entre el motor matemático y el diagrama visual:
 * ningún nodo o transición se define manualmente fuera de M.
 */

import type { ElementDefinition } from 'cytoscape';
import { EMAIL_LETTER_CLASSES } from '../core/alphabet';
import type { DfaDefinition, DfaEvaluationResult } from '../core/types';

export interface CytoscapeGraphOptions {
  readonly activeTraceOnly?: boolean;
}

interface AggregatedEdge {
  readonly source: string;
  readonly target: string;
  readonly symbolIds: string[];
  readonly symbolLabels: string[];
}

function formatEdgeLabel<S extends string, C extends string>(
  dfa: DfaDefinition<S, C>,
  symbolIds: readonly string[],
  symbolLabels: readonly string[],
): string {
  const total = dfa.alphabet.length;
  if (symbolIds.length === total) {
    return 'Σ';
  }

  // Compresión legible para el conjunto completo de letras ASCII en M3
  if (dfa.id === 'M3') {
    const idSet = new Set(symbolIds);
    const hasAllLetters = EMAIL_LETTER_CLASSES.every((lc) => idSet.has(lc));
    if (hasAllLetters && symbolIds.length < total) {
      const remaining = dfa.alphabet
        .filter((s) => idSet.has(s.id) && !EMAIL_LETTER_CLASSES.includes(s.id as typeof EMAIL_LETTER_CLASSES[number]))
        .map((s) => s.label);
      if (remaining.length === 0) {
        return 'A-Z, a-z';
      }
      if (remaining.length <= 4) {
        return `A-Z, a-z, ${remaining.join(', ')}`;
      }
    }
  }

  if (total >= 5 && symbolIds.length > Math.ceil(total / 2)) {
    const idSet = new Set(symbolIds);
    const excluded = dfa.alphabet
      .filter((sym) => !idSet.has(sym.id))
      .map((sym) => sym.label);
    if (excluded.length <= 3) {
      return `Σ \\ {${excluded.join(', ')}}`;
    }
  }

  return symbolLabels.join(', ');
}

/**
 * Calcula posiciones deterministas mediante BFS desde q₀ para evitar superposición
 * y situar el estado sumidero debajo de la cadena principal.
 */
function computeLayeredPositions<S extends string, C extends string>(
  dfa: DfaDefinition<S, C>,
  statesSubset: readonly S[],
): Record<string, { x: number; y: number }> {
  const subsetSet = new Set<S>(statesSubset);
  const depth = new Map<S, number>();
  const queue: S[] = [dfa.initialState];
  depth.set(dfa.initialState, 0);

  let head = 0;
  while (head < queue.length) {
    const current = queue[head++]!;
    const currentDepth = depth.get(current)!;
    for (const sym of dfa.alphabet) {
      const next = dfa.transitions[current][sym.id];
      if (!subsetSet.has(next)) continue;
      if (next === dfa.sinkState) continue;
      if (!depth.has(next)) {
        depth.set(next, currentDepth + 1);
        queue.push(next);
      }
    }
  }

  // Estados no alcanzados o sumidero
  let maxDepth = 0;
  for (const d of depth.values()) {
    if (d > maxDepth) maxDepth = d;
  }

  const layers = new Map<number, S[]>();
  for (const state of statesSubset) {
    if (state === dfa.sinkState) continue;
    const d = depth.get(state) ?? maxDepth + 1;
    const list = layers.get(d) ?? [];
    list.push(state);
    layers.set(d, list);
  }

  const positions: Record<string, { x: number; y: number }> = {};

  // Disposición especial en rejilla 9x4 si es el producto completo M4 de 36 estados
  if (dfa.id === 'M4' && statesSubset.length === 36) {
    const colSpacing = 135;
    const rowSpacing = 115;
    statesSubset.forEach((state, index) => {
      const col = Math.floor(index / 4);
      const row = index % 4;
      positions[state] = {
        x: col * colSpacing,
        y: row * rowSpacing,
      };
    });
    return positions;
  }

  const horizontalGap = statesSubset.length > 10 ? 120 : 165;
  const verticalGap = 115;

  for (const [layerIdx, layerStates] of layers.entries()) {
    const totalHeight = (layerStates.length - 1) * verticalGap;
    layerStates.forEach((state, idx) => {
      positions[state] = {
        x: layerIdx * horizontalGap,
        y: idx * verticalGap - totalHeight / 2,
      };
    });
  }

  if (dfa.sinkState && subsetSet.has(dfa.sinkState)) {
    positions[dfa.sinkState] = {
      x: (maxDepth * horizontalGap) / 2,
      y: 175,
    };
  }

  return positions;
}

/**
 * Genera el grafo Cytoscape.js (nodos + aristas + clases de estado activo/recorrido)
 * directamente desde DfaDefinition y DfaEvaluationResult.
 */
export function buildCytoscapeElements<S extends string, C extends string>(
  dfa: DfaDefinition<S, C>,
  evaluation?: DfaEvaluationResult<S, C> | null,
  options: CytoscapeGraphOptions = {},
): ElementDefinition[] {
  const acceptingSet = new Set<S>(dfa.acceptingStates);
  const visitedSet = new Set<S>(evaluation?.visitedStates ?? []);
  const currentState = evaluation?.finalState ?? dfa.initialState;

  let visibleStates: readonly S[] = dfa.states;
  if (options.activeTraceOnly && evaluation) {
    const activeOrder: S[] = [];
    const seen = new Set<S>();
    for (const s of evaluation.visitedStates) {
      if (!seen.has(s)) {
        seen.add(s);
        activeOrder.push(s);
      }
    }
    for (const acc of dfa.acceptingStates) {
      if (!seen.has(acc)) {
        seen.add(acc);
        activeOrder.push(acc);
      }
    }
    visibleStates = activeOrder;
  }

  const visibleSet = new Set<S>(visibleStates);
  const positions = computeLayeredPositions(dfa, visibleStates);

  const elements: ElementDefinition[] = [];

  // Nodo fantasma para la flecha del estado inicial → q₀
  const initialPos = positions[dfa.initialState] ?? { x: 0, y: 0 };
  elements.push({
    data: { id: '__start__', label: '' },
    position: { x: initialPos.x - 75, y: initialPos.y },
    classes: 'start-anchor',
    selectable: false,
    grabbable: false,
  });

  elements.push({
    data: {
      id: '__start_edge__',
      source: '__start__',
      target: dfa.initialState,
      label: 'inicio',
    },
    classes: 'start-edge',
    selectable: false,
  });

  // Nodos de estados Q
  for (const state of visibleStates) {
    const meta = dfa.stateMeta[state];
    const isInitial = state === dfa.initialState;
    const isAccepting = acceptingSet.has(state);
    const isSink = dfa.sinkState === state;
    const isVisited = visitedSet.has(state);
    const isCurrent = state === currentState;

    const labelText = meta?.label ?? state;
    const classes: string[] = ['dfa-state'];
    if (labelText.length > 5) classes.push('tuple-node');
    if (isInitial) classes.push('initial');
    if (isAccepting) classes.push('accepting');
    if (isSink) classes.push('sink');
    if (isVisited) classes.push('visited');
    if (isCurrent) {
      classes.push('current');
      if (evaluation) {
        classes.push(evaluation.accepted ? 'current-accepted' : isSink ? 'current-rejected' : 'current-pending');
      }
    }

    elements.push({
      data: {
        id: state,
        label: meta?.label ?? state,
        description: meta?.description ?? state,
        isAccepting,
        isSink,
        isInitial,
      },
      position: positions[state] ?? { x: 0, y: 0 },
      classes: classes.join(' '),
    });
  }

  // Agregación de transiciones δ(q, σ) por par (origen, destino)
  const edgeMap = new Map<string, AggregatedEdge>();
  const symbolLabelById = new Map<string, string>();
  for (const sym of dfa.alphabet) {
    symbolLabelById.set(sym.id, sym.label);
  }

  for (const source of visibleStates) {
    const row = dfa.transitions[source];
    for (const sym of dfa.alphabet) {
      const target = row[sym.id];
      if (!visibleSet.has(target)) continue;
      // En vista de traza activa solo mostramos transiciones no sumidero o las realmente usadas
      const key = `${source}__${target}`;
      const existing = edgeMap.get(key);
      if (existing) {
        existing.symbolIds.push(sym.id);
        existing.symbolLabels.push(sym.label);
      } else {
        edgeMap.set(key, {
          source,
          target,
          symbolIds: [sym.id],
          symbolLabels: [sym.label],
        });
      }
    }
  }

  // Identificar aristas recorridas en la evaluación actual
  const traversedKeys = new Map<string, number[]>();
  const errorEdgeKeys = new Set<string>();
  if (evaluation) {
    for (const step of evaluation.trace) {
      const key = `${step.fromState}__${step.toState}`;
      const steps = traversedKeys.get(key) ?? [];
      steps.push(step.stepIndex);
      traversedKeys.set(key, steps);
      if (step.enteredSink) {
        errorEdgeKeys.add(key);
      }
    }
  }

  for (const [key, edge] of edgeMap.entries()) {
    const steps = traversedKeys.get(key);
    const isTraversed = steps !== undefined && steps.length > 0;
    const isErrorEdge = errorEdgeKeys.has(key);
    const isSelfLoop = edge.source === edge.target;
    const isToSink = dfa.sinkState === edge.target && edge.source !== dfa.sinkState;

    // En la vista activa solo mostramos aristas recorridas (o salientes a aceptación) para evitar ruido
    if (options.activeTraceOnly && !isTraversed && edge.target === dfa.sinkState) {
      continue;
    }

    const baseLabel = formatEdgeLabel(dfa, edge.symbolIds, edge.symbolLabels);
    const label =
      isTraversed && steps.length <= 4
        ? `${baseLabel} [${steps.join(',')}]`
        : baseLabel;

    const classes: string[] = ['dfa-edge'];
    if (isSelfLoop) classes.push('self-loop');
    if (isToSink) classes.push('to-sink');
    if (isTraversed) classes.push('traversed');
    if (isErrorEdge) classes.push('traversed-error');

    elements.push({
      data: {
        id: `edge_${key}`,
        source: edge.source,
        target: edge.target,
        label,
        symbolIds: edge.symbolIds,
        traversedSteps: steps ?? [],
      },
      classes: classes.join(' '),
    });
  }

  return elements;
}
