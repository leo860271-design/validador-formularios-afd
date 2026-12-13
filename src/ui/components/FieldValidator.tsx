// Responsable: Anthony Vinueza
// Un campo del formulario: input controlado + mensaje. Al enfocarlo se selecciona para el diagrama.
import type { Mensaje } from '../mensajes';
import ResultMessage from './ResultMessage';

type Props = {
  id: string;
  etiqueta: string;
  ayuda: string;
  valor: string;
  onCambio: (valor: string) => void;
  seleccionado: boolean;
  onSeleccionar: () => void;
  mensaje?: Mensaje;
  extra?: Mensaje;
  inputMode?: 'numeric' | 'email' | 'text';
  ejemplo?: string;
};

export default function FieldValidator(p: Props) {
  const idInput = `campo-${p.id}`;
  const idAyuda = `${idInput}-ayuda`;
  const idMensaje = `${idInput}-mensaje`;
  return (
    <div className={`field${p.seleccionado ? ' field--seleccionado' : ''}`} onClick={p.onSeleccionar}>
      <label htmlFor={idInput}>{p.etiqueta}</label>
      <input
        id={idInput}
        type="text"
        value={p.valor}
        inputMode={p.inputMode}
        placeholder={p.ejemplo ? `Ej.: ${p.ejemplo}` : undefined}
        autoComplete="off"
        spellCheck={false}
        aria-describedby={`${idAyuda} ${idMensaje}`}
        aria-invalid={p.mensaje?.tipo === 'rechazada' || undefined}
        className={p.mensaje ? `input--${p.mensaje.tipo}` : undefined}
        onFocus={p.onSeleccionar}
        onChange={(e) => p.onCambio(e.target.value)}
      />
      <small id={idAyuda} className="field-ayuda">{p.ayuda}</small>
      <ResultMessage mensaje={p.mensaje} id={idMensaje} />
      {p.extra && <ResultMessage mensaje={p.extra} />}
    </div>
  );
}
