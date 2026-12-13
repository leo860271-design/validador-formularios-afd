/**
 * M₃ — correo institucional simplificado (decisión del 13/12/2026, issue #15):
 *   usuario@espoch.edu.ec, donde el usuario empieza con una letra ASCII y sigue con letras, dígitos,
 *   '.' o '_'; el dominio es exactamente «espoch.edu.ec» en minúsculas.
 * Tabla δ, F y clasificador: Leo Concha. Estados y clases: Claude Code (Anexo B).
 *
 * Estados: q0 inicio · loc = parte local (≥ 1 carácter) · r0 = se leyó «@» · r1…r13 = se leyeron «@» y los
 * primeros i caracteres de «espoch.edu.ec» (r1 tras «e», r2 tras «s», …, r13 tras la «c» final) · qe error.
 * Clases: las letras que aparecen en el dominio van en clases propias (c: Σ → C no depende del estado),
 * pero en la parte local también son letras: ¡sus columnas también deben llevar a «loc»!
 */
import type { AFD } from '../core/types';
import { esDigito, esLetra } from '../core/alphabet';
import { fila } from '../core/tabla';

const LEO = undefined as never;

type E = 'q0' | 'loc' | 'r0' | 'r1' | 'r2' | 'r3' | 'r4' | 'r5' | 'r6' | 'r7' | 'r8' | 'r9' | 'r10' | 'r11' | 'r12' | 'r13' | 'qe';
type C = 'e' | 's' | 'p' | 'o' | 'c' | 'h' | 'd' | 'u' | 'letra' | 'digito' | 'punto' | 'guionBajo' | 'arroba' | 'otro';

const CLASES: readonly C[] = ['e', 's', 'p', 'o', 'c', 'h', 'd', 'u', 'letra', 'digito', 'punto', 'guionBajo', 'arroba', 'otro'];

function clasificar(s: string): C {
  // LEO: 1) si s es 'e','s','p','o','c','h','d' o 'u' → esa misma clase; 2) otra letra → 'letra';
  //      3) dígito → 'digito'; '.' → 'punto'; '_' → 'guionBajo'; '@' → 'arroba'; 4) cualquier otro → 'otro'
  void esDigito; void esLetra;
  throw new Error(`LEO: implementar clasificar de M₃ (${s})`);
}

// Cada fila: fila(CLASES, destinoPorDefecto, { clase: destino, … }). LEO: reemplazar cada LEO.
export const M3_CORREO: AFD<E, C> = {
  nombre: 'M₃ — correo institucional',
  estados: ['q0', 'loc', 'r0', 'r1', 'r2', 'r3', 'r4', 'r5', 'r6', 'r7', 'r8', 'r9', 'r10', 'r11', 'r12', 'r13', 'qe'],
  clases: CLASES,
  clasificar,
  delta: {
    q0: fila(CLASES, LEO, {}),
    loc: fila(CLASES, LEO, {}),
    r0: fila(CLASES, LEO, {}),
    r1: fila(CLASES, LEO, {}),
    r2: fila(CLASES, LEO, {}),
    r3: fila(CLASES, LEO, {}),
    r4: fila(CLASES, LEO, {}),
    r5: fila(CLASES, LEO, {}),
    r6: fila(CLASES, LEO, {}),
    r7: fila(CLASES, LEO, {}),
    r8: fila(CLASES, LEO, {}),
    r9: fila(CLASES, LEO, {}),
    r10: fila(CLASES, LEO, {}),
    r11: fila(CLASES, LEO, {}),
    r12: fila(CLASES, LEO, {}),
    r13: fila(CLASES, LEO, {}),
    qe: fila(CLASES, LEO, {}),
  },
  inicial: 'q0',
  aceptacion: [LEO],
  error: 'qe',
  descripcionClases: { letra: 'otra letra A–Z, a–z', digito: '0–9', punto: '.', guionBajo: '_', arroba: '@', otro: 'cualquier otro carácter' },
};
