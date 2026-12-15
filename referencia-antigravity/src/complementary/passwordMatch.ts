/**
 * Validación complementaria de confirmación de contraseña.
 *
 * Se implementa mediante comparación exacta de cadenas, independiente del AFD M4.
 * Una confirmación vacía se rechaza explícitamente.
 */

export interface PasswordMatchResult {
  readonly status: 'matched' | 'empty' | 'mismatch';
  readonly isValid: boolean;
  readonly statusLabel: string;
  readonly message: string;
}

export function validatePasswordMatch(
  password: string,
  confirmation: string,
): PasswordMatchResult {
  if (confirmation.length === 0) {
    return {
      status: 'empty',
      isValid: false,
      statusLabel: 'Confirmación vacía',
      message: 'Entrada incompleta: debe confirmar la contraseña ingresada.',
    };
  }

  if (password !== confirmation) {
    return {
      status: 'mismatch',
      isValid: false,
      statusLabel: 'Las contraseñas no coinciden',
      message: 'Condición incumplida: la confirmación no coincide exactamente con la contraseña.',
    };
  }

  return {
    status: 'matched',
    isValid: true,
    statusLabel: 'Contraseñas coinciden',
    message: 'Cadena aceptada: coincidencia exacta verificada.',
  };
}
