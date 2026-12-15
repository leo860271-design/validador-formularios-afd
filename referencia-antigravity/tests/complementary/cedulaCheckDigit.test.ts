import { describe, expect, it } from 'vitest';
import {
  ECUADOR_COEFFICIENTS,
  validateCedulaCheckDigit,
} from '../../src/complementary/cedulaCheckDigit';

describe('validación complementaria experimental: dígito verificador (Unidad 5)', () => {
  it('usa coeficientes alternados [2, 1, 2, 1, 2, 1, 2, 1, 2]', () => {
    expect(ECUADOR_COEFFICIENTS).toEqual([2, 1, 2, 1, 2, 1, 2, 1, 2]);
  });

  it('valida cédulas ecuatorianas con algoritmo módulo 10', () => {
    const valid1 = validateCedulaCheckDigit('1710034065');
    expect(valid1.applicable).toBe(true);
    expect(valid1.isValid).toBe(true);
    expect(valid1.sum).toBe(25);
    expect(valid1.remainderMod10).toBe(5);
    expect(valid1.expectedCheckDigit).toBe(5);
    expect(valid1.actualCheckDigit).toBe(5);

    const valid2 = validateCedulaCheckDigit('0926687856');
    expect(valid2.applicable).toBe(true);
    expect(valid2.isValid).toBe(true);
    expect(valid2.expectedCheckDigit).toBe(6);

    // Caso borde residuo 0 => dígito verificador 0
    // 1*2=2, 7*1=7, 0*2=0, 0*1=0, 0*2=0, 0*1=0, 0*2=0, 0*1=0, 5*2=10->1 => S=10, mod 10 = 0
    const modZero = validateCedulaCheckDigit('1700000050');
    expect(modZero.applicable).toBe(true);
    expect(modZero.sum).toBe(10);
    expect(modZero.remainderMod10).toBe(0);
    expect(modZero.expectedCheckDigit).toBe(0);
    expect(modZero.isValid).toBe(true);
  });

  it('rechaza dígitos verificadores incorrectos y códigos de provincia o tipo inválidos', () => {
    const badDigit = validateCedulaCheckDigit('1710034069');
    expect(badDigit.applicable).toBe(true);
    expect(badDigit.isValid).toBe(false);
    expect(badDigit.expectedCheckDigit).toBe(5);
    expect(badDigit.actualCheckDigit).toBe(9);

    const badProvince = validateCedulaCheckDigit('2510034065');
    expect(badProvince.applicable).toBe(true);
    expect(badProvince.isValid).toBe(false);

    const badThirdDigit = validateCedulaCheckDigit('1760034065');
    expect(badThirdDigit.applicable).toBe(true);
    expect(badThirdDigit.isValid).toBe(false);

    const wrongLength = validateCedulaCheckDigit('17100340');
    expect(wrongLength.applicable).toBe(false);
    expect(wrongLength.isValid).toBe(false);
  });

  it('documenta explícitamente que es una propuesta pendiente de aprobación docente', () => {
    const res = validateCedulaCheckDigit('1710034065');
    expect(res.experimentalNotice.toLowerCase()).toContain('pendiente de aprobación docente');
    expect(res.experimentalNotice.toLowerCase()).toContain('no verifica la existencia real');
  });
});
