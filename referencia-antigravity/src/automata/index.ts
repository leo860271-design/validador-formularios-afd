import { numericAutomaton } from './numeric';
import { cedulaAutomaton } from './cedula';
import { emailAutomaton } from './email';
import {
  passwordAutomaton,
  passwordLengthAutomaton,
  passwordDigitAutomaton,
  passwordUpperAutomaton,
  decodePasswordProductState,
  type DecodedPasswordProductState,
} from './password';

export {
  numericAutomaton,
  cedulaAutomaton,
  emailAutomaton,
  passwordAutomaton,
  passwordLengthAutomaton,
  passwordDigitAutomaton,
  passwordUpperAutomaton,
  decodePasswordProductState,
  type DecodedPasswordProductState,
};

export type FormFieldId = 'numeric' | 'cedula' | 'email' | 'password';

export const FORM_AUTOMATA_LIST = [
  { fieldId: 'numeric' as const, dfa: numericAutomaton },
  { fieldId: 'cedula' as const, dfa: cedulaAutomaton },
  { fieldId: 'email' as const, dfa: emailAutomaton },
  { fieldId: 'password' as const, dfa: passwordAutomaton },
] as const;
