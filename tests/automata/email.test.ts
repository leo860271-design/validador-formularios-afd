// Responsable: Cristian Cruz
// M₃ — correo institucional. Solo casos que no dependen de la gramática simplificada pendiente.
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
  // Decisión del 13/12/2026 (issue #15): usuario (letra, luego letras, dígitos, '.' o '_') + «@espoch.edu.ec».
  'según la gramática aprobada': [
    { w: 'nombre.apellido@espoch.edu.ec', aceptada: true, motivo: 'punto en la parte local' },
    { w: 'a@espoch.edu.ec', aceptada: true, motivo: 'usuario de una letra' },
    { w: 'leo_c2026@espoch.edu.ec', aceptada: true, motivo: 'guion bajo y dígitos' },
    { w: 'Ana@espoch.edu.ec', aceptada: true, motivo: 'mayúsculas en la parte local' },
    { w: 'espoch@espoch.edu.ec', aceptada: true, motivo: 'letras del dominio en la parte local' },
    { w: '1abc@espoch.edu.ec', aceptada: false, motivo: 'empieza con dígito' },
    { w: '.abc@espoch.edu.ec', aceptada: false, motivo: 'empieza con punto' },
    { w: 'año@espoch.edu.ec', aceptada: false, motivo: 'ñ no es letra ASCII' },
    { w: 'a-b@espoch.edu.ec', aceptada: false, motivo: 'guion medio no admitido' },
    { w: 'a@espoch.edu.e', aceptada: false, motivo: 'dominio incompleto' },
    { w: 'a@espoch.edu', aceptada: false, motivo: 'dominio incompleto' },
    { w: 'a@espoch.edu.ecc', aceptada: false, motivo: 'carácter extra al final' },
    { w: 'a@ESPOCH.edu.ec', aceptada: false, motivo: 'dominio en mayúsculas' },
    { w: 'a@espoch.edu.ec ', aceptada: false, motivo: 'espacio final' },
  ],
});
