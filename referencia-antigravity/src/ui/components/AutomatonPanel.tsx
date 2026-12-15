import React from 'react';
import type { FormFieldId } from '../../automata';
import type { DecodedPasswordProductState } from '../../automata/password';
import type { PasswordSymbolClass } from '../../core/alphabet';
import type { DfaDefinition, DfaEvaluationResult } from '../../core/types';
import { FieldStatusBadge } from './FieldStatusBadge';
import { PasswordSummaryView } from './PasswordSummaryView';
import { QuintupleCard } from './QuintupleCard';
import { StateDiagram } from './StateDiagram';
import { TraceTable } from './TraceTable';
import { TransitionTable } from './TransitionTable';

interface AutomatonPanelProps {
  selectedField: FormFieldId;
  onSelectField: (field: FormFieldId) => void;
  activeAutomaton: DfaDefinition;
  activeEvaluation: DfaEvaluationResult;
  passwordComponents: {
    a1: DfaEvaluationResult;
    a2: DfaEvaluationResult;
    a3: DfaEvaluationResult;
    decoded: DecodedPasswordProductState;
  };
}

const TABS: readonly { id: FormFieldId; label: string }[] = [
  { id: 'numeric', label: 'M1: Número' },
  { id: 'cedula', label: 'M2: Cédula' },
  { id: 'email', label: 'M3: Correo ESPOCH' },
  { id: 'password', label: 'M4: Contraseña' },
];

export const AutomatonPanel: React.FC<AutomatonPanelProps> = ({
  selectedField,
  onSelectField,
  activeAutomaton,
  activeEvaluation,
  passwordComponents,
}) => {
  return (
    <section className="panel visual-panel" aria-label="Visualización del autómata seleccionado">
      <div className="tabs-row" role="tablist" aria-label="Selector de autómata">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={selectedField === tab.id}
            className={`tab-btn ${selectedField === tab.id ? 'active' : ''}`}
            onClick={() => onSelectField(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="result-banner">
        <div>
          <h2>{activeAutomaton.name}</h2>
          <p className="panel-subtitle">{activeAutomaton.description}</p>
        </div>
        <div className="result-banner-right">
          <FieldStatusBadge
            status={activeEvaluation.status}
            label={activeEvaluation.statusLabel}
          />
          <span className="current-state-pill">
            Estado actual: <code>{activeEvaluation.finalState}</code>
          </span>
        </div>
      </div>

      {activeEvaluation.firstError && (
        <div
          className={`diagnostic-alert ${
            activeEvaluation.status === 'incomplete' ? 'alert-warn' : 'alert-error'
          }`}
        >
          <strong>Diagnóstico:</strong> {activeEvaluation.firstError.message}
        </div>
      )}

      {selectedField === 'password' ? (
        <PasswordSummaryView
          productEvaluation={
            activeEvaluation as DfaEvaluationResult<string, PasswordSymbolClass>
          }
          a1Evaluation={passwordComponents.a1}
          a2Evaluation={passwordComponents.a2}
          a3Evaluation={passwordComponents.a3}
          decoded={passwordComponents.decoded}
        />
      ) : (
        <StateDiagram dfa={activeAutomaton} evaluation={activeEvaluation} />
      )}

      <QuintupleCard dfa={activeAutomaton} />
      <TraceTable evaluation={activeEvaluation} />
      <TransitionTable dfa={activeAutomaton} currentState={activeEvaluation.finalState} />
    </section>
  );
};
