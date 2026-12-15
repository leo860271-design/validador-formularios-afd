import { useMemo, useState } from 'react';
import {
  cedulaAutomaton,
  decodePasswordProductState,
  emailAutomaton,
  numericAutomaton,
  passwordAutomaton,
  passwordDigitAutomaton,
  passwordLengthAutomaton,
  passwordUpperAutomaton,
  type FormFieldId,
} from '../../automata';
import { validateCedulaCheckDigit } from '../../complementary/cedulaCheckDigit';
import { validatePasswordMatch } from '../../complementary/passwordMatch';
import { evaluateDfa } from '../../core/dfa';

export interface FormValues {
  numeric: string;
  cedula: string;
  email: string;
  password: string;
  passwordConfirm: string;
}

const INITIAL_VALUES: FormValues = {
  numeric: '',
  cedula: '',
  email: '',
  password: '',
  passwordConfirm: '',
};

export function useAutomatonValidation() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [selectedField, setSelectedField] = useState<FormFieldId>('numeric');

  const setFieldValue = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
  };

  const resetForm = () => {
    setValues(INITIAL_VALUES);
  };

  const numericResult = useMemo(
    () => evaluateDfa(numericAutomaton, values.numeric),
    [values.numeric],
  );

  const cedulaResult = useMemo(
    () => evaluateDfa(cedulaAutomaton, values.cedula),
    [values.cedula],
  );

  const cedulaCheckDigit = useMemo(
    () => validateCedulaCheckDigit(values.cedula),
    [values.cedula],
  );

  const emailResult = useMemo(
    () => evaluateDfa(emailAutomaton, values.email),
    [values.email],
  );

  const passwordResult = useMemo(
    () => evaluateDfa(passwordAutomaton, values.password),
    [values.password],
  );

  const passwordComponents = useMemo(() => {
    const a1 = evaluateDfa(passwordLengthAutomaton, values.password);
    const a2 = evaluateDfa(passwordDigitAutomaton, values.password);
    const a3 = evaluateDfa(passwordUpperAutomaton, values.password);
    const decoded = decodePasswordProductState(passwordResult.finalState);
    return { a1, a2, a3, decoded };
  }, [values.password, passwordResult.finalState]);

  const passwordMatch = useMemo(
    () => validatePasswordMatch(values.password, values.passwordConfirm),
    [values.password, values.passwordConfirm],
  );

  const activeEvaluation = useMemo(() => {
    switch (selectedField) {
      case 'numeric':
        return numericResult;
      case 'cedula':
        return cedulaResult;
      case 'email':
        return emailResult;
      case 'password':
        return passwordResult;
    }
  }, [selectedField, numericResult, cedulaResult, emailResult, passwordResult]);

  const activeAutomaton = useMemo(() => {
    switch (selectedField) {
      case 'numeric':
        return numericAutomaton;
      case 'cedula':
        return cedulaAutomaton;
      case 'email':
        return emailAutomaton;
      case 'password':
        return passwordAutomaton;
    }
  }, [selectedField]);

  const allFormValid =
    numericResult.accepted &&
    cedulaResult.accepted &&
    emailResult.accepted &&
    passwordResult.accepted &&
    passwordMatch.isValid;

  return {
    values,
    setFieldValue,
    resetForm,
    selectedField,
    setSelectedField,
    numericResult,
    cedulaResult,
    cedulaCheckDigit,
    emailResult,
    passwordResult,
    passwordComponents,
    passwordMatch,
    activeAutomaton,
    activeEvaluation,
    allFormValid,
  };
}
