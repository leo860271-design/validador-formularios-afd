/**
 * Validación complementaria: contraseña = confirmación (excede a un AFD sobre un solo campo).
 * Implementación: Leo Concha. Decisión: confirmación vacía → false; comparación exacta.
 */
export function contrasenasCoinciden(contrasena: string, confirmacion: string): boolean {
  // LEO: false si confirmacion está vacía; si no, comparación exacta (===)
  throw new Error(`LEO: implementar contrasenasCoinciden (${contrasena.length}, ${confirmacion.length})`);
}
