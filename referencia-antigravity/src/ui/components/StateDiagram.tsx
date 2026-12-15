import cytoscape, { type Core, type StylesheetStyle } from 'cytoscape';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { DfaDefinition, DfaEvaluationResult } from '../../core/types';
import { buildCytoscapeElements } from '../../visualization/toCytoscape';

interface StateDiagramProps<S extends string, C extends string> {
  dfa: DfaDefinition<S, C>;
  evaluation?: DfaEvaluationResult<S, C> | null;
  activeTraceOnly?: boolean;
  height?: number;
  compactTitle?: string;
}

const CYTOSCAPE_STYLES: StylesheetStyle[] = [
  {
    selector: 'node.start-anchor',
    style: {
      width: 2,
      height: 2,
      opacity: 0,
      'border-width': 0,
    },
  },
  {
    selector: 'edge.start-edge',
    style: {
      width: 2,
      'line-color': '#1b365d',
      'target-arrow-color': '#1b365d',
      'target-arrow-shape': 'triangle',
      'curve-style': 'straight',
      label: 'data(label)',
      'font-size': 10,
      color: '#1b365d',
      'text-margin-y': -10,
    },
  },
  {
    selector: 'node.dfa-state',
    style: {
      width: 46,
      height: 46,
      'background-color': '#ffffff',
      'border-width': 2,
      'border-color': '#3b4f68',
      label: 'data(label)',
      'text-valign': 'center',
      'text-halign': 'center',
      'font-size': 13,
      'font-weight': 600,
      color: '#1e293b',
    },
  },
  {
    selector: 'node.tuple-node',
    style: {
      width: 84,
      height: 46,
      shape: 'ellipse',
      'font-size': 11,
    },
  },
  {
    selector: 'node.accepting',
    style: {
      'border-style': 'double',
      'border-width': 6,
      'border-color': '#1b365d',
      'background-color': '#eef4fb',
    },
  },
  {
    selector: 'node.sink',
    style: {
      'border-style': 'dashed',
      'border-width': 2,
      'border-color': '#9f1239',
      'background-color': '#fff1f2',
      color: '#881337',
    },
  },
  {
    selector: 'node.visited',
    style: {
      'background-color': '#e0ecf9',
      'border-color': '#1d4ed8',
    },
  },
  {
    selector: 'node.current',
    style: {
      width: 52,
      height: 52,
      'border-width': 4,
      'border-color': '#b45309',
      'background-color': '#fef3c7',
      color: '#111827',
    },
  },
  {
    selector: 'node.tuple-node.current',
    style: {
      width: 90,
      height: 50,
    },
  },
  {
    selector: 'node.current-accepted',
    style: {
      'border-style': 'double',
      'border-width': 7,
      'border-color': '#15803d',
      'background-color': '#dcfce7',
      color: '#14532d',
    },
  },
  {
    selector: 'node.current-rejected',
    style: {
      'border-style': 'dashed',
      'border-width': 4,
      'border-color': '#b91c1c',
      'background-color': '#fee2e2',
      color: '#7f1d1d',
    },
  },
  {
    selector: 'edge.dfa-edge',
    style: {
      width: 1.6,
      'line-color': '#64748b',
      'target-arrow-color': '#64748b',
      'target-arrow-shape': 'triangle',
      'curve-style': 'bezier',
      'control-point-step-size': 42,
      label: 'data(label)',
      'font-size': 10,
      color: '#334155',
      'text-background-color': '#ffffff',
      'text-background-opacity': 0.9,
      'text-background-padding': '2px',
      'text-rotation': 'none',
    },
  },
  {
    selector: 'edge.self-loop',
    style: {
      'loop-direction': '0deg',
      'loop-sweep': '55deg',
    },
  },
  {
    selector: 'edge.to-sink',
    style: {
      'line-style': 'dashed',
      'line-color': '#cbd5e1',
      'target-arrow-color': '#cbd5e1',
      color: '#94a3b8',
    },
  },
  {
    selector: 'edge.traversed',
    style: {
      width: 3,
      'line-style': 'solid',
      'line-color': '#1d4ed8',
      'target-arrow-color': '#1d4ed8',
      color: '#1e3a8a',
      'font-weight': 700,
    },
  },
  {
    selector: 'edge.traversed-error',
    style: {
      width: 3.2,
      'line-style': 'solid',
      'line-color': '#b91c1c',
      'target-arrow-color': '#b91c1c',
      color: '#991b1b',
      'font-weight': 700,
    },
  },
];

export const StateDiagram = <S extends string, C extends string>({
  dfa,
  evaluation,
  activeTraceOnly = false,
  height = 330,
  compactTitle,
}: StateDiagramProps<S, C>) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cyRef = useRef<Core | null>(null);
  const [selectedStateInfo, setSelectedStateInfo] = useState<string | null>(null);

  const elements = useMemo(
    () => buildCytoscapeElements(dfa, evaluation, { activeTraceOnly }),
    [dfa, evaluation, activeTraceOnly],
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let instance: Core | null = null;
    const isJsdom =
      typeof navigator !== 'undefined' && navigator.userAgent.toLowerCase().includes('jsdom');
    try {
      instance = cytoscape({
        container: isJsdom ? undefined : container,
        headless: isJsdom,
        elements,
        style: CYTOSCAPE_STYLES,
        layout: { name: 'preset', fit: true, padding: 26 },
        minZoom: 0.35,
        maxZoom: 2.2,
      });

      instance.on('tap', 'node.dfa-state', (evt) => {
        const node = evt.target;
        const id = String(node.data('id'));
        const desc = String(node.data('description'));
        setSelectedStateInfo(`${id}: ${desc}`);
      });

      cyRef.current = instance;
    } catch {
      // En entornos sin canvas completo (p. ej. pruebas unitarias JSDOM), omitimos renderizado gráfico
      cyRef.current = null;
    }

    return () => {
      if (instance) {
        instance.destroy();
      }
      cyRef.current = null;
    };
  }, [elements]);

  const handleFit = () => {
    cyRef.current?.fit(undefined, 26);
  };

  const handleExportPng = () => {
    const cy = cyRef.current;
    if (!cy) return;
    const dataUrl = cy.png({ full: true, scale: 2, bg: '#ffffff' });
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `${dfa.id.toLowerCase()}-diagrama.png`;
    link.click();
  };

  return (
    <div className="diagram-wrapper">
      <div className="diagram-toolbar">
        <span className="diagram-title">
          {compactTitle ?? `Diagrama de estados — ${dfa.name}`}
        </span>
        <div className="diagram-actions">
          <button type="button" className="btn-secondary btn-compact" onClick={handleFit}>
            Reajustar vista
          </button>
          <button type="button" className="btn-primary btn-compact" onClick={handleExportPng}>
            Exportar PNG
          </button>
        </div>
      </div>

      <div
        ref={containerRef}
        className="cytoscape-canvas"
        style={{ height: `${height}px` }}
        aria-label={`Diagrama interactivo de estados para ${dfa.name}`}
      />

      <div className="diagram-legend">
        <span>→ Estado inicial</span>
        <span>◎ Estado de aceptación</span>
        <span>◌ Estado sumidero</span>
        <span className="legend-current">● Estado actual</span>
        <span className="legend-traversed">━ Transición recorrida</span>
      </div>

      {selectedStateInfo && (
        <p className="selected-node-info">
          <strong>Estado seleccionado:</strong> {selectedStateInfo}
        </p>
      )}
    </div>
  );
};
