/**
 * Responsable: Leo Concha (análisis: Giordan Macas)
 * Propósito: medir el tiempo de validación según la longitud n de la cadena (sección 6 del informe,
 * Resultados y análisis) y contrastarlo con la complejidad teórica Θ(n).
 *
 * Ejecutar con:  npm run medir
 * Mide la mediana de R repeticiones (tras un calentamiento) con performance.now(), sin dependencias
 * adicionales. Mientras el núcleo no exporte `acepta`, `ejecutar` y `M1_NUMERICO`, solo se mide la
 * línea base (recorrer la cadena sin AFD), que sirve para comprobar que la medición funciona.
 * Registrar en el informe: equipo, sistema operativo, versión de Node (`node -v`), la tabla impresa
 * y la fecha. No editar ni redondear a mano los valores.
 */
import { it } from 'vitest';
import { catalogo, nucleo } from '../src/integracion/nucleo';

const TAMANOS = [10, 100, 1_000, 10_000, 100_000];
const REPETICIONES = 30;
const CALENTAMIENTO = 5;

function medianaMs(f: () => void): number {
  for (let i = 0; i < CALENTAMIENTO; i++) f();
  const tiempos: number[] = [];
  for (let i = 0; i < REPETICIONES; i++) {
    const t0 = performance.now();
    f();
    tiempos.push(performance.now() - t0);
  }
  tiempos.sort((a, b) => a - b);
  return tiempos[Math.floor(tiempos.length / 2)];
}

it('tiempo de validación según n', () => {
  const M1 = catalogo.M1_NUMERICO;
  const { acepta, ejecutar } = nucleo;
  const filas = TAMANOS.map((n) => {
    const w = '7'.repeat(n);
    const fila: Record<string, string | number> = { n };
    fila['línea base (ms)'] = medianaMs(() => {
      let k = 0;
      for (const _ of w) k++;
      if (k !== n) throw new Error('longitud inesperada');
    }).toFixed(4);
    fila['acepta M₁ (ms)'] = M1 && acepta ? medianaMs(() => void acepta(M1, w)).toFixed(4) : 'pendiente';
    fila['ejecutar M₁ (ms)'] = M1 && ejecutar ? medianaMs(() => void ejecutar(M1, w)).toFixed(4) : 'pendiente';
    return fila;
  });
  console.log(`Mediana de ${REPETICIONES} repeticiones tras ${CALENTAMIENTO} de calentamiento (anotar node -v y el equipo)`);
  console.table(filas);
});
