// Responsable: Anthony Vinueza
// Una fila por paso — carácter, clase, estado anterior → estado nuevo. Se resalta el paso actual.
import type { AFD, Recorrido } from '../../core/types';
import { mostrarSimbolo } from '../mensajes';

type Props = { automata?: AFD; recorrido?: Recorrido; paso: number; onPaso: (k: number) => void };

export default function TraceTable({ automata, recorrido, paso, onPaso }: Props) {
  return (
    <div className="tabla-scroll">
      <table className="trace">
        <thead>
          <tr>
            <th scope="col">Paso</th>
            <th scope="col">Carácter</th>
            <th scope="col">Clase</th>
            <th scope="col">Transición</th>
          </tr>
        </thead>
        <tbody>
          {!recorrido || !automata ? (
            <tr>
              <td colSpan={4} className="trace-empty">Aún no hay recorrido.</td>
            </tr>
          ) : (
            <>
              <tr className={paso === 0 ? 'fila--actual' : undefined} onClick={() => onPaso(0)}>
                <td>0</td>
                <td>ε</td>
                <td>—</td>
                <td>inicio en {automata.inicial}</td>
              </tr>
              {recorrido.pasos.map((p) => {
                const k = p.indice + 1;
                const clases = [
                  k === paso ? 'fila--actual' : '',
                  k > paso ? 'fila--futura' : '',
                  p.indice === recorrido.posicionError ? 'fila--error' : '',
                ].join(' ').trim();
                return (
                  <tr key={p.indice} className={clases || undefined} onClick={() => onPaso(k)}>
                    <td>{k}</td>
                    <td><code>{mostrarSimbolo(p.simbolo)}</code></td>
                    <td>{p.clase}</td>
                    <td>δ({p.desde}, {p.clase}) = {p.hacia}</td>
                  </tr>
                );
              })}
            </>
          )}
        </tbody>
      </table>
    </div>
  );
}
