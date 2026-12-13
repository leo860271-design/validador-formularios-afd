// Responsable: Cristian Cruz
// M₃ — correo institucional. Solo casos que no dependen de la gramática simplificada pendiente.
import { describe, it } from 'vitest';
import { catalogo } from '../../src/integracion/nucleo';
import { probarAutomata } from '../helpers/casos';

probarAutomata('M₃ — correo institucional', catalogo.M3_CORREO, 'M3_CORREO', {
  'cadenas inválidas': [
    { w: 'sin-arroba', aceptada: false, motivo: 'no tiene @' },
    { w: 'usuario@gmail.com', aceptada: false, motivo: 'dominio no institucional' },
    { w: 'a@@espoch.edu.ec', aceptada: false, motivo: 'dos @' },
  ],
  'casos límite': [
    { w: '', aceptada: false, motivo: 'vacía' },
    { w: '@espoch.edu.ec', aceptada: false, motivo: 'parte local vacía' },
  ],
});

describe('M₃ — casos que dependen de la gramática aprobada', () => {
  it.todo('cadenas válidas con el dominio exacto aprobado');
  it.todo('caracteres admitidos en la parte local (punto, guion bajo, dígitos…)');
  it.todo('dominio incompleto o con caracteres extra al final');
});
