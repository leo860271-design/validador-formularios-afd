/**
 * Utilidad para escribir tablas δ grandes sin repetir celdas: una fila en la que todas las clases van a
 * `porDefecto` salvo las indicadas en `cambios`. No decide nada: el estudiante escribe cada destino.
 * Elaborada con asistencia de IA (Claude Code, Anexo B).
 */
import type { Clase, Estado } from './types';

export function fila<E extends Estado, C extends Clase>(
  clases: readonly C[],
  porDefecto: E,
  cambios: Partial<Record<C, E>> = {},
): Readonly<Record<C, E>> {
  const r = {} as Record<C, E>;
  for (const c of clases) r[c] = cambios[c] ?? porDefecto;
  return r;
}
