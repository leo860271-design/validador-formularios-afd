import React, { useState } from 'react';
import type { CedulaCheckDigitResult } from '../../complementary/cedulaCheckDigit';

interface CedulaExperimentalCardProps {
  result: CedulaCheckDigitResult;
}

export const CedulaExperimentalCard: React.FC<CedulaExperimentalCardProps> = ({ result }) => {
  const [showBreakdown, setShowBreakdown] = useState(false);

  return (
    <div className="experimental-box" aria-label="Validación complementaria experimental Unidad 5">
      <div className="experimental-header">
        <strong>Módulo complementario experimental (Unidad 5: Aritmética Modular)</strong>
        <span className="experimental-tag">Pendiente de aprobación docente</span>
      </div>

      <p className="experimental-status">
        Estado módulo 10:{' '}
        <span className={result.isValid ? 'text-ok' : result.applicable ? 'text-error' : 'text-muted'}>
          {result.statusLabel}
        </span>
      </p>
      <p className="experimental-reason">{result.reason}</p>
      <p className="experimental-disclaimer">{result.experimentalNotice}</p>

      {result.steps.length > 0 && (
        <div className="experimental-toggle-wrap">
          <button
            type="button"
            className="btn-link"
            onClick={() => setShowBreakdown((prev) => !prev)}
          >
            {showBreakdown ? 'Ocultar cálculo modular' : 'Ver cálculo paso a paso (módulo 10)'}
          </button>

          {showBreakdown && (
            <div className="table-scroll">
              <table className="mini-table">
                <thead>
                  <tr>
                    <th>Pos.</th>
                    <th>Dígito (dᵢ)</th>
                    <th>Coef. (cᵢ)</th>
                    <th>Producto</th>
                    <th>Ajuste (≥10 ⇒ −9)</th>
                  </tr>
                </thead>
                <tbody>
                  {result.steps.map((s) => (
                    <tr key={s.position}>
                      <td>{s.position}</td>
                      <td>{s.digit}</td>
                      <td>{s.coefficient}</td>
                      <td>{s.rawProduct}</td>
                      <td>{s.adjustedValue}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="modular-summary">
                Suma S = {result.sum} | S mod 10 = {result.remainderMod10} | Dígito esperado ={' '}
                {result.expectedCheckDigit} | Décimo dígito = {result.actualCheckDigit}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
