/**
 * Punto único de acceso al núcleo para la interfaz y las pruebas de contrato.
 *
 * No contiene lógica de autómatas: solo lee lo que exportan src/core, src/automata y
 * src/complementary. Mientras un módulo no exporte la función o el AFD del contrato
 * (src/core/types.ts), el valor correspondiente queda `undefined` y:
 *   - la interfaz muestra el campo como "pendiente de implementación";
 *   - las pruebas de contrato se reportan como omitidas (skipped), no como aprobadas.
 *
 * Si un integrante exporta una función con una firma distinta a la del contrato,
 * la conversión de tipos de abajo deja de compilar: es una alerta intencional.
 */
import * as dfa from '../core/dfa';
import * as product from '../core/product';
import * as automatas from '../automata';
import * as coincidencia from '../complementary/passwordMatch';
import * as digito from '../complementary/cedulaCheckDigit';
import type {
  CatalogoAutomatas,
  FuncionAcepta,
  FuncionCoincidencia,
  FuncionDelta,
  FuncionDeltaEstrella,
  FuncionDigitoVerificador,
  FuncionEjecutar,
  FuncionProducto,
} from '../core/types';

export interface Nucleo {
  delta?: FuncionDelta;
  deltaEstrella?: FuncionDeltaEstrella;
  acepta?: FuncionAcepta;
  ejecutar?: FuncionEjecutar;
  producto?: FuncionProducto;
  contrasenasCoinciden?: FuncionCoincidencia;
  verificarDigitoCedula?: FuncionDigitoVerificador;
}

const motor = dfa as Pick<Nucleo, 'delta' | 'deltaEstrella' | 'acepta' | 'ejecutar'>;
const prod = product as Pick<Nucleo, 'producto'>;
const comp1 = coincidencia as Pick<Nucleo, 'contrasenasCoinciden'>;
const comp2 = digito as Pick<Nucleo, 'verificarDigitoCedula'>;

export const nucleo: Nucleo = {
  delta: motor.delta,
  deltaEstrella: motor.deltaEstrella,
  acepta: motor.acepta,
  ejecutar: motor.ejecutar,
  producto: prod.producto,
  contrasenasCoinciden: comp1.contrasenasCoinciden,
  verificarDigitoCedula: comp2.verificarDigitoCedula,
};

export const catalogo: Partial<CatalogoAutomatas> = automatas as Partial<CatalogoAutomatas>;

/** Texto para mostrar qué falta, p. ej. en la interfaz o en el nombre de una prueba omitida. */
export function faltantes(): string[] {
  const lista: string[] = [];
  if (!nucleo.ejecutar) lista.push('src/core/dfa.ts → ejecutar');
  if (!nucleo.deltaEstrella) lista.push('src/core/dfa.ts → deltaEstrella');
  if (!nucleo.producto) lista.push('src/core/product.ts → producto');
  if (!catalogo.M1_NUMERICO) lista.push('src/automata → M1_NUMERICO');
  if (!catalogo.M2_CEDULA) lista.push('src/automata → M2_CEDULA');
  if (!catalogo.M3_CORREO) lista.push('src/automata → M3_CORREO');
  if (!catalogo.M4_CONTRASENA) lista.push('src/automata → M4_CONTRASENA');
  if (!nucleo.contrasenasCoinciden) lista.push('src/complementary/passwordMatch.ts → contrasenasCoinciden');
  if (!nucleo.verificarDigitoCedula) lista.push('src/complementary/cedulaCheckDigit.ts → verificarDigitoCedula (U5: excluida hasta la aprobación docente)');
  return lista;
}
