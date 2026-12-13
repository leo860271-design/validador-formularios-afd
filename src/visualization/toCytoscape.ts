/**
 * Responsable: Anthony Vinueza
 * Elemento formal: grafo dirigido del AFD (estados = nodos, transiciones = aristas)
 *
 * Función pura (sin React ni DOM): convierte un AFD y, opcionalmente, su recorrido en elementos
 * de Cytoscape. No decide nada sobre la cadena: solo lee la tabla δ y la traza que produjo el núcleo.
 *
 * - Una arista por par (origen, destino); sus clases se agrupan en la etiqueta: "digito, otro".
 * - Un nodo auxiliar invisible apunta a q₀ (flecha de estado inicial de los diagramas de estados).
 * - Clases CSS de Cytoscape: inicial, aceptacion, error, visitado, actual, recorrida.
 */
import type { ElementDefinition } from 'cytoscape';
import type { AFD, Recorrido } from '../core/types';

export const ID_INICIO = '__inicio__';

export function idArista(desde: string, hacia: string): string {
  return `${desde}→${hacia}`;
}

/** Aristas agrupadas: clave origen→destino, valor lista de clases en el orden de m.clases. */
export function aristasAgrupadas(m: AFD): Map<string, { desde: string; hacia: string; clases: string[] }> {
  const aristas = new Map<string, { desde: string; hacia: string; clases: string[] }>();
  for (const q of m.estados) {
    for (const c of m.clases) {
      const destino = m.delta[q]?.[c];
      if (destino === undefined) continue; // un δ parcial se reporta en la tabla, no se dibuja
      const id = idArista(q, destino);
      const arista = aristas.get(id) ?? { desde: q, hacia: destino, clases: [] };
      arista.clases.push(c);
      aristas.set(id, arista);
    }
  }
  return aristas;
}

/**
 * Elementos del diagrama.
 * @param paso cuántos caracteres del recorrido se muestran (0..n). Por defecto, todos.
 */
export function aElementosCytoscape(m: AFD, recorrido?: Recorrido, paso?: number): ElementDefinition[] {
  const n = recorrido?.pasos.length ?? 0;
  const k = recorrido ? Math.max(0, Math.min(paso ?? n, n)) : 0;

  const visitados = new Set<string>(recorrido ? recorrido.estados.slice(0, k + 1) : []);
  const actual = recorrido ? recorrido.estados[k] : undefined;
  const recorridas = new Set<string>();
  if (recorrido) {
    for (const p of recorrido.pasos.slice(0, k)) recorridas.add(idArista(p.desde, p.hacia));
  }
  const ultimo = recorrido && k > 0 ? recorrido.pasos[k - 1] : undefined;
  const aristaActual = ultimo ? idArista(ultimo.desde, ultimo.hacia) : undefined;

  const F = new Set(m.aceptacion);
  const elementos: ElementDefinition[] = [];

  elementos.push({ group: 'nodes', data: { id: ID_INICIO, label: '' }, classes: 'inicio' });

  for (const q of m.estados) {
    const clases: string[] = [];
    if (q === m.inicial) clases.push('inicial');
    if (F.has(q)) clases.push('aceptacion');
    if (q === m.error) clases.push('error');
    if (visitados.has(q)) clases.push('visitado');
    if (q === actual) clases.push('actual');
    elementos.push({
      group: 'nodes',
      data: { id: q, label: q, descripcion: m.descripcion?.[q] ?? '' },
      classes: clases.join(' '),
    });
  }

  elementos.push({
    group: 'edges',
    data: { id: `${ID_INICIO}→${m.inicial}`, source: ID_INICIO, target: m.inicial, label: '' },
    classes: 'flecha-inicio',
  });

  for (const [id, a] of aristasAgrupadas(m)) {
    const clases: string[] = [];
    if (recorridas.has(id)) clases.push('recorrida');
    if (id === aristaActual) clases.push('actual');
    if (a.hacia === m.error && a.desde !== m.error) clases.push('hacia-error');
    if (a.desde === a.hacia) clases.push(a.desde === m.error ? 'lazo lazo-error' : 'lazo');
    elementos.push({
      group: 'edges',
      data: { id, source: a.desde, target: a.hacia, label: a.clases.join(', ') },
      classes: clases.join(' '),
    });
  }
  return elementos;
}
