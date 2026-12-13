// Responsable: Anthony Vinueza
// Permite recorrer la cadena carácter por carácter (paso k = estado después de leer k símbolos).
type Props = { paso: number; total: number; onPaso: (k: number) => void };

export default function StepControls({ paso, total, onPaso }: Props) {
  const ir = (k: number) => onPaso(Math.max(0, Math.min(total, k)));
  return (
    <div className="pasos" role="group" aria-label="Recorrido paso a paso">
      <button type="button" onClick={() => ir(0)} disabled={paso === 0} aria-label="Ir al inicio">⏮</button>
      <button type="button" onClick={() => ir(paso - 1)} disabled={paso === 0}>Anterior</button>
      <input
        type="range"
        min={0}
        max={total}
        value={paso}
        onChange={(e) => ir(Number(e.target.value))}
        aria-label="Paso del recorrido"
        disabled={total === 0}
      />
      <button type="button" onClick={() => ir(paso + 1)} disabled={paso === total}>Siguiente</button>
      <button type="button" onClick={() => ir(total)} disabled={paso === total} aria-label="Ir al final">⏭</button>
      <span className="pasos-texto">Paso {paso} de {total}</span>
    </div>
  );
}
