// Responsable: Anthony Vinueza — página principal.
// Izquierda: formulario con validación en tiempo real. Derecha: diagrama del campo seleccionado.
// Abajo: recorrido carácter por carácter y tabla de transición.
import { useMemo, useState } from 'react';
import FieldValidator from './ui/components/FieldValidator';
import StateDiagram from './ui/components/StateDiagram';
import TraceTable from './ui/components/TraceTable';
import TransitionTable from './ui/components/TransitionTable';
import StepControls from './ui/components/StepControls';
import Quintuple from './ui/components/Quintuple';
import { CAMPOS, type CampoAFD, type IdCampo } from './ui/campos';
import { validar } from './ui/hooks/useDfaValidation';
import { faltantes, nucleo } from './integracion/nucleo';
import { mensajeFalla, mensajePendiente, type Mensaje } from './ui/mensajes';

const VACIO: Record<IdCampo, string> = { numero: '', cedula: '', correo: '', contrasena: '', confirmacion: '' };

function confirmar(contrasena: string, confirmacion: string): Mensaje | undefined {
  if (confirmacion === '') return undefined;
  if (!nucleo.contrasenasCoinciden) return mensajePendiente('contrasenasCoinciden en src/complementary/passwordMatch.ts');
  try {
    return nucleo.contrasenasCoinciden(contrasena, confirmacion)
      ? { tipo: 'aceptada', titulo: 'Coinciden', detalle: 'La confirmación es igual a la contraseña.' }
      : { tipo: 'rechazada', titulo: 'No coinciden', detalle: 'La confirmación es distinta de la contraseña.' };
  } catch (e) {
    return mensajeFalla(e);
  }
}

function digitoVerificador(cedula: string, formatoAceptado: boolean): Mensaje | undefined {
  if (!formatoAceptado || !nucleo.verificarDigitoCedula) return undefined;
  try {
    const r = nucleo.verificarDigitoCedula(cedula);
    return {
      tipo: r.valido ? 'aceptada' : 'rechazada',
      titulo: `Dígito verificador (U5) ${r.valido ? 'correcto' : 'incorrecto'}`,
      detalle: r.detalle,
    };
  } catch (e) {
    return mensajeFalla(e);
  }
}

export default function App() {
  const [valores, setValores] = useState(VACIO);
  const [seleccion, setSeleccion] = useState<IdCampo>('numero');
  const [pasos, setPasos] = useState<Partial<Record<IdCampo, number>>>({});

  const validaciones = useMemo(() => {
    const r: Partial<Record<IdCampo, ReturnType<typeof validar>>> = {};
    for (const c of CAMPOS) if (c.tipo === 'afd') r[c.id] = validar(c.automata, c.exportacion, valores[c.id]);
    return r;
  }, [valores]);

  const campoAFD = CAMPOS.find((c): c is CampoAFD => c.tipo === 'afd' && c.id === (seleccion === 'confirmacion' ? 'contrasena' : seleccion))!;
  const validacion = validaciones[campoAFD.id];
  const recorrido = validacion?.recorrido;
  const total = recorrido?.pasos.length ?? 0;
  const paso = Math.min(pasos[campoAFD.id] ?? total, total);
  const pendientes = faltantes();

  const cambiar = (id: IdCampo, valor: string) => {
    setValores((v) => ({ ...v, [id]: valor }));
    setPasos((p) => ({ ...p, [id]: undefined })); // al escribir se muestra el recorrido completo
  };
  const irAPaso = (k: number) => setPasos((p) => ({ ...p, [campoAFD.id]: k }));

  return (
    <div className="app">
      <header className="app-header">
        <h1>Validador de Formularios con AFD</h1>
        <p>Matemática Discreta I · Carrera de Software · ESPOCH · Grupo 10</p>
      </header>

      {pendientes.length > 0 && (
        <details className="aviso">
          <summary>Núcleo en desarrollo: {pendientes.length} elemento(s) pendiente(s) de implementación</summary>
          <p>Los campos se activan automáticamente cuando el núcleo exporte:</p>
          <ul>
            {pendientes.map((f) => (
              <li key={f}><code>{f}</code></li>
            ))}
          </ul>
        </details>
      )}

      <main className="app-main">
        <section className="panel" aria-labelledby="titulo-formulario">
          <h2 id="titulo-formulario">Formulario</h2>
          <form onSubmit={(e) => e.preventDefault()} noValidate>
            {CAMPOS.map((c) =>
              c.tipo === 'afd' ? (
                <FieldValidator
                  key={c.id}
                  id={c.id}
                  etiqueta={c.etiqueta}
                  ayuda={c.ayuda}
                  ejemplo={c.ejemplo}
                  inputMode={c.inputMode}
                  valor={valores[c.id]}
                  onCambio={(v) => cambiar(c.id, v)}
                  seleccionado={seleccion === c.id}
                  onSeleccionar={() => setSeleccion(c.id)}
                  mensaje={valores[c.id] === '' && validaciones[c.id]?.mensaje.tipo === 'vacia' ? undefined : validaciones[c.id]?.mensaje}
                  extra={c.id === 'cedula' ? digitoVerificador(valores.cedula, validaciones.cedula?.recorrido?.aceptada === true) : undefined}
                />
              ) : (
                <FieldValidator
                  key={c.id}
                  id={c.id}
                  etiqueta={c.etiqueta}
                  ayuda={c.ayuda}
                  valor={valores.confirmacion}
                  onCambio={(v) => cambiar('confirmacion', v)}
                  seleccionado={seleccion === 'confirmacion'}
                  onSeleccionar={() => setSeleccion('confirmacion')}
                  mensaje={confirmar(valores.contrasena, valores.confirmacion)}
                />
              ),
            )}
          </form>
        </section>

        <section className="panel" aria-labelledby="titulo-diagrama">
          <h2 id="titulo-diagrama">
            Diagrama de estados <span className="subtitulo">{campoAFD.automata?.nombre ?? campoAFD.etiqueta}</span>
          </h2>
          {seleccion === 'confirmacion' && (
            <p className="nota">La confirmación no es un AFD: se muestra el autómata de la contraseña.</p>
          )}
          <StateDiagram
            automata={campoAFD.automata}
            recorrido={recorrido}
            paso={paso}
            vacio={`El AFD de este campo aún no está definido (${campoAFD.exportacion}).`}
          />
          {campoAFD.automata && <Quintuple automata={campoAFD.automata} />}
        </section>
      </main>

      <div className="app-inferior">
        <section className="panel" aria-labelledby="titulo-recorrido">
          <h2 id="titulo-recorrido">Recorrido carácter por carácter</h2>
          {recorrido && <StepControls paso={paso} total={total} onPaso={irAPaso} />}
          <TraceTable automata={campoAFD.automata} recorrido={recorrido} paso={paso} onPaso={irAPaso} />
        </section>

        <section className="panel" aria-labelledby="titulo-tabla">
          <h2 id="titulo-tabla">Tabla de transiciones</h2>
          {campoAFD.automata ? (
            <TransitionTable automata={campoAFD.automata} recorrido={recorrido} paso={paso} />
          ) : (
            <p className="trace-empty">Pendiente: {campoAFD.exportacion}.</p>
          )}
        </section>
      </div>

      <footer className="app-footer">
        La decisión de aceptar o rechazar la toma el núcleo propio del proyecto (<code>src/core</code>);
        Cytoscape.js solo dibuja el diagrama.
      </footer>
    </div>
  );
}
