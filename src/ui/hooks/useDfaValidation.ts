/**
 * Responsable: Anthony Vinueza
 * Elemento formal: uso de δ* en tiempo real
 *
 * Ejecuta el AFD del campo en cada cambio del input y expone el recorrido y el mensaje.
 * La decisión de aceptar NUNCA se toma aquí: solo se llama al núcleo (src/core) a través de
 * src/integracion/nucleo.ts. Si el núcleo lanza una excepción se muestra, para depurar.
 */
import { useMemo } from 'react';
import type { AFD, Recorrido } from '../../core/types';
import { nucleo } from '../../integracion/nucleo';
import { describirResultado, mensajeFalla, mensajePendiente, type Mensaje } from '../mensajes';

export interface Validacion {
  readonly recorrido?: Recorrido;
  readonly mensaje: Mensaje;
}

export function validar(m: AFD | undefined, exportacion: string, valor: string): Validacion {
  if (!m) return { mensaje: mensajePendiente(exportacion) };
  const ejecutar = nucleo.ejecutar;
  if (!ejecutar) return { mensaje: mensajePendiente('ejecutar en src/core/dfa.ts') };
  try {
    const recorrido = ejecutar(m, valor);
    return { recorrido, mensaje: describirResultado(m, recorrido) };
  } catch (e) {
    return { mensaje: mensajeFalla(e) };
  }
}

export function useDfaValidation(m: AFD | undefined, exportacion: string, valor: string): Validacion {
  return useMemo(() => validar(m, exportacion, valor), [m, exportacion, valor]);
}
