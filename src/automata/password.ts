/**
 * M₄ — contraseña = A₁ × A₂ × A₃ (decisión del 13/12/2026, issue #15):
 *   A₁ longitud ≥ 8 (todo carácter cuenta) · A₂ contiene un dígito 0–9 · A₃ contiene una mayúscula A–Z.
 * Tablas δ, F y clasificadores: Leo Concha. Estructura: Claude Code (Anexo B).
 * Ninguno tiene estado de error: siempre se puede llegar a aceptar agregando caracteres.
 */
import type { AFD } from '../core/types';
import { esDigito, esMayuscula } from '../core/alphabet';
import { producto } from '../core/product';

const LEO = undefined as never;

/** A₁: lᵢ = «se leyeron i caracteres» (l8 = 8 o más). */
export const LONGITUD_MINIMA: AFD<'l0' | 'l1' | 'l2' | 'l3' | 'l4' | 'l5' | 'l6' | 'l7' | 'l8', 'caracter'> = {
  nombre: 'A₁ — longitud ≥ 8',
  estados: ['l0', 'l1', 'l2', 'l3', 'l4', 'l5', 'l6', 'l7', 'l8'],
  clases: ['caracter'],
  clasificar: () => 'caracter',
  delta: {
    // LEO
    l0: { caracter: LEO },
    l1: { caracter: LEO },
    l2: { caracter: LEO },
    l3: { caracter: LEO },
    l4: { caracter: LEO },
    l5: { caracter: LEO },
    l6: { caracter: LEO },
    l7: { caracter: LEO },
    l8: { caracter: LEO },
  },
  inicial: 'l0',
  aceptacion: [LEO],
  descripcionClases: { caracter: 'cualquier carácter' },
};

/** A₂: d0 = aún sin dígito, d1 = ya hubo un dígito. */
export const CON_DIGITO: AFD<'d0' | 'd1', 'digito' | 'otro'> = {
  nombre: 'A₂ — contiene un dígito',
  estados: ['d0', 'd1'],
  clases: ['digito', 'otro'],
  clasificar: (s) => (esDigito(s) ? LEO : LEO), // LEO
  delta: {
    d0: { digito: LEO, otro: LEO }, // LEO
    d1: { digito: LEO, otro: LEO },
  },
  inicial: 'd0',
  aceptacion: [LEO],
  descripcionClases: { digito: '0–9', otro: 'cualquier otro carácter' },
};

/** A₃: m0 = aún sin mayúscula, m1 = ya hubo una mayúscula. */
export const CON_MAYUSCULA: AFD<'m0' | 'm1', 'mayuscula' | 'otro'> = {
  nombre: 'A₃ — contiene una mayúscula',
  estados: ['m0', 'm1'],
  clases: ['mayuscula', 'otro'],
  clasificar: (s) => (esMayuscula(s) ? LEO : LEO), // LEO
  delta: {
    m0: { mayuscula: LEO, otro: LEO }, // LEO
    m1: { mayuscula: LEO, otro: LEO },
  },
  inicial: 'm0',
  aceptacion: [LEO],
  descripcionClases: { mayuscula: 'A–Z', otro: 'cualquier otro carácter' },
};

export const COMPONENTES_CONTRASENA: readonly AFD[] = [LONGITUD_MINIMA, CON_DIGITO, CON_MAYUSCULA];

// LEO: cuando producto() funcione, quitar las dos barras de la línea siguiente (y la de src/automata/index.ts).
// export const M4_CONTRASENA: AFD = producto(producto(LONGITUD_MINIMA, CON_DIGITO), CON_MAYUSCULA, 'M₄ — contraseña');
void producto;
