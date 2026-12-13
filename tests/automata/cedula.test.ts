// Responsable: Cristian Cruz
// M₂ — cédula (formato). Solo se incluyen casos que no dependen de decisiones pendientes del modelo.
// PENDIENTE (Cristian + Giordan): agregar casos válidos y los de provincia cuando se apruebe
// docs/modelo/M2-cedula.md. Usar números sintéticos, nunca cédulas reales de personas.
import { describe, it } from 'vitest';
import { catalogo } from '../../src/integracion/nucleo';
import { probarAutomata } from '../helpers/casos';

probarAutomata('M₂ — cédula', catalogo.M2_CEDULA, 'M2_CEDULA', {
  'cadenas inválidas': [
    { w: '12345678a0', aceptada: false, motivo: 'letra' },
    { w: '0102-030405', aceptada: false, motivo: 'guion' },
  ],
  'casos límite': [
    { w: '', aceptada: false, motivo: 'vacía' },
    { w: '010203040', aceptada: false, motivo: '9 dígitos' },
    { w: '01020304050', aceptada: false, motivo: '11 dígitos' },
    { w: ' 0102030405', aceptada: false, motivo: 'espacio inicial' },
  ],
});

describe('M₂ — casos que dependen del modelo aprobado', () => {
  it.todo('cadenas válidas de 10 dígitos (según la decisión sobre el código de provincia)');
  it.todo('código de provincia fuera de rango, si el AFD lo incluye');
});
