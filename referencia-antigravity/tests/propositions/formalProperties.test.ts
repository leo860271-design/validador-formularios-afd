import { describe, expect, it } from 'vitest';
import { accepts } from '../../src/core/dfa';
import { isAsciiDigit, isAsciiUpper, splitUnicodeSymbols } from '../../src/core/alphabet';
import { numericAutomaton } from '../../src/automata/numeric';
import {
  passwordAutomaton,
  passwordDigitAutomaton,
  passwordLengthAutomaton,
  passwordUpperAutomaton,
} from '../../src/automata/password';
import { validateCedulaCheckDigit } from '../../src/complementary/cedulaCheckDigit';

/**
 * Generador pseudoaleatorio determinista (LCG) para pruebas reproducibles de propiedades.
 */
function createDeterministicRng(seed = 20260310) {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 0x100000000;
  };
}

describe('pruebas de propiedades formales (no sustituyen demostraciones matemáticas)', () => {
  it('propiedad de corrección de M1: acepta w ⇔ |w| ≥ 1 ∧ ∀c ∈ w, 48 ≤ codePoint(c) ≤ 57', () => {
    const rng = createDeterministicRng(101);
    const pool = ['0', '1', '5', '9', 'a', 'Z', '-', '.', ' ', 'ñ', '🚀', '٢'];

    for (let trial = 0; trial < 200; trial += 1) {
      const len = Math.floor(rng() * 14);
      let candidate = '';
      for (let i = 0; i < len; i += 1) {
        candidate += pool[Math.floor(rng() * pool.length)]!;
      }

      const symbols = splitUnicodeSymbols(candidate);
      const specValid = symbols.length >= 1 && symbols.every((c) => isAsciiDigit(c));
      expect(accepts(numericAutomaton, candidate)).toBe(specValid);
    }
  });

  it('propiedad de intersección de lenguajes: L(M4) = L(A1) ∩ L(A2) ∩ L(A3)', () => {
    const rng = createDeterministicRng(202);
    const pool = ['a', 'b', 'x', 'A', 'M', 'Z', '0', '4', '9', '_', '!', 'é', '🚀'];

    for (let trial = 0; trial < 250; trial += 1) {
      const len = Math.floor(rng() * 16);
      let candidate = '';
      for (let i = 0; i < len; i += 1) {
        candidate += pool[Math.floor(rng() * pool.length)]!;
      }

      const symbols = splitUnicodeSymbols(candidate);
      const inA1 = accepts(passwordLengthAutomaton, candidate);
      const inA2 = accepts(passwordDigitAutomaton, candidate);
      const inA3 = accepts(passwordUpperAutomaton, candidate);
      const specValid =
        symbols.length >= 8 &&
        symbols.some((c) => isAsciiDigit(c)) &&
        symbols.some((c) => isAsciiUpper(c));

      expect(inA1 && inA2 && inA3).toBe(specValid);
      expect(accepts(passwordAutomaton, candidate)).toBe(inA1 && inA2 && inA3);
    }
  });

  it('propiedad modular Unidad 5: todo prefijo válido de 9 dígitos tiene un único dígito verificador ∈ {0..9}', () => {
    const rng = createDeterministicRng(303);

    for (let trial = 0; trial < 100; trial += 1) {
      const province = 1 + Math.floor(rng() * 24);
      const third = Math.floor(rng() * 6);
      let prefix = String(province).padStart(2, '0') + String(third);
      for (let i = 3; i < 9; i += 1) {
        prefix += String(Math.floor(rng() * 10));
      }

      let validCount = 0;
      for (let d = 0; d <= 9; d += 1) {
        const res = validateCedulaCheckDigit(`${prefix}${d}`);
        if (res.isValid) validCount += 1;
      }
      expect(validCount).toBe(1);
    }
  });
});
