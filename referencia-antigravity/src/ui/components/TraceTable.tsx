import type { DfaEvaluationResult } from '../../core/types';

interface TraceTableProps<S extends string, C extends string> {
  evaluation: DfaEvaluationResult<S, C>;
}

export const TraceTable = <S extends string, C extends string>({
  evaluation,
}: TraceTableProps<S, C>) => {
  return (
    <div className="table-section">
      <h3>Recorrido Carácter por Carácter (δ*)</h3>

      <div className="trace-summary-bar">
        <span>
          <strong>Estado inicial:</strong> <code>{evaluation.initialState}</code>
        </span>
        <span>
          <strong>Estado final alcanzado:</strong> <code>{evaluation.finalState}</code>
        </span>
        <span>
          <strong>Secuencia de estados:</strong>{' '}
          <code>{evaluation.visitedStates.join(' → ')}</code>
        </span>
      </div>

      {evaluation.trace.length === 0 ? (
        <p className="empty-trace">
          Cadena vacía (ε): aún no se han procesado caracteres; el autómata permanece en{' '}
          <code>{evaluation.initialState}</code>.
        </p>
      ) : (
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>Paso</th>
                <th>Pos.</th>
                <th>Carácter</th>
                <th>Clase en Σ</th>
                <th>Origen</th>
                <th>Destino</th>
                <th>Detalle</th>
              </tr>
            </thead>
            <tbody>
              {evaluation.trace.map((step) => (
                <tr
                  key={step.stepIndex}
                  className={step.enteredSink ? 'row-error' : ''}
                >
                  <td>{step.stepIndex}</td>
                  <td>{step.charIndex + 1}</td>
                  <td>
                    <code>{step.char === ' ' ? '␣ (espacio)' : step.char}</code>
                  </td>
                  <td>
                    <code>{step.symbolLabel}</code>
                  </td>
                  <td>
                    <code>{step.fromState}</code>
                  </td>
                  <td>
                    <code>{step.toState}</code>
                  </td>
                  <td>
                    {step.enteredSink
                      ? 'Primer error: ingresa al estado sumidero'
                      : 'Transición válida'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
