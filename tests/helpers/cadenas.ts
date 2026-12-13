/**
 * Infraestructura de pruebas (no es parte del núcleo).
 * Genera Σ^{≤k}: todas las cadenas de longitud 0..k sobre un alfabeto finito dado.
 * |Σ^{≤k}| = Σ_{i=0..k} |Σ|^i  — mantener |Σ| y k pequeños (p. ej. 5 símbolos, k = 6 → 19 531).
 * Se usa para comprobar exhaustivamente, en un dominio finito, enunciados como la Proposición 1.
 * Una prueba exhaustiva acotada NO sustituye la demostración por inducción: solo la respalda.
 */
export function* cadenasHasta(alfabeto: readonly string[], k: number): Generator<string> {
  let nivel: string[] = [''];
  yield '';
  for (let longitud = 1; longitud <= k; longitud++) {
    const siguiente: string[] = [];
    for (const prefijo of nivel) {
      for (const a of alfabeto) {
        const w = prefijo + a;
        siguiente.push(w);
        yield w;
      }
    }
    nivel = siguiente;
  }
}

/** Número esperado de cadenas en Σ^{≤k}. */
export function totalCadenas(tamAlfabeto: number, k: number): number {
  let total = 0;
  for (let i = 0; i <= k; i++) total += tamAlfabeto ** i;
  return total;
}
