/**
 * Validación complementaria experimental (Matemática Discreta — Unidad 5: Aritmética Modular).
 *
 * Implementa el algoritmo módulo 10 con coeficientes alternados [2, 1, 2, 1, 2, 1, 2, 1, 2]
 * para cédulas de ciudadanía ecuatorianas (persona natural, tercer dígito < 6).
 *
 * IMPORTANTE:
 * - Esta funcionalidad está completamente separada del AFD de formato M2.
 * - Se presenta como propuesta experimental pendiente de aprobación docente.
 * - No comprueba la existencia real de una persona ni de una cédula en registros civiles.
 */

import { isAsciiDigit, splitUnicodeSymbols } from '../core/alphabet';

export const ECUADOR_COEFFICIENTS = [2, 1, 2, 1, 2, 1, 2, 1, 2] as const;

export interface ModularStep {
  readonly position: number;
  readonly digit: number;
  readonly coefficient: number;
  readonly rawProduct: number;
  readonly adjustedValue: number;
}

export interface CedulaCheckDigitResult {
  readonly applicable: boolean;
  readonly isValid: boolean;
  readonly statusLabel: string;
  readonly reason: string;
  readonly provinceCode: number | null;
  readonly thirdDigit: number | null;
  readonly steps: readonly ModularStep[];
  readonly sum: number | null;
  readonly remainderMod10: number | null;
  readonly expectedCheckDigit: number | null;
  readonly actualCheckDigit: number | null;
  readonly experimentalNotice: string;
}

const EXPERIMENTAL_NOTICE =
  'Propuesta experimental (Unidad 5: Aritmética Modular, módulo 10) pendiente de aprobación docente. Separada del AFD M2; no verifica la existencia real de la persona ni de la cédula.';

export function validateCedulaCheckDigit(input: string): CedulaCheckDigitResult {
  const symbols = splitUnicodeSymbols(input);
  if (symbols.length !== 10 || !symbols.every((ch) => isAsciiDigit(ch))) {
    return {
      applicable: false,
      isValid: false,
      statusLabel: 'No aplicable',
      reason:
        'La comprobación modular requiere primero que la entrada tenga formato de 10 dígitos ASCII (M2 aceptado).',
      provinceCode: null,
      thirdDigit: null,
      steps: [],
      sum: null,
      remainderMod10: null,
      expectedCheckDigit: null,
      actualCheckDigit: null,
      experimentalNotice: EXPERIMENTAL_NOTICE,
    };
  }

  const digits = symbols.map((ch) => Number(ch));
  const provinceCode = digits[0]! * 10 + digits[1]!;
  const thirdDigit = digits[2]!;

  if (provinceCode < 1 || provinceCode > 24) {
    return {
      applicable: true,
      isValid: false,
      statusLabel: 'Dígito verificador no válido',
      reason: `Código de provincia fuera del rango estándar ecuatoriano (01-24): ${String(provinceCode).padStart(2, '0')}.`,
      provinceCode,
      thirdDigit,
      steps: [],
      sum: null,
      remainderMod10: null,
      expectedCheckDigit: null,
      actualCheckDigit: digits[9]!,
      experimentalNotice: EXPERIMENTAL_NOTICE,
    };
  }

  if (thirdDigit >= 6) {
    return {
      applicable: true,
      isValid: false,
      statusLabel: 'Tipo de cédula no contemplado',
      reason: `El tercer dígito (${thirdDigit}) debe ser menor que 6 para aplicar el algoritmo módulo 10 de persona natural.`,
      provinceCode,
      thirdDigit,
      steps: [],
      sum: null,
      remainderMod10: null,
      expectedCheckDigit: null,
      actualCheckDigit: digits[9]!,
      experimentalNotice: EXPERIMENTAL_NOTICE,
    };
  }

  const steps: ModularStep[] = [];
  let sum = 0;

  for (let i = 0; i < 9; i += 1) {
    const digit = digits[i]!;
    const coefficient = ECUADOR_COEFFICIENTS[i]!;
    const rawProduct = digit * coefficient;
    const adjustedValue = rawProduct >= 10 ? rawProduct - 9 : rawProduct;
    sum += adjustedValue;

    steps.push({
      position: i + 1,
      digit,
      coefficient,
      rawProduct,
      adjustedValue,
    });
  }

  const remainderMod10 = sum % 10;
  const expectedCheckDigit = (10 - remainderMod10) % 10;
  const actualCheckDigit = digits[9]!;
  const isValid = expectedCheckDigit === actualCheckDigit;

  return {
    applicable: true,
    isValid,
    statusLabel: isValid ? 'Dígito verificador válido (mód. 10)' : 'Dígito verificador inválido',
    reason: isValid
      ? `Suma modular S = ${sum}, S mod 10 = ${remainderMod10}, dígito esperado (10 - ${remainderMod10}) mod 10 = ${expectedCheckDigit}, coincide con el décimo dígito (${actualCheckDigit}).`
      : `Suma modular S = ${sum}, S mod 10 = ${remainderMod10}, dígito esperado = ${expectedCheckDigit}, pero el décimo dígito ingresado es ${actualCheckDigit}.`,
    provinceCode,
    thirdDigit,
    steps,
    sum,
    remainderMod10,
    expectedCheckDigit,
    actualCheckDigit,
    experimentalNotice: EXPERIMENTAL_NOTICE,
  };
}
