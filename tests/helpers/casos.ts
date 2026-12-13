/**
 * Infraestructura de pruebas: ejecución de tablas de casos sobre un AFD del catálogo.
 * Si el AFD o el motor todavía no existen, el bloque se OMITE (skipped) y su nombre lo indica.
 */
import { describe, expect, it } from 'vitest';
import type { AFD } from '../../src/core/types';
import { nucleo } from '../../src/integracion/nucleo';
import { problemasClasificador, problemasQuintupla, SIMBOLOS_BORDE } from './quintupla';

export interface Caso {
  /** Cadena de entrada. Usar JSON.stringify en el nombre para ver espacios y vacíos. */
  readonly w: string;
  readonly aceptada: boolean;
  /** Por qué se espera ese resultado (se muestra en el reporte). */
  readonly motivo: string;
}

export function etiquetaPendiente(falta: string): string {
  return `[PENDIENTE: falta ${falta}]`;
}

export function probarAutomata(titulo: string, m: AFD | undefined, nombreExport: string, grupos: Record<string, readonly Caso[]>): void {
  const ejecutar = nucleo.ejecutar;
  const disponible = m !== undefined && ejecutar !== undefined;
  const falta = m === undefined ? `src/automata → ${nombreExport}` : 'src/core/dfa.ts → ejecutar';

  describe.skipIf(!disponible)(disponible ? titulo : `${titulo} ${etiquetaPendiente(falta)}`, () => {
    it('es una quíntupla bien formada (q₀ ∈ Q, F ⊆ Q, δ total, error sumidero)', () => {
      expect(problemasQuintupla(m!)).toEqual([]);
      expect(problemasClasificador(m!, SIMBOLOS_BORDE)).toEqual([]);
    });

    for (const [grupo, casos] of Object.entries(grupos)) {
      describe(grupo, () => {
        for (const caso of casos) {
          it(`${JSON.stringify(caso.w)} → ${caso.aceptada ? 'acepta' : 'rechaza'} (${caso.motivo})`, () => {
            const r = ejecutar!(m!, caso.w);
            expect(r.aceptada).toBe(caso.aceptada);
            expect(r.estados.length).toBe(Array.from(caso.w).length + 1);
          });
        }
      });
    }
  });
}
