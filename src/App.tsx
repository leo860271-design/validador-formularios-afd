// Responsable: Anthony Vinueza — estructura base de la página (dos columnas + tabla de recorrido).
import FieldValidator from './ui/components/FieldValidator';
import StateDiagram from './ui/components/StateDiagram';
import TraceTable from './ui/components/TraceTable';

const CAMPOS = ['Número', 'Cédula', 'Correo institucional', 'Contraseña', 'Confirmar contraseña'];

export default function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Validador de Formularios con AFD</h1>
        <p>Matemática Discreta I · ESPOCH · Grupo 10</p>
      </header>

      <main className="app-main">
        <section className="panel" aria-label="Formulario">
          <h2>Formulario</h2>
          {CAMPOS.map((campo) => (
            <FieldValidator key={campo} label={campo} />
          ))}
        </section>

        <section className="panel" aria-label="Diagrama de estados">
          <h2>Diagrama de estados</h2>
          <StateDiagram />
        </section>
      </main>

      <section className="panel" aria-label="Recorrido">
        <h2>Recorrido carácter por carácter</h2>
        <TraceTable />
      </section>
    </div>
  );
}
