import { toQuintupleSummary } from '../../core/dfa';
import type { DfaDefinition } from '../../core/types';

interface QuintupleCardProps<S extends string, C extends string> {
  dfa: DfaDefinition<S, C>;
}

export const QuintupleCard = <S extends string, C extends string>({
  dfa,
}: QuintupleCardProps<S, C>) => {
  const summary = toQuintupleSummary(dfa);

  return (
    <div className="quintuple-box">
      <h3>Representación Formal: M = (Q, Σ, δ, q₀, F)</h3>
      <p className="formal-language">
        <strong>Lenguaje:</strong> <code>{dfa.formalLanguage}</code>
      </p>
      <dl className="quintuple-grid">
        <div>
          <dt>Conjunto de estados Q ({summary.states.length})</dt>
          <dd>
            <code>{`{${summary.states.join(', ')}}`}</code>
          </dd>
        </div>
        <div>
          <dt>Alfabeto de clases Σ ({summary.alphabet.length})</dt>
          <dd>
            <code>{`{${summary.alphabet.map((s) => s.label).join(', ')}}`}</code>
          </dd>
        </div>
        <div>
          <dt>Estado inicial q₀</dt>
          <dd>
            <code>{summary.initialState}</code>
          </dd>
        </div>
        <div>
          <dt>Estados de aceptación F</dt>
          <dd>
            <code>{`{${summary.acceptingStates.join(', ')}}`}</code>
          </dd>
        </div>
        <div>
          <dt>Estado sumidero</dt>
          <dd>
            <code>{summary.sinkState ?? 'No aplica (total sin sumidero)'}</code>
          </dd>
        </div>
        <div>
          <dt>Transiciones totales |Q × Σ|</dt>
          <dd>
            <code>{summary.transitionsCount}</code>
          </dd>
        </div>
      </dl>
      {dfa.academicNote && <p className="academic-note">{dfa.academicNote}</p>}
    </div>
  );
};
