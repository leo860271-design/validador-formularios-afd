// Responsable: Anthony Vinueza
// Diagrama de estados con Cytoscape.js. El grafo se crea una vez por autómata (layout estable);
// al cambiar la cadena o el paso solo se actualizan las clases de resaltado.
// Convenciones: doble borde = estado de aceptación; gris discontinuo = estado de error;
// flecha sin origen = estado inicial; color de acento = estado actual y transición recién usada.
import { useEffect, useRef } from 'react';
import cytoscape, { type Core, type StylesheetJson } from 'cytoscape';
import type { AFD, Recorrido } from '../../core/types';
import { aElementosCytoscape, ID_INICIO } from '../../visualization/toCytoscape';

const ESTILO: StylesheetJson = [
  {
    selector: 'node',
    style: {
      'background-color': '#ffffff',
      'border-width': 2,
      'border-color': '#4b5563',
      label: 'data(label)',
      'text-valign': 'center',
      'text-halign': 'center',
      'font-size': 13,
      color: '#1f2328',
      width: 46,
      height: 46,
    },
  },
  // Nombres largos (pares del producto, p. ej. «l3|d1|m0»): el nodo se ensancha para que el nombre quepa.
  { selector: 'node.nombre-largo', style: { shape: 'round-rectangle', width: 'label', 'padding-left': '8px', 'padding-right': '8px', 'font-size': 12 } },
  { selector: 'node.aceptacion', style: { 'border-style': 'double', 'border-width': 6 } },
  { selector: 'node.error', style: { 'border-style': 'dashed', 'border-color': '#9ca3af', color: '#6b7280' } },
  { selector: 'node.visitado', style: { 'background-color': '#e6edf5' } },
  { selector: 'node.actual', style: { 'background-color': '#7a1f1f', color: '#ffffff', 'border-color': '#7a1f1f' } },
  { selector: 'node.inicio', style: { width: 1, height: 1, opacity: 0, label: '' } },
  {
    selector: 'edge',
    style: {
      width: 1.5,
      'line-color': '#9aa3ae',
      'target-arrow-color': '#9aa3ae',
      'target-arrow-shape': 'triangle',
      'curve-style': 'bezier',
      label: 'data(label)',
      'font-size': 11,
      color: '#374151',
      'text-background-color': '#ffffff',
      'text-background-opacity': 1,
      'text-background-padding': '2px',
      'text-rotation': 'none',
    },
  },
  { selector: 'edge.lazo', style: { 'loop-direction': '-45deg', 'loop-sweep': '-40deg' } },
  // El sumidero recibe aristas desde arriba: su lazo se dibuja hacia abajo para no tapar etiquetas.
  { selector: 'edge.lazo-error', style: { 'loop-direction': '180deg', 'loop-sweep': '-40deg', 'text-margin-y': 12 } },
  { selector: 'edge.hacia-error', style: { 'line-style': 'dashed' } },
  { selector: 'edge.recorrida', style: { 'line-color': '#1f3a5f', 'target-arrow-color': '#1f3a5f', width: 2.5 } },
  { selector: 'edge.actual', style: { 'line-color': '#7a1f1f', 'target-arrow-color': '#7a1f1f', width: 3.5 } },
  // Autómatas grandes (p. ej. el producto de M₄): etiqueta solo en el recorrido y al pasar el cursor.
  { selector: 'edge.compacto', style: { label: '' } },
  { selector: 'edge.compacto.recorrida, edge.compacto.enfocada', style: { label: 'data(label)' } },
  { selector: 'edge.flecha-inicio', style: { 'line-color': '#1f2328', 'target-arrow-color': '#1f2328', width: 2 } },
];

type Props = { automata?: AFD; recorrido?: Recorrido; paso?: number; vacio: string };

/** Exporta el diagrama actual (con el resaltado del paso visible) como imagen para el informe. */
function descargarPng(cy: Core | null, nombre: string) {
  if (!cy) return;
  const url = cy.png({ full: true, scale: 3, bg: '#ffffff' });
  const enlace = document.createElement('a');
  enlace.href = url;
  enlace.download = `diagrama-${nombre.replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '').toLowerCase()}.png`;
  enlace.click();
}

