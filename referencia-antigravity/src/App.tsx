import React from 'react';
import { AiNoticeFooter } from './ui/components/AiNoticeFooter';
import { AutomatonPanel } from './ui/components/AutomatonPanel';
import { Header } from './ui/components/Header';
import { ValidationForm } from './ui/components/ValidationForm';
import { useAutomatonValidation } from './ui/hooks/useAutomatonValidation';

export const App: React.FC = () => {
  const {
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
  } = useAutomatonValidation();

  return (
    <div className="app-shell">
      <Header />

      <main className="app-main">
        <ValidationForm
          values={values}
          selectedField={selectedField}
          onSelectField={setSelectedField}
          onChangeField={setFieldValue}
          onReset={resetForm}
          numericResult={numericResult}
          cedulaResult={cedulaResult}
          cedulaCheckDigit={cedulaCheckDigit}
          emailResult={emailResult}
          passwordResult={passwordResult}
          passwordDecoded={passwordComponents.decoded}
          passwordMatch={passwordMatch}
          allFormValid={allFormValid}
        />

        <AutomatonPanel
          selectedField={selectedField}
          onSelectField={setSelectedField}
          activeAutomaton={activeAutomaton}
          activeEvaluation={activeEvaluation}
          passwordComponents={passwordComponents}
        />
      </main>

      <AiNoticeFooter />
    </div>
  );
};

export default App;
