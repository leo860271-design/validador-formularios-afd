import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="app-header">
      <div className="header-content">
        <div>
          <p className="header-kicker">
            Matemática Discreta I | ESPOCH | Grupo 10
          </p>
          <h1>Validador de Formularios con AFD</h1>
          <p className="header-subtitle">
            Motor matemático determinista M = (Q, Σ, δ, q₀, F) con visualización de
            estados en tiempo real
          </p>
        </div>
        <div className="header-meta" aria-label="Información académica y procedencia">
          <span className="meta-pill">PAO 3 · Ingeniería de Software</span>
          <span className="meta-pill meta-pill-muted">
            Implementación de referencia asistida por IA
          </span>
        </div>
      </div>
    </header>
  );
};
