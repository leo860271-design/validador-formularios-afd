// Responsable: Cristian Cruz
// M₄ — contraseña. La longitud mínima y las clases exigidas las fija docs/modelo/M4-contrasena.md.
import { catalogo } from '../../src/integracion/nucleo';
import { probarAutomata } from '../helpers/casos';

probarAutomata('M₄ — contraseña', catalogo.M4_CONTRASENA, 'M4_CONTRASENA', {
  'cadenas inválidas': [
    { w: 'abc', aceptada: false, motivo: 'demasiado corta y sin dígito ni mayúscula' },
    { w: 'abcdefghijkl', aceptada: false, motivo: 'larga pero sin dígito ni mayúscula' },
  ],
  'casos límite': [{ w: '', aceptada: false, motivo: 'vacía' }],
  // Decisión del 13/12/2026 (issue #15): longitud ≥ 8, un dígito y una mayúscula A–Z.
  'según la decisión aprobada': [
    { w: 'Clave202', aceptada: true, motivo: 'exactamente 8 con dígito y mayúscula' },
    { w: 'Clave2026', aceptada: true, motivo: 'ejemplo de la interfaz' },
    { w: 'A1      ', aceptada: true, motivo: 'los espacios cuentan para la longitud' },
    { w: '1234567A', aceptada: true, motivo: 'el orden no importa' },
    { w: 'Clave20', aceptada: false, motivo: '7 caracteres' },
    { w: 'clave2026', aceptada: false, motivo: 'sin mayúscula' },
    { w: 'ClaveXYZW', aceptada: false, motivo: 'sin dígito' },
    { w: 'Ñandú2026', aceptada: false, motivo: 'Ñ no es mayúscula A–Z' },
  ],
});
