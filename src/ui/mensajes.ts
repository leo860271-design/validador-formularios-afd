/**
 * Responsable: Anthony Vinueza
 * Textos de aceptación y rechazo a partir del Recorrido que devuelve el núcleo.
 * Función pura: no decide la aceptación, solo la explica.
 */
import type { AFD, Recorrido } from '../core/types';

export type TipoMensaje = 'aceptada' | 'rechazada' | 'vacia' | 'pendiente' | 'falla';

export interface Mensaje {
  readonly tipo: TipoMensaje;
  readonly titulo: string;
  readonly detalle: string;
}

/** Hace visibles los espacios y caracteres invisibles en la tabla y los mensajes. */
export function mostrarSimbolo(s: string): string {
  if (s === ' ') return '␣';
  if (s === '\t') return '⇥';
  return s;
}

export function describirResultado(m: AFD, r: Recorrido): Mensaje {
  if (r.cadena === '') {
    return {
      tipo: 'vacia',
      titulo: 'Campo vacío',
      detalle: r.aceptada
        ? `δ*(${m.inicial}, ε) = ${r.final} ∈ F: este autómata acepta la cadena vacía.`
        : `δ*(${m.inicial}, ε) = ${r.final} ∉ F: el campo es obligatorio.`,
    };
  }
  if (r.aceptada) {
    return {
      tipo: 'aceptada',
      titulo: 'Cadena aceptada',
      detalle: `δ*(${m.inicial}, w) = ${r.final} ∈ F después de leer ${r.pasos.length} carácter(es).`,
    };
  }
  if (r.posicionError !== undefined) {
    const p = r.pasos[r.posicionError];
    return {
      tipo: 'rechazada',
      titulo: 'Cadena rechazada',
      detalle: `El carácter «${mostrarSimbolo(p.simbolo)}» en la posición ${p.indice + 1} (clase «${p.clase}») lleva de ${p.desde} al estado de error ${p.hacia}.`,
    };
  }
  return {
    tipo: 'rechazada',
    titulo: 'Cadena rechazada',
    detalle: `La lectura terminó en ${r.final}, que no es estado de aceptación (δ*(${m.inicial}, w) ∉ F). La entrada está incompleta.`,
  };
}

export function mensajePendiente(falta: string): Mensaje {
  return { tipo: 'pendiente', titulo: 'Pendiente de implementación', detalle: `Falta ${falta}.` };
}

export function mensajeFalla(e: unknown): Mensaje {
  const texto = e instanceof Error ? e.message : String(e);
  return { tipo: 'falla', titulo: 'Error en el núcleo', detalle: `El núcleo lanzó una excepción: ${texto}` };
}
