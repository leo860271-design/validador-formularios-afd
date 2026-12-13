// Responsable: Anthony Vinueza
// PENDIENTE: una fila por paso — carácter, clase, estado anterior → estado nuevo.
export default function TraceTable() {
  return (
    <table className="trace">
      <thead>
        <tr>
          <th>Paso</th>
          <th>Carácter</th>
          <th>Clase</th>
          <th>Transición</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td colSpan={4} className="trace-empty">
            Aún no hay recorrido.
          </td>
        </tr>
      </tbody>
    </table>
  );
}
