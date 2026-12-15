import { describe, expect, it } from 'vitest';
import {
  classifyDigitChar,
  classifyEmailChar,
  classifyPasswordChar,
  isAsciiDigit,
  isAsciiLetter,
  isAsciiLower,
  isAsciiUpper,
  splitUnicodeSymbols,
} from '../../src/core/alphabet';

describe('alphabet & Unicode classification', () => {
  it('clasifica dígitos, mayúsculas y minúsculas ASCII sin expresiones regulares', () => {
    expect(isAsciiDigit('0')).toBe(true);
    expect(isAsciiDigit('9')).toBe(true);
    expect(isAsciiDigit('a')).toBe(false);
    expect(isAsciiDigit('٢')).toBe(false); // dígito árabe Unicode

    expect(isAsciiUpper('A')).toBe(true);
    expect(isAsciiUpper('Z')).toBe(true);
    expect(isAsciiUpper('a')).toBe(false);
    expect(isAsciiUpper('Ñ')).toBe(false);

    expect(isAsciiLower('a')).toBe(true);
    expect(isAsciiLower('z')).toBe(true);
    expect(isAsciiLower('Z')).toBe(false);

    expect(isAsciiLetter('m')).toBe(true);
    expect(isAsciiLetter('M')).toBe(true);
    expect(isAsciiLetter('5')).toBe(false);
  });

  it('divide cadenas Unicode conservando pares subrogados completos', () => {
    const symbols = splitUnicodeSymbols('a🚀ñé1');
    expect(symbols).toEqual(['a', '🚀', 'ñ', 'é', '1']);
    expect(symbols).toHaveLength(5);
  });

  it('clasifica correctamente símbolos para M1/M2, M3 y M4', () => {
    expect(classifyDigitChar('7')).toBe('DIGIT');
    expect(classifyDigitChar('x')).toBe('OTHER');
    expect(classifyDigitChar('🚀')).toBe('OTHER');

    expect(classifyEmailChar('e')).toBe('e');
    expect(classifyEmailChar('E')).toBe('OTHER_LETTER');
    expect(classifyEmailChar('a')).toBe('OTHER_LETTER');
    expect(classifyEmailChar('5')).toBe('DIGIT');
    expect(classifyEmailChar('.')).toBe('DOT');
    expect(classifyEmailChar('_')).toBe('UNDERSCORE');
    expect(classifyEmailChar('@')).toBe('AT');
    expect(classifyEmailChar('ñ')).toBe('OTHER');

    expect(classifyPasswordChar('9')).toBe('DIGIT');
    expect(classifyPasswordChar('Q')).toBe('UPPER');
    expect(classifyPasswordChar('q')).toBe('OTHER');
    expect(classifyPasswordChar('Á')).toBe('OTHER');
  });
});
