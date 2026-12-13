/**
 * Predicados de clasificación c: Σ → C, sin expresiones regulares (comparación de caracteres).
 * Implementación: Leo Concha. Estructura del archivo: Claude Code (Anexo B).
 * Solo caracteres ASCII: '١', '０', 'ñ', 'Ñ' y los emojis NO son dígitos, mayúsculas ni minúsculas.
 */

/** '0'–'9'. */
export function esDigito(s: string): boolean {
  // LEO: verdadero solo si s tiene longitud 1 y '0' <= s <= '9'
  throw new Error(`LEO: implementar esDigito (${s})`);
}

/** 'A'–'Z'. */
export function esMayuscula(s: string): boolean {
  // LEO: igual que esDigito, con 'A' y 'Z'
  throw new Error(`LEO: implementar esMayuscula (${s})`);
}

/** 'a'–'z'. */
export function esMinuscula(s: string): boolean {
  // LEO: igual que esDigito, con 'a' y 'z'
  throw new Error(`LEO: implementar esMinuscula (${s})`);
}

/** Letra ASCII (mayúscula o minúscula). */
export function esLetra(s: string): boolean {
  return esMayuscula(s) || esMinuscula(s);
}
