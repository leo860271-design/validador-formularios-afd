// Responsable: Anthony Vinueza
// Tabla de transición δ_C: Q × C → Q, leída directamente del objeto AFD (no se recalcula nada).
// → marca q₀, * marca F; se resaltan la fila del estado actual y la celda recién usada.
import type { AFD, Recorrido } from '../../core/types';

type Props = { automata: AFD; recorrido?: Recorrido; paso: number };

export default function TransitionTable({ automata: m, recorrido, paso }: Props) {
  const actual = recorrido?.estados[paso];
  const usado = recorrido && paso > 0 ? recorrido.pasos[paso - 1] : undefined;
  const F = new Set(m.aceptacion);
  return (
    <div className="tabla-scroll">
      <table className="delta">
        <caption>
          δ de {m.nombre}. → estado inicial, * estado de aceptación.
        </caption>
        <thead>
          <tr>
            <th scope="col">Estado</th>
            {m.clases.map((c) => (
              <th scope="col" key={c} title={m.descripcionClases?.[c]}>
                {c}
                {m.descripcionClases?.[c] && <span className="clase-desc">{m.descripcionClases[c]}</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {m.estados.map((q) => (
            <tr key={q} className={q === actual ? 'fila--actual' : undefined}>
              <th scope="row" title={m.descripcion?.[q]}>
                {q === m.inicial ? '→ ' : ''}
                {F.has(q) ? '*' : ''}
                {q}
                {q === m.error ? ' (error)' : ''}
              </th>
              {m.clases.map((c) => {
                const destino = m.delta[q]?.[c];
                const esUsada = usado && usado.desde === q && usado.clase === c;
                return (
                  <td key={c} className={esUsada ? 'celda--usada' : destino === undefined ? 'celda--indefinida' : undefined}>
                    {destino ?? '¿?'}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
