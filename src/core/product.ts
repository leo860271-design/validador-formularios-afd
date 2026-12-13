/**
 * Autómata producto M₁ × M₂: L(M₁ × M₂) = L(M₁) ∩ L(M₂) (Proposición 2).
 * Implementación: Leo Concha. Firma: contrato de src/core/types.ts.
 * Decisión: producto completo Q₁ × Q₂ y clases C₁ × C₂, codificando pares como `${x}|${y}`.
 */
import type { AFD } from './types';

export function producto(m1: AFD, m2: AFD, nombre?: string): AFD {
  // LEO (pseudocódigo en docs/guias/tareas-nucleo.md §3):
  //   par(x, y) = `${x}|${y}`
  //   estados   = todos los par(p, q) con p ∈ m1.estados, q ∈ m2.estados
  //   clases    = todos los par(c1, c2) con c1 ∈ m1.clases, c2 ∈ m2.clases
  //   delta[par(p,q)][par(c1,c2)] = par(m1.delta[p][c1], m2.delta[q][c2])
  //   clasificar(a) = par(m1.clasificar(a), m2.clasificar(a))
  //   inicial = par(m1.inicial, m2.inicial);  aceptacion = par(p, q) con p ∈ F₁ Y q ∈ F₂
  //   nombre = nombre ?? `${m1.nombre} × ${m2.nombre}`;  sin estado de error (no hay un único sumidero)
  throw new Error(`LEO: implementar producto (${m1.nombre}, ${m2.nombre}, ${nombre})`);
}