/** A partir de este número de estados el diagrama oculta las etiquetas que no están en el recorrido. */
const ESTADOS_DIAGRAMA_COMPACTO = 20;

export default function StateDiagram({ automata, recorrido, paso, vacio }: Props) {
  const compacto = (automata?.estados.length ?? 0) > ESTADOS_DIAGRAMA_COMPACTO;
  const contenedor = useRef<HTMLDivElement>(null);
  const cyRef = useRef<Core | null>(null);

  // Crear el grafo cuando cambia el autómata.
  useEffect(() => {
    if (!contenedor.current || !automata) return;
    // En pantallas angostas el diagrama se lee de arriba hacia abajo; en anchas, de izquierda a derecha.
    const horizontal = contenedor.current.clientWidth >= 560;
    const cy = cytoscape({
      container: contenedor.current,
      elements: aElementosCytoscape(automata),
      style: ESTILO,
      layout: {
        name: 'breadthfirst',
        directed: true,
        roots: [ID_INICIO],
        spacingFactor: 1.15,
        padding: 16,
        // breadthfirst ordena de arriba hacia abajo; se gira para leer de izquierda a derecha.
        transform: (_nodo, pos) => (horizontal ? { x: pos.y, y: pos.x } : pos),
      },
      minZoom: 0.3,
      maxZoom: 2.5,
      wheelSensitivity: 0.2,
      boxSelectionEnabled: false,
      autoungrabify: false,
    });
    cy.nodes().filter((n) => String(n.data('label')).length > 4).addClass('nombre-largo');
    if (compacto) {
      cy.edges().addClass('compacto');
      cy.on('mouseover', 'edge', (e) => e.target.addClass('enfocada'));
      cy.on('mouseout', 'edge', (e) => e.target.removeClass('enfocada'));
    }
    cy.fit(undefined, 16);
    cyRef.current = cy;
    const ajustar = () => cy.resize();
    window.addEventListener('resize', ajustar);
    return () => {
      window.removeEventListener('resize', ajustar);
      cy.destroy();
      cyRef.current = null;
    };
  }, [automata, compacto]);

  // Actualizar solo el resaltado cuando cambia la cadena o el paso.
  useEffect(() => {
    const cy = cyRef.current;
    if (!cy || !automata) return;
    cy.batch(() => {
      for (const el of aElementosCytoscape(automata, recorrido, paso)) {
        cy.getElementById(el.data.id!).classes(el.classes ?? '');
      }
      if (compacto) cy.edges().addClass('compacto');
      cy.nodes().filter((n) => String(n.data('label')).length > 4).addClass('nombre-largo');
    });
  }, [automata, recorrido, paso, compacto]);

  return (
    <div>
      <div className="diagram" ref={contenedor} role="img" aria-label={automata ? `Diagrama de estados de ${automata.nombre}` : vacio}>
        {!automata && <span className="diagram-empty">{vacio}</span>}
      </div>
      {automata && (
        <div className="diagrama-acciones">
          <button type="button" onClick={() => cyRef.current?.fit(undefined, 16)}>Centrar</button>
          <button type="button" onClick={() => descargarPng(cyRef.current, automata.nombre)}>Descargar PNG</button>
        </div>
      )}
      {automata && (
        <ul className="leyenda" aria-label="Leyenda del diagrama">
          <li><span className="muestra muestra--inicial" />Inicial</li>
          <li><span className="muestra muestra--aceptacion" />Aceptación (F)</li>
          <li><span className="muestra muestra--error" />Error</li>
          <li><span className="muestra muestra--actual" />Estado actual</li>
          <li><span className="muestra muestra--recorrida" />Recorrido</li>
        </ul>
      )}
      {compacto && (
        <p className="diagrama-nota">
          Autómata de {automata!.estados.length} estados: las etiquetas de las transiciones se muestran en el recorrido y al pasar el cursor.
        </p>
      )}
    </div>
  );
}
