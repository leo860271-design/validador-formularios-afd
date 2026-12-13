// Responsable: Anthony Vinueza
// PENDIENTE: conectar con useDfaValidation y mostrar ResultMessage.
import ResultMessage from './ResultMessage';

type Props = { label: string };

export default function FieldValidator({ label }: Props) {
  return (
    <div className="field">
      <label>
        {label}
        <input type="text" disabled placeholder="Pendiente de conectar al AFD" />
      </label>
      <ResultMessage />
    </div>
  );
}
