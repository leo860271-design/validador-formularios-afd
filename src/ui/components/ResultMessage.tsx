// Responsable: Anthony Vinueza
// Muestra el mensaje de aceptación o rechazo. aria-live para lectores de pantalla.
import type { Mensaje } from '../mensajes';

type Props = { mensaje?: Mensaje; id?: string };

export default function ResultMessage({ mensaje, id }: Props) {
  if (!mensaje) return <p className="result result--vacia" id={id}>Sin validar</p>;
  return (
    <p className={`result result--${mensaje.tipo}`} id={id} aria-live="polite">
      <strong>{mensaje.titulo}.</strong> {mensaje.detalle}
    </p>
  );
}
