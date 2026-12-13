/**
 * M₂ — cédula (formato): exactamente 10 dígitos (decisión del 13/12/2026, issue #15).
 * El código de provincia y el dígito verificador NO se validan en este AFD.
 * Tabla δ, F y clasificador: Leo Concha. Estructura: Claude Code (Anexo B).
 * qᵢ = «se leyeron i dígitos»; qe = error (sumidero).
 */
import type { AFD } from '../core/types';
import { esDigito } from '../core/alphabet';

const LEO = undefined as never;

type E = 'q0' | 'q1' | 'q2' | 'q3' | 'q4' | 'q5' | 'q6' | 'q7' | 'q8' | 'q9' | 'q10' | 'qe';
type C = 'digito' | 'otro';

export const M2_CEDULA: AFD<E, C> = {
  nombre: 'M₂ — cédula (10 dígitos)',
  estados: ['q0', 'q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q7', 'q8', 'q9', 'q10', 'qe'],
  clases: ['digito', 'otro'],
  clasificar: (s) => (esDigito(s) ? LEO : LEO), // LEO
  delta: {
    // LEO: cada fila
    q0: { digito: LEO, otro: LEO },
    q1: { digito: LEO, otro: LEO },
    q2: { digito: LEO, otro: LEO },
    q3: { digito: LEO, otro: LEO },
    q4: { digito: LEO, otro: LEO },
    q5: { digito: LEO, otro: LEO },
    q6: { digito: LEO, otro: LEO },
    q7: { digito: LEO, otro: LEO },
    q8: { digito: LEO, otro: LEO },
    q9: { digito: LEO, otro: LEO },
    q10: { digito: LEO, otro: LEO }, // ¿qué pasa con un 11.º dígito?
    qe: { digito: LEO, otro: LEO },
  },
  inicial: 'q0',
  aceptacion: [LEO], // LEO
  error: 'qe',
  descripcionClases: { digito: '0–9', otro: 'cualquier otro carácter' },
};
