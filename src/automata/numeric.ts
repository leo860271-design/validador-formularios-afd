/**
 * M₁ — campo numérico, L(M₁) = D⁺ (anteproyecto, sección 4.1, Tabla 1).
 * Tabla δ, F y clasificador: Leo Concha. Estructura: Claude Code (Anexo B).
 */
import type { AFD } from '../core/types';
import { esDigito } from '../core/alphabet';

/** Marca de celda por completar. Buscar todas con: grep -rn LEO src */
const LEO = undefined as never;

type E = 'q0' | 'q1' | 'qe';
type C = 'digito' | 'otro';

export const M1_NUMERICO: AFD<E, C> = {
  nombre: 'M₁ — campo numérico',
  estados: ['q0', 'q1', 'qe'],
  clases: ['digito', 'otro'],
  clasificar: (s) => (esDigito(s) ? LEO : LEO), // LEO: 'digito' u 'otro'
  delta: {
    q0: { digito: LEO, otro: LEO }, // LEO: Tabla 1
    q1: { digito: LEO, otro: LEO },
    qe: { digito: LEO, otro: LEO },
  },
  inicial: 'q0',
  aceptacion: [LEO], // LEO: F
  error: 'qe',
  descripcionClases: { digito: '0–9', otro: 'cualquier otro carácter' },
};
