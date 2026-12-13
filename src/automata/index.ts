/**
 * Responsable: Matthew De la Cruz
 * Elemento formal: catálogo de los cuatro AFD
 *
 * PENDIENTE — implementación a cargo del equipo (ver política de IA, cap. 11 del instructivo).
 *
 * Exportar los cuatro autómatas para que la interfaz los consuma desde un solo lugar.
 *
 * CONTRATO (src/core/types.ts → CatalogoAutomatas):
 *   export { M1_NUMERICO } from './numeric';
 *   export { M2_CEDULA } from './cedula';
 *   export { M3_CORREO } from './email';
 *   export { M4_CONTRASENA } from './password';
 *   Cada uno de tipo AFD<E, C> con E y C como uniones de literales, para que el compilador
 *   verifique que la tabla δ es total. La interfaz detecta solos los que ya existan.
 */

export {};
