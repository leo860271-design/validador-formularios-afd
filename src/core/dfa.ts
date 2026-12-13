/**
 * Responsable: Matthew De la Cruz
 * Elemento formal: δ* (función de transición extendida) y L(M)
 *
 * PENDIENTE — implementación a cargo del equipo (ver política de IA, cap. 11 del instructivo).
 *
 * Evalúa una cadena aplicando δ una vez por carácter y decide si δ*(q₀, w) ∈ F.
 * Debe devolver también la traza (estado tras cada carácter) para la visualización.
 * Recordar para el análisis de complejidad: aceptación O(n) tiempo / O(1) memoria extra;
 * la traza cuesta O(n) memoria.
 *
 * CONTRATO (tipos en src/core/types.ts; guía en docs/guias/contratos-nucleo.md §3):
 *   export function delta<E, C>(m: AFD<E, C>, q: E, simbolo: string): E
 *       δ(q, a) = m.delta[q][m.clasificar(a)]
 *   export function deltaEstrella<E, C>(m: AFD<E, C>, q: E, w: string): E
 *       δ*(q, ε) = q ;  δ*(q, wa) = δ(δ*(q, w), a)
 *   export function acepta<E, C>(m: AFD<E, C>, w: string): boolean
 *       δ*(q₀, w) ∈ F
 *   export function ejecutar<E, C>(m: AFD<E, C>, w: string): Recorrido<E, C>
 *       igual que acepta, pero guarda cada Paso; estados.length === pasos.length + 1
 *   Recorrer w por puntos de código (for…of o Array.from), no con w[i]: 'ñ' compuesta o un emoji
 *   ocupan dos unidades UTF-16 y romperían el índice de los pasos.
 */

export {};
