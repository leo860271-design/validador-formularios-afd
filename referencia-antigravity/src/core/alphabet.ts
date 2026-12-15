/**
 * Clasificación determinista de caracteres Unicode por rangos de puntos de código.
 *
 * No utiliza expresiones regulares: toda clasificación se realiza mediante
 * comparaciones directas sobre puntos de código Unicode (`codePointAt(0)`).
 */

import type { SymbolDescriptor } from './types';

export function isAsciiDigit(char: string): boolean {
  const cp = char.codePointAt(0);
  return cp !== undefined && cp >= 48 && cp <= 57;
}

export function isAsciiUpper(char: string): boolean {
  const cp = char.codePointAt(0);
  return cp !== undefined && cp >= 65 && cp <= 90;
}

export function isAsciiLower(char: string): boolean {
  const cp = char.codePointAt(0);
  return cp !== undefined && cp >= 97 && cp <= 122;
}

export function isAsciiLetter(char: string): boolean {
  return isAsciiUpper(char) || isAsciiLower(char);
}

/**
 * Divide una cadena en símbolos Unicode completos mediante `for...of`,
 * evitando fragmentar pares subrogados UTF-16 (por ejemplo, emojis o símbolos extendidos).
 */
export function splitUnicodeSymbols(input: string): string[] {
  const symbols: string[] = [];
  for (const ch of input) {
    symbols.push(ch);
  }
  return symbols;
}

/* ---------- Alfabeto Σ₁: Dígitos ASCII vs Otros (M1 y M2) ---------- */

export type DigitSymbolClass = 'DIGIT' | 'OTHER';

export const DIGIT_ALPHABET: readonly SymbolDescriptor<DigitSymbolClass>[] = [
  { id: 'DIGIT', label: '0..9', description: 'Dígito ASCII del 0 al 9' },
  { id: 'OTHER', label: 'otro', description: 'Cualquier otro símbolo Unicode (letras, espacios, signos, etc.)' },
];

export function classifyDigitChar(char: string): DigitSymbolClass {
  return isAsciiDigit(char) ? 'DIGIT' : 'OTHER';
}

/* ---------- Alfabeto Σ₃: Correo institucional @espoch.edu.ec (M3) ---------- */

export type EmailSymbolClass =
  | 'e'
  | 's'
  | 'p'
  | 'o'
  | 'c'
  | 'h'
  | 'd'
  | 'u'
  | 'OTHER_LETTER'
  | 'DIGIT'
  | 'DOT'
  | 'UNDERSCORE'
  | 'AT'
  | 'OTHER';

export const EMAIL_ALPHABET: readonly SymbolDescriptor<EmailSymbolClass>[] = [
  { id: 'e', label: 'e', description: "Letra minúscula 'e'" },
  { id: 's', label: 's', description: "Letra minúscula 's'" },
  { id: 'p', label: 'p', description: "Letra minúscula 'p'" },
  { id: 'o', label: 'o', description: "Letra minúscula 'o'" },
  { id: 'c', label: 'c', description: "Letra minúscula 'c'" },
  { id: 'h', label: 'h', description: "Letra minúscula 'h'" },
  { id: 'd', label: 'd', description: "Letra minúscula 'd'" },
  { id: 'u', label: 'u', description: "Letra minúscula 'u'" },
  { id: 'OTHER_LETTER', label: 'L_otra', description: 'Otra letra ASCII (A-Z o a-z distinta de e,s,p,o,c,h,d,u)' },
  { id: 'DIGIT', label: '0..9', description: 'Dígito ASCII del 0 al 9' },
  { id: 'DOT', label: '.', description: "Punto '.'" },
  { id: 'UNDERSCORE', label: '_', description: "Guion bajo '_'" },
  { id: 'AT', label: '@', description: "Arroba '@'" },
  { id: 'OTHER', label: 'otro', description: 'Cualquier otro carácter o símbolo Unicode' },
];

export const EMAIL_LETTER_CLASSES: readonly EmailSymbolClass[] = [
  'e',
  's',
  'p',
  'o',
  'c',
  'h',
  'd',
  'u',
  'OTHER_LETTER',
];

export function classifyEmailChar(char: string): EmailSymbolClass {
  switch (char) {
    case 'e':
      return 'e';
    case 's':
      return 's';
    case 'p':
      return 'p';
    case 'o':
      return 'o';
    case 'c':
      return 'c';
    case 'h':
      return 'h';
    case 'd':
      return 'd';
    case 'u':
      return 'u';
    case '.':
      return 'DOT';
    case '_':
      return 'UNDERSCORE';
    case '@':
      return 'AT';
    default:
      if (isAsciiDigit(char)) return 'DIGIT';
      if (isAsciiLetter(char)) return 'OTHER_LETTER';
      return 'OTHER';
  }
}

/* ---------- Alfabeto Σ₄: Contraseña (M4 = A1 × A2 × A3) ---------- */

export type PasswordSymbolClass = 'DIGIT' | 'UPPER' | 'OTHER';

export const PASSWORD_ALPHABET: readonly SymbolDescriptor<PasswordSymbolClass>[] = [
  { id: 'DIGIT', label: '0..9', description: 'Dígito ASCII del 0 al 9' },
  { id: 'UPPER', label: 'A..Z', description: 'Letra mayúscula ASCII A-Z' },
  { id: 'OTHER', label: 'otro', description: 'Minúscula, símbolo o carácter Unicode' },
];

export function classifyPasswordChar(char: string): PasswordSymbolClass {
  if (isAsciiDigit(char)) return 'DIGIT';
  if (isAsciiUpper(char)) return 'UPPER';
  return 'OTHER';
}
