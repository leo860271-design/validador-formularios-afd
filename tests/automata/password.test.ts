// Responsable: Cristian Cruz
// M₄ — contraseña. La longitud mínima y las clases exigidas las fija docs/modelo/M4-contrasena.md.
import { describe, it } from 'vitest';
import { catalogo } from '../../src/integracion/nucleo';
import { probarAutomata } from '../helpers/casos';

probarAutomata('M₄ — contraseña', catalogo.M4_CONTRASENA, 'M4_CONTRASENA', {
  'cadenas inválidas': [
    { w: 'abc', aceptada: false, motivo: 'demasiado corta y sin dígito ni mayúscula' },
    { w: 'abcdefghijkl', aceptada: false, motivo: 'larga pero sin dígito ni mayúscula' },
  ],
  'casos límite': [{ w: '', aceptada: false, motivo: 'vacía' }],
});

describe('M₄ — casos que dependen del modelo aprobado', () => {
  it.todo('longitud mínima exacta (n = mínimo) con todos los requisitos → acepta');
  it.todo('longitud mínima − 1 con todos los requisitos → rechaza');
  it.todo('sin dígito / sin mayúscula → rechaza');
});
