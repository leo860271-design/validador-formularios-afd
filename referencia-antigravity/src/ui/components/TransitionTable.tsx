import { useState } from 'react';
import type { DfaDefinition } from '../../core/types';

interface TransitionTableProps<S extends string, C extends string> {
  dfa: DfaDefinition<S, C>;
  currentState: S;
}

export const TransitionTable = <S extends string, C extends string>({
  dfa,
  currentState,
}: TransitionTableProps<S, C>) => {
  const [onlyActiveRow, setOnlyActiveRow] = useState(false);
  const acceptingSet = new Set<S>(dfa.acceptingStates);
  const rows = onlyActiveRow
    ? dfa.states.filter((s) => s === currentState)
    : dfa.states;

  return (
    <div className="table-section">
      <div className="section-header-row">
        <h3>Tabla de Transiciones δ(q, σ)</h3>
        {dfa.states.length > 12 && (
          <button
            type="button"
            className="btn-link"
            onClick={() => setOnlyActiveRow((prev) => !prev)}
          >
            {onlyActiveRow
              ? `Ver todos los ${dfa.states.length} estados`
              : `Mostrar solo estado actual (${currentState})`}
          </button>
        )}
      </div>

      <div className="table-scroll">
        <table className="data-table">
          <thead>
            <tr>
              <th>Estado</th>
              {dfa.alphabet.map((sym) => (
                <th key={sym.id} title={sym.description}>
                  {sym.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((state) => {
              const isCurrent = state === currentState;
              const isInitial = state === dfa.initialState;
              const isAccepting = acceptingSet.has(state);
              const isSink = state === dfa.sinkState;

              const markers = [
                isInitial ? '→' : '',
                isAccepting ? '*' : '',
                isSink ? '⊥' : '',
              ]
                .filter(Boolean)
                .join('');

              return (
                <tr key={state} className={isCurrent ? 'row-active' : ''}>
                  <td className="state-cell">
                    <code>
                      {markers ? `${markers} ` : ''}
                      {state}
                    </code>
                  </td>
                  {dfa.alphabet.map((sym) => {
                    const target = dfa.transitions[state][sym.id];
                    return (
                      <td key={sym.id}>
                        <code>{target}</code>
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="table-footnote">
        Convención: <code>→</code> estado inicial, <code>*</code> estado de aceptación,{' '}
        <code>⊥</code> estado sumidero. La fila resaltada corresponde al estado actual.
      </p>
    </div>
  );
};
