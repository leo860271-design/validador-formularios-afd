// Responsable: Cristian Cruz
// M₁ — L(M₁) = D⁺ (anteproyecto, sección 4.1). Los casos se activan cuando existan M1_NUMERICO y ejecutar.
import { catalogo } from '../../src/integracion/nucleo';
import { probarAutomata } from '../helpers/casos';

probarAutomata('M₁ — campo numérico', catalogo.M1_NUMERICO, 'M1_NUMERICO', {
  'cadenas válidas': [
    { w: '2026', aceptada: true, motivo: 'ejemplo del anteproyecto' },
    { w: '0', aceptada: true, motivo: 'un solo dígito' },
    { w: '007', aceptada: true, motivo: 'ceros a la izquierda: D⁺ no los prohíbe' },
  ],
  'cadenas inválidas': [
    { w: '20a6', aceptada: false, motivo: 'letra intermedia' },
    { w: '-5', aceptada: false, motivo: 'signo no pertenece a D' },
    { w: '3.14', aceptada: false, motivo: 'punto decimal' },
  ],
  'casos límite': [
    { w: '', aceptada: false, motivo: 'ε ∉ D⁺' },
    { w: ' 12', aceptada: false, motivo: 'espacio inicial' },
    { w: '12 ', aceptada: false, motivo: 'espacio final' },
    { w: '١٢', aceptada: false, motivo: 'dígitos arábigo-índicos no están en D' },
    { w: '１２', aceptada: false, motivo: 'dígitos de ancho completo no están en D' },
    { w: '9'.repeat(10000), aceptada: true, motivo: 'cadena muy larga (n = 10 000)' },
  ],
});
