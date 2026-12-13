// Responsable: Cristian Cruz
// M₂ — cédula (formato). Solo se incluyen casos que no dependen de decisiones pendientes del modelo.
// PENDIENTE (Cristian + Giordan): agregar casos válidos y los de provincia cuando se apruebe
// docs/modelo/M2-cedula.md. Usar números sintéticos, nunca cédulas reales de personas.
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
  // Decisión del 13/12/2026 (issue #15): solo 10 dígitos; provincia y dígito verificador fuera del AFD.
  'según la decisión aprobada': [
    { w: '0102030405', aceptada: true, motivo: '10 dígitos (número sintético)' },
    { w: '1700000000', aceptada: true, motivo: '10 dígitos (número sintético)' },
    { w: '9912345678', aceptada: true, motivo: 'provincia 99: el AFD no valida la provincia (decisión)' },
    { w: '0000000000', aceptada: true, motivo: 'diez ceros: formato válido' },
    { w: '０１０２０３０４０５', aceptada: false, motivo: 'dígitos de ancho completo' },
  ],
});
