import { describe, expect, it } from 'vitest';
import { validatePasswordMatch } from '../../src/complementary/passwordMatch';

describe('validación complementaria: confirmación de contraseña', () => {
  it('rechaza una confirmación vacía incluso si la contraseña está vacía', () => {
    const res1 = validatePasswordMatch('Clave2026', '');
    expect(res1.isValid).toBe(false);
    expect(res1.status).toBe('empty');

    const res2 = validatePasswordMatch('', '');
    expect(res2.isValid).toBe(false);
    expect(res2.status).toBe('empty');
  });

  it('rechaza cadenas distintas y acepta coincidencia exacta', () => {
    const mismatch = validatePasswordMatch('Clave2026', 'Clave2025');
    expect(mismatch.isValid).toBe(false);
    expect(mismatch.status).toBe('mismatch');

    const ok = validatePasswordMatch('Clave2026', 'Clave2026');
    expect(ok.isValid).toBe(true);
    expect(ok.status).toBe('matched');
  });
});
