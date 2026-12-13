/**
 * AFD "de juguete" SOLO para probar el motor y el producto de forma independiente de los
 * cuatro autómatas del proyecto. Son datos, no lógica: la evaluación la hace src/core.
 * Σ = {a, b, otro}.
 */
import type { AFD } from '../../src/core/types';

type ClaseAB = 'a' | 'b' | 'otro';
const clasificarAB = (s: string): ClaseAB => (s === 'a' ? 'a' : s === 'b' ? 'b' : 'otro');

/** L = { w : w tiene un número par de 'a' } (ignora b y otros símbolos). */
export const PAR_DE_A: AFD<'par' | 'impar', ClaseAB> = {
  nombre: 'Número par de a',
  estados: ['par', 'impar'],
  clases: ['a', 'b', 'otro'],
  clasificar: clasificarAB,
  delta: {
    par: { a: 'impar', b: 'par', otro: 'par' },
    impar: { a: 'par', b: 'impar', otro: 'impar' },
  },
  inicial: 'par',
  aceptacion: ['par'],
};

/** L = { w ∈ {a, b}* : w termina en b }; cualquier otro símbolo lleva al sumidero. */
export const TERMINA_EN_B: AFD<'s0' | 's1' | 'err', ClaseAB> = {
  nombre: 'Termina en b',
  estados: ['s0', 's1', 'err'],
  clases: ['a', 'b', 'otro'],
  clasificar: clasificarAB,
  delta: {
    s0: { a: 's0', b: 's1', otro: 'err' },
    s1: { a: 's0', b: 's1', otro: 'err' },
    err: { a: 'err', b: 'err', otro: 'err' },
  },
  inicial: 's0',
  aceptacion: ['s1'],
  error: 'err',
};

/** Oráculos escritos de forma independiente (sin AFD ni expresiones regulares). */
export const oraculoParDeA = (w: string): boolean =>
  Array.from(w).filter((s) => s === 'a').length % 2 === 0;

export const oraculoTerminaEnB = (w: string): boolean => {
  const simbolos = Array.from(w);
  return simbolos.length > 0 && simbolos.every((s) => s === 'a' || s === 'b') && simbolos[simbolos.length - 1] === 'b';
};
