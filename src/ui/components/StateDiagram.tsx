// Responsable: Anthony Vinueza
// Montaje mínimo de Cytoscape.js para comprobar que la dependencia funciona.
// PENDIENTE: recibir los elementos desde src/visualization/toCytoscape.ts,
// elegir layout y estilos (doble borde en F, gris para el estado de error, recorrido resaltado).
// Documentación: https://js.cytoscape.org/
import { useEffect, useRef } from 'react';
import cytoscape from 'cytoscape';

export default function StateDiagram() {
  const contenedor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contenedor.current) return;
    const cy = cytoscape({ container: contenedor.current, elements: [] });
    return () => cy.destroy();
  }, []);

  return (
    <div className="diagram" ref={contenedor}>
      <span className="diagram-empty">El diagrama aparecerá aquí.</span>
    </div>
  );
}
