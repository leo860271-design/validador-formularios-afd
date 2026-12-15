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
        <div className="footer-provenance">
          <strong>Procedencia de IA y alcance académico</strong>
          <p>
            Esta aplicación es una implementación de referencia generada con asistencia de IA.
            Las demostraciones formales, la autoría final del núcleo y la aprobación docente de
            la extensión experimental de la Unidad 5 deben validarse por el equipo.
          </p>
        </div>
      </div>
    </footer>
  );
};
