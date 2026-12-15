import React, { useState } from 'react';
import {
  passwordAutomaton,
  passwordDigitAutomaton,
  passwordLengthAutomaton,
  passwordUpperAutomaton,
  type DecodedPasswordProductState,
} from '../../automata';
import type { PasswordSymbolClass } from '../../core/alphabet';
import type { DfaDefinition, DfaEvaluationResult } from '../../core/types';
import { StateDiagram } from './StateDiagram';

interface PasswordSummaryViewProps {
  productEvaluation: DfaEvaluationResult<string, PasswordSymbolClass>;
  a1Evaluation: DfaEvaluationResult;
  a2Evaluation: DfaEvaluationResult;
  a3Evaluation: DfaEvaluationResult;
  decoded: DecodedPasswordProductState;
}

type ProductViewMode = 'components' | 'active-product' | 'full-product';

export const PasswordSummaryView: React.FC<PasswordSummaryViewProps> = ({
  productEvaluation,
  a1Evaluation,
  a2Evaluation,
  a3Evaluation,
  decoded,
}) => {
  const [viewMode, setViewMode] = useState<ProductViewMode>('components');

  return (
    <div className="password-product-panel">
      <div className="product-banner">
        <div>
          <strong>Estado del autómata producto M₄ = A₁ × A₂ × A₃:</strong>{' '}
          <code className="tuple-code">{decoded.productState}</code>
        </div>
        <div className="product-mode-switch" role="group" aria-label="Modo de visualización M4">
          <button
            type="button"
            className={`btn-tab ${viewMode === 'components' ? 'active' : ''}`}
            onClick={() => setViewMode('components')}
          >
            Componentes A₁, A₂, A₃
          </button>
          <button
            type="button"
            className={`btn-tab ${viewMode === 'active-product' ? 'active' : ''}`}
            onClick={() => setViewMode('active-product')}
          >
            Producto M₄ (traza activa)
          </button>
          <button
            type="button"
            className={`btn-tab ${viewMode === 'full-product' ? 'active' : ''}`}
            onClick={() => setViewMode('full-product')}
          >
            Producto M₄ (36 estados)
          </button>
        </div>
      </div>

      {viewMode === 'components' && (
        <div className="components-grid">
          <div className="component-card">
            <StateDiagram
              dfa={passwordLengthAutomaton as unknown as DfaDefinition}
              evaluation={a1Evaluation}
              height={220}
              compactTitle={`A₁: Longitud ≥ 8 (actual: ${decoded.lengthState})`}
            />
          </div>
          <div className="component-card">
            <StateDiagram
              dfa={passwordDigitAutomaton as unknown as DfaDefinition}
              evaluation={a2Evaluation}
              height={200}
              compactTitle={`A₂: Dígito 0-9 (actual: ${decoded.digitState})`}
            />
          </div>
          <div className="component-card">
            <StateDiagram
              dfa={passwordUpperAutomaton as unknown as DfaDefinition}
              evaluation={a3Evaluation}
              height={200}
              compactTitle={`A₃: Mayúscula A-Z (actual: ${decoded.upperState})`}
            />
          </div>
        </div>
      )}

      {viewMode === 'active-product' && (
        <StateDiagram
          dfa={passwordAutomaton}
          evaluation={productEvaluation}
          activeTraceOnly
          height={340}
          compactTitle="Producto M₄ = A₁ × A₂ × A₃ (subgrafo de recorrido activo + aceptación)"
        />
      )}

      {viewMode === 'full-product' && (
        <StateDiagram
          dfa={passwordAutomaton}
          evaluation={productEvaluation}
          height={430}
          compactTitle="Producto cartesiano completo M₄ = A₁ × A₂ × A₃ (36 estados)"
        />
      )}
    </div>
  );
};
