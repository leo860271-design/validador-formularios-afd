import React, { useState } from 'react';
import type { FormFieldId } from '../../automata';
import type { DecodedPasswordProductState } from '../../automata/password';
import type { CedulaCheckDigitResult } from '../../complementary/cedulaCheckDigit';
import type { PasswordMatchResult } from '../../complementary/passwordMatch';
import type { DfaEvaluationResult } from '../../core/types';
import type { FormValues } from '../hooks/useAutomatonValidation';
import { CedulaExperimentalCard } from './CedulaExperimentalCard';
import { FieldStatusBadge } from './FieldStatusBadge';

interface ValidationFormProps {
  values: FormValues;
  selectedField: FormFieldId;
  onSelectField: (field: FormFieldId) => void;
  onChangeField: (field: keyof FormValues, value: string) => void;
  onReset: () => void;
  numericResult: DfaEvaluationResult;
  cedulaResult: DfaEvaluationResult;
  cedulaCheckDigit: CedulaCheckDigitResult;
  emailResult: DfaEvaluationResult;
  passwordResult: DfaEvaluationResult;
  passwordDecoded: DecodedPasswordProductState;
  passwordMatch: PasswordMatchResult;
  allFormValid: boolean;
}

export const ValidationForm: React.FC<ValidationFormProps> = ({
  values,
  selectedField,
  onSelectField,
  onChangeField,
  onReset,
  numericResult,
  cedulaResult,
  cedulaCheckDigit,
  emailResult,
  passwordResult,
  passwordDecoded,
  passwordMatch,
  allFormValid,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const renderEvaluationMessage = (res: DfaEvaluationResult) => {
    if (res.accepted) {
      return (
        <p className="field-feedback text-ok">
          Cadena aceptada en el estado final <code>{res.finalState}</code> ({res.symbolsCount}{' '}
          {res.symbolsCount === 1 ? 'símbolo' : 'símbolos'}).
        </p>
      );
    }
    if (res.firstError) {
      return (
        <p
          className={`field-feedback ${
            res.status === 'incomplete' ? 'text-warn' : 'text-error'
          }`}
        >
          {res.firstError.message}
        </p>
      );
    }
    return null;
  };

  return (
    <section className="panel form-panel" aria-label="Formulario de validación en tiempo real">
      <div className="panel-header-row">
        <div>
          <h2>Formulario de Validación</h2>
          <p className="panel-subtitle">
            Seleccione o escriba en un campo para inspeccionar su autómata y recorrido.
          </p>
        </div>
        <button type="button" className="btn-secondary" onClick={onReset}>
          Limpiar campos
        </button>
      </div>

      <form
        className="validation-form"
        onSubmit={(e) => e.preventDefault()}
        noValidate
      >
        {/* 1. Número (M1) */}
        <div
          className={`field-group ${selectedField === 'numeric' ? 'field-selected' : ''}`}
          onClick={() => onSelectField('numeric')}
        >
          <div className="field-label-row">
            <label htmlFor="input-numeric">1. Número entero positivo (M1)</label>
            <FieldStatusBadge status={numericResult.status} label={numericResult.statusLabel} />
          </div>
          <input
            id="input-numeric"
            type="text"
            inputMode="numeric"
            value={values.numeric}
            onFocus={() => onSelectField('numeric')}
            onChange={(e) => {
              onSelectField('numeric');
              onChangeField('numeric', e.target.value);
            }}
            placeholder="Ejemplo: 2026"
            autoComplete="off"
          />
          {renderEvaluationMessage(numericResult)}
          <div className="preset-row">
            <span>Ejemplos rápidos:</span>
            <button
              type="button"
              className="btn-preset"
              onClick={() => {
                onSelectField('numeric');
                onChangeField('numeric', '2026');
              }}
            >
              2026 (válido)
            </button>
            <button
              type="button"
              className="btn-preset"
              onClick={() => {
                onSelectField('numeric');
                onChangeField('numeric', '20a6');
              }}
            >
              20a6 (inválido)
            </button>
          </div>
        </div>

        {/* 2. Cédula (M2) */}
        <div
          className={`field-group ${selectedField === 'cedula' ? 'field-selected' : ''}`}
          onClick={() => onSelectField('cedula')}
        >
          <div className="field-label-row">
            <label htmlFor="input-cedula">2. Cédula — formato de 10 dígitos (M2)</label>
            <FieldStatusBadge status={cedulaResult.status} label={cedulaResult.statusLabel} />
          </div>
          <input
            id="input-cedula"
            type="text"
            inputMode="numeric"
            value={values.cedula}
            onFocus={() => onSelectField('cedula')}
            onChange={(e) => {
              onSelectField('cedula');
              onChangeField('cedula', e.target.value);
            }}
            placeholder="Ejemplo: 1710034065"
            autoComplete="off"
          />
          {renderEvaluationMessage(cedulaResult)}
          <div className="preset-row">
            <span>Ejemplos rápidos:</span>
            <button
              type="button"
              className="btn-preset"
              onClick={() => {
                onSelectField('cedula');
                onChangeField('cedula', '1710034065');
              }}
            >
              1710034065 (válido)
            </button>
            <button
              type="button"
              className="btn-preset"
              onClick={() => {
                onSelectField('cedula');
                onChangeField('cedula', '1710034069');
              }}
            >
              1710034069 (formato ok, dígito ≠)
            </button>
            <button
              type="button"
              className="btn-preset"
              onClick={() => {
                onSelectField('cedula');
                onChangeField('cedula', '17100A4065');
              }}
            >
              17100A4065 (inválido)
            </button>
          </div>
          <CedulaExperimentalCard result={cedulaCheckDigit} />
        </div>

        {/* 3. Correo institucional (M3) */}
        <div
          className={`field-group ${selectedField === 'email' ? 'field-selected' : ''}`}
          onClick={() => onSelectField('email')}
        >
          <div className="field-label-row">
            <label htmlFor="input-email">3. Correo institucional @espoch.edu.ec (M3)</label>
            <FieldStatusBadge status={emailResult.status} label={emailResult.statusLabel} />
          </div>
          <input
            id="input-email"
            type="text"
            value={values.email}
            onFocus={() => onSelectField('email')}
            onChange={(e) => {
              onSelectField('email');
              onChangeField('email', e.target.value);
            }}
            placeholder="Ejemplo: leo.concha@espoch.edu.ec"
            autoComplete="off"
          />
          {renderEvaluationMessage(emailResult)}
          <p className="field-hint">
            Nota académica: gramática simplificada para el dominio institucional exacto{' '}
            <code>@espoch.edu.ec</code>.
          </p>
          <div className="preset-row">
            <span>Ejemplos rápidos:</span>
            <button
              type="button"
              className="btn-preset"
              onClick={() => {
                onSelectField('email');
                onChangeField('email', 'leo.concha@espoch.edu.ec');
              }}
            >
              leo.concha@espoch.edu.ec
            </button>
            <button
              type="button"
              className="btn-preset"
              onClick={() => {
                onSelectField('email');
                onChangeField('email', 'leo@gmail.com');
              }}
            >
              leo@gmail.com (inválido)
            </button>
          </div>
        </div>

        {/* 4. Contraseña (M4 = A1 × A2 × A3) */}
        <div
          className={`field-group ${selectedField === 'password' ? 'field-selected' : ''}`}
          onClick={() => onSelectField('password')}
        >
          <div className="field-label-row">
            <label htmlFor="input-password">4. Contraseña (Producto M4 = A₁ × A₂ × A₃)</label>
            <FieldStatusBadge status={passwordResult.status} label={passwordResult.statusLabel} />
          </div>
          <div className="input-with-toggle">
            <input
              id="input-password"
              type={showPassword ? 'text' : 'password'}
              value={values.password}
              onFocus={() => onSelectField('password')}
              onChange={(e) => {
                onSelectField('password');
                onChangeField('password', e.target.value);
              }}
              placeholder="Ejemplo: Clave2026"
              autoComplete="new-password"
            />
            <button
              type="button"
              className="btn-secondary btn-compact"
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? 'Ocultar' : 'Mostrar'}
            </button>
          </div>
          {renderEvaluationMessage(passwordResult)}

          <ul className="conditions-list" aria-label="Condiciones del autómata producto M4">
            <li className={passwordDecoded.lengthSatisfied ? 'cond-ok' : 'cond-pending'}>
              A₁ (longitud ≥ 8): {passwordDecoded.lengthState} ({passwordDecoded.lengthCount}/8)
            </li>
            <li className={passwordDecoded.digitSatisfied ? 'cond-ok' : 'cond-pending'}>
              A₂ (al menos un dígito 0-9): {passwordDecoded.digitState}
            </li>
            <li className={passwordDecoded.upperSatisfied ? 'cond-ok' : 'cond-pending'}>
              A₃ (al menos una mayúscula A-Z): {passwordDecoded.upperState}
            </li>
          </ul>

          <div className="preset-row">
            <span>Ejemplos rápidos:</span>
            <button
              type="button"
              className="btn-preset"
              onClick={() => {
                onSelectField('password');
                onChangeField('password', 'Clave2026');
              }}
            >
              Clave2026 (válida)
            </button>
            <button
              type="button"
              className="btn-preset"
              onClick={() => {
                onSelectField('password');
                onChangeField('password', 'clave2026');
              }}
            >
              clave2026 (sin mayúscula)
            </button>
          </div>
        </div>

        {/* 5. Confirmación de contraseña (independiente del AFD) */}
        <div className="field-group">
          <div className="field-label-row">
            <label htmlFor="input-password-confirm">
              5. Confirmación de contraseña (igualdad exacta)
            </label>
            <FieldStatusBadge
              status={
                passwordMatch.isValid
                  ? 'accepted'
                  : passwordMatch.status === 'empty'
                    ? 'incomplete'
                    : 'rejected'
              }
              label={passwordMatch.statusLabel}
            />
          </div>
          <input
            id="input-password-confirm"
            type={showPassword ? 'text' : 'password'}
            value={values.passwordConfirm}
            onChange={(e) => onChangeField('passwordConfirm', e.target.value)}
            placeholder="Repita exactamente la contraseña"
            autoComplete="new-password"
          />
          <p
            className={`field-feedback ${
              passwordMatch.isValid
                ? 'text-ok'
                : passwordMatch.status === 'empty'
                  ? 'text-warn'
                  : 'text-error'
            }`}
          >
            {passwordMatch.message}
          </p>
        </div>
      </form>

      <div className={`overall-summary ${allFormValid ? 'overall-ok' : 'overall-pending'}`}>
        <strong>Resumen del formulario:</strong>{' '}
        {allFormValid
          ? 'Todos los campos cumplen con sus respectivos AFD y validaciones complementarias.'
          : 'Complete o corrija los campos pendientes según las reglas de cada AFD.'}
      </div>
    </section>
  );
};
