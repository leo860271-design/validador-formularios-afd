/**
 * Responsable: Anthony Vinueza
 * Configuración de los campos del formulario. Cada campo AFD apunta a un autómata del catálogo;
 * si todavía no existe, la interfaz lo muestra como pendiente.
 */
import type { AFD } from '../core/types';
import { catalogo } from '../integracion/nucleo';

export type IdCampo = 'numero' | 'cedula' | 'correo' | 'contrasena' | 'confirmacion';

export interface CampoAFD {
  readonly id: Exclude<IdCampo, 'confirmacion'>;
  readonly tipo: 'afd';
  readonly etiqueta: string;
  readonly ayuda: string;
  readonly ejemplo: string;
  readonly automata: AFD | undefined;
  /** Nombre del export esperado, para el mensaje de pendiente. */
  readonly exportacion: string;
  readonly inputType: 'text' | 'password' | 'email';
  readonly inputMode?: 'numeric' | 'email' | 'text';
}

export interface CampoComplementario {
  readonly id: 'confirmacion';
  readonly tipo: 'complementario';
  readonly etiqueta: string;
  readonly ayuda: string;
}

export type Campo = CampoAFD | CampoComplementario;

export const CAMPOS: readonly Campo[] = [
  {
    id: 'numero',
    tipo: 'afd',
    etiqueta: 'Número',
    ayuda: 'M₁: uno o más dígitos 0–9 (L = D⁺).',
    ejemplo: '2026',
    automata: catalogo.M1_NUMERICO,
    exportacion: 'M1_NUMERICO en src/automata',
    inputType: 'text',
    inputMode: 'numeric',
  },
  {
    id: 'cedula',
    tipo: 'afd',
    etiqueta: 'Cédula',
    ayuda: 'M₂: exactamente diez dígitos (no valida la provincia).',
    ejemplo: '0102030405',
    automata: catalogo.M2_CEDULA,
    exportacion: 'M2_CEDULA en src/automata',
    inputType: 'text',
    inputMode: 'numeric',
  },
  {
    id: 'correo',
    tipo: 'afd',
    etiqueta: 'Correo institucional',
    ayuda: 'M₃: usuario (empieza con letra; letras, dígitos, «.» o «_») seguido de @espoch.edu.ec.',
    ejemplo: 'nombre.apellido@espoch.edu.ec',
    automata: catalogo.M3_CORREO,
    exportacion: 'M3_CORREO en src/automata',
    inputType: 'text',
    inputMode: 'email',
  },
  {
    id: 'contrasena',
    tipo: 'afd',
    etiqueta: 'Contraseña',
    ayuda: 'M₄ = A₁ × A₂ × A₃: al menos 8 caracteres, un dígito y una mayúscula A–Z (autómata producto).',
    ejemplo: 'Clave2026',
    automata: catalogo.M4_CONTRASENA,
    exportacion: 'M4_CONTRASENA en src/automata',
    inputType: 'text',
  },
  {
    id: 'confirmacion',
    tipo: 'complementario',
    etiqueta: 'Confirmar contraseña',
    ayuda: 'Validación complementaria: compara dos campos, por eso no es un AFD sobre un solo campo.',
  },
];
