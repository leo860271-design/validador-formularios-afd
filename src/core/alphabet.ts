/**
 * Responsable: Matthew De la Cruz
 * Elemento formal: función de clasificación c: Σ → C (clases de símbolos)
 *
 * PENDIENTE — implementación a cargo del equipo (ver política de IA, cap. 11 del instructivo).
 *
 * Asigna cada carácter de entrada a una clase (dígito, mayúscula, @, otro…).
 * Preguntas guía:
 *  - ¿Qué clase recibe un carácter fuera de Σ (tilde, ñ, emoji) para que δ siga siendo total?
 *  - ¿Las clases son las mismas para los cuatro AFD o cada AFD define las suyas?
 *
 * CONTRATO (ver src/core/types.ts y docs/guias/contratos-nucleo.md §2):
 *   Este archivo puede exportar predicados reutilizables escritos a mano, por ejemplo
 *     export function esDigito(simbolo: string): boolean   // '0' ≤ simbolo ≤ '9'
 *     export function esMayuscula(simbolo: string): boolean
 *   y cada AFD arma su propio Clasificador<C> con ellos.
 *   Prohibido: expresiones regulares (/\d/, RegExp) como sustituto del AFD.
 *   Pista: comparar códigos con simbolo.codePointAt(0) o con '0' <= s && s <= '9'.
 */

export {};
