import React from 'react';

export const AiNoticeFooter: React.FC = () => {
  return (
    <footer className="app-footer">
      <div className="footer-grid">
        <div>
          <strong>Escuela Superior Politécnica de Chimborazo (ESPOCH)</strong>
          <p>
            Facultad de Informática y Electrónica · Carrera de Ingeniería de Software ·
            Matemática Discreta I (PAO 3) · Grupo 10 · Docente: Miriam Ávila
          </p>
          <p className="footer-members">
            Integrantes: Leo Jahir Concha Vásquez (líder), Giordan Snaider Macas Poma, Matthew
            Eloy De la Cruz Trigero, Anthony Israel Vinueza Alcivar, Cristian Geremy Cruz
            Aguilar, Diego Andres Shagnay Sepa.
          </p>
        </div>
        <div>
        <small>
          Versión de referencia asistida por IA.
          <a href="https://github.com/leo860271-design/validador-formularios-afd/tree/main/referencia-antigravity">
            {" "}Documentación del proyecto
          </a>
        </small>
      </div>
      </div>
    </footer>
  );
};
