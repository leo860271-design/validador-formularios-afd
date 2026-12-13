// Responsable: Cristian Cruz
// Validación complementaria (fuera del AFD). Se activa cuando exista contrasenasCoinciden.
import { describe, expect, it } from 'vitest';
import { nucleo } from '../../src/integracion/nucleo';
import { etiquetaPendiente } from '../helpers/casos';

const f = nucleo.contrasenasCoinciden;
const titulo = 'Confirmación de contraseña';

describe.skipIf(!f)(f ? titulo : `${titulo} ${etiquetaPendiente('contrasenasCoinciden')}`, () => {
  it('acepta cuando ambos campos coinciden', () => {
    expect(f!('Clave2026', 'Clave2026')).toBe(true);
  });
  it('rechaza cuando difieren', () => {
    expect(f!('Clave2026', 'Clave2027')).toBe(false);
    expect(f!('Clave2026', 'clave2026')).toBe(false); // distingue mayúsculas
    expect(f!('Clave2026', 'Clave2026 ')).toBe(false); // espacio extra
  });
  it('confirmación vacía → no coincide (decisión del 13/12/2026)', () => {
    expect(f!('Clave2026', '')).toBe(false);
    expect(f!('', '')).toBe(false);
  });
});
