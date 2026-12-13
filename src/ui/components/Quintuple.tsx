// Responsable: Anthony Vinueza
// Resumen de la quíntupla M = (Q, Σ, δ, q₀, F) del autómata seleccionado.
import type { AFD } from '../../core/types';

export default function Quintuple({ automata: m }: { automata: AFD }) {
  const conjunto = (xs: readonly string[]) => `{ ${xs.join(', ')} }`;
  return (
    <dl className="quintupla">
      <dt>Q</dt>
      <dd>{conjunto(m.estados)}</dd>
      <dt>Σ (clases)</dt>
      <dd>{conjunto(m.clases)}</dd>
      <dt>q₀</dt>
      <dd>{m.inicial}</dd>
      <dt>F</dt>
      <dd>{conjunto(m.aceptacion)}</dd>
      {m.error && (
        <>
          <dt>Error</dt>
          <dd>{m.error}</dd>
        </>
      )}
    </dl>
  );
}
