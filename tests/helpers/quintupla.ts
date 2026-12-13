/**
 * Infraestructura de pruebas (no es parte del núcleo).
 * Comprueba que un objeto AFD cumple la definición de quíntupla antes de probar su lenguaje.
 * Devuelve la lista de problemas encontrados (vacía = bien formado).
 */
import type { AFD } from '../../src/core/types';

export function problemasQuintupla(m: AFD): string[] {
  const problemas: string[] = [];
  const Q = new Set(m.estados);

  if (Q.size !== m.estados.length) problemas.push('Q tiene estados repetidos');
  if (new Set(m.clases).size !== m.clases.length) problemas.push('C tiene clases repetidas');
  if (!Q.has(m.inicial)) problemas.push(`q₀ = ${m.inicial} no pertenece a Q`);
  for (const f of m.aceptacion) {
    if (!Q.has(f)) problemas.push(`el estado de aceptación ${f} no pertenece a Q (F ⊄ Q)`);
  }

  for (const q of m.estados) {
    const fila = m.delta[q];
    if (fila === undefined) {
      problemas.push(`δ no está definida para el estado ${q}`);
      continue;
    }
    for (const c of m.clases) {
      const destino = fila[c];
      if (destino === undefined) problemas.push(`δ(${q}, ${c}) no está definida (δ no es total)`);
      else if (!Q.has(destino)) problemas.push(`δ(${q}, ${c}) = ${destino} no pertenece a Q`);
    }
  }

  if (m.error !== undefined) {
    if (!Q.has(m.error)) problemas.push(`el estado de error ${m.error} no pertenece a Q`);
    if (m.aceptacion.includes(m.error)) problemas.push(`el estado de error ${m.error} está en F`);
    for (const c of m.clases) {
      if (m.delta[m.error]?.[c] !== m.error) {
        problemas.push(`el estado de error no es sumidero: δ(${m.error}, ${c}) ≠ ${m.error}`);
      }
    }
  }
  return problemas;
}

/** Comprueba que el clasificador devuelve siempre una clase de C para los símbolos dados. */
export function problemasClasificador(m: AFD, simbolos: readonly string[]): string[] {
  const C = new Set(m.clases);
  return simbolos
    .filter((s) => !C.has(m.clasificar(s)))
    .map((s) => `c(${JSON.stringify(s)}) = ${JSON.stringify(m.clasificar(s))} no pertenece a C`);
}

/** Símbolos "incómodos" para comprobar que c: Σ → C es total. */
export const SIMBOLOS_BORDE: readonly string[] = [
  '0', '9', '/', ':', // vecinos ASCII de los dígitos
  'a', 'z', 'A', 'Z', '@', '[', '`', '{',
  ' ', '\t', '.', '-', '_',
  'ñ', 'Ñ', 'á', 'É', 'ü',
  '١', // dígito arábigo-índico: NO es un dígito 0–9
  '０', // dígito de ancho completo
  '😀', // fuera del plano básico (dos unidades UTF-16)
];
