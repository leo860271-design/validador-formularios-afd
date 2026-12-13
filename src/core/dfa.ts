import type { AFD, Clase, Estado, Paso, Recorrido } from './types';

export function delta<E extends Estado, C extends Clase>(m: AFD<E, C>, q: E, simbolo: string): E {
return m.delta[q][m.clasificar(simbolo)];}

export function deltaEstrella<E extends Estado, C extends Clase>(m: AFD<E, C>, q: E, w: string): E {
let r = q;

for (const a of w) {
    r = delta(m, r, a);
}

return r;}

export function acepta<E extends Estado, C extends Clase>(m: AFD<E, C>, w: string): boolean {
return m.aceptacion.includes(deltaEstrella(m, m.inicial, w));}

export function ejecutar<E extends Estado, C extends Clase>(m: AFD<E, C>, w: string): Recorrido<E, C> {
  const pasos: Paso<E, C>[] = [];
  const estados: E[] = [m.inicial];
  let posicionError: number | undefined;
let i = 0;
for (const a of w) {
    const desde = estados[estados.length - 1];
    const clase = m.clasificar(a);
    const hacia = m.delta[desde][clase];

    pasos.push({ indice: i, simbolo: a, clase, desde, hacia });
    estados.push(hacia);

    if (
        m.error !== undefined &&
        posicionError === undefined &&
        hacia === m.error &&
        desde !== m.error
    ) {
        posicionError = i;
    }

    i++;
}
  const final = estados[estados.length - 1];
  return { cadena: w, pasos, estados, final, aceptada: m.aceptacion.includes(final), posicionError };
}