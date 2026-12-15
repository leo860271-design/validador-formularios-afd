# Correspondencia entre los Modelos Matemáticos y el Software

Este documento describe dónde se implementa exactamente cada componente formal de $M = (Q, \Sigma, \delta, q_0, F)$ dentro del código fuente TypeScript.

| Concepto Matemático | Archivo | Símbolo / Implementación |
|---|---|---|
| Quíntupla $M = (Q, \Sigma, \delta, q_0, F)$ | `src/core/types.ts` | Interfaz genérica `DfaDefinition<S, C>` |
| Clasificación de caracteres $\Sigma$ (sin regex) | `src/core/alphabet.ts` | `isAsciiDigit`, `isAsciiUpper`, `classifyDigitChar`, `classifyEmailChar`, `classifyPasswordChar` |
| Soporte Unicode por puntos de código | `src/core/alphabet.ts` y `src/core/dfa.ts` | Iteración mediante `for (const ch of input)` y `splitUnicodeSymbols` |
| Verificación de totalidad de $\delta$ | `src/core/dfa.ts` | `validateDfaDefinition(dfa)` |
| Transición individual $\delta(q, a)$ | `src/core/dfa.ts` | `stepTransition(dfa, currentState, char)` |
| Transición extendida $\delta^*(q, w)$ | `src/core/dfa.ts` | `extendedTransition(dfa, startState, input)` |
| Pertenencia $w \in L(M)$ en $O(1)$ esp. | `src/core/dfa.ts` | `accepts(dfa, input)` |
| Evaluación con traza y primer error | `src/core/dfa.ts` | `evaluateDfa(dfa, input)` |
| Producto cartesiano $M_A \times M_B$ | `src/core/product.ts` | `buildProductDfa(dfaA, dfaB, options)` |
| Autómata $M_1$ ($D^+$) | `src/automata/numeric.ts` | `numericAutomaton` |
| Autómata $M_2$ ($D^{10}$) | `src/automata/cedula.ts` | `cedulaAutomaton` |
| Autómata $M_3$ (`@espoch.edu.ec`) | `src/automata/email.ts` | `emailAutomaton` |
| Autómatas $A_1, A_2, A_3$ y $M_4$ | `src/automata/password.ts` | `passwordLengthAutomaton`, `passwordDigitAutomaton`, `passwordUpperAutomaton`, `passwordAutomaton` |
| Dígito verificador Unidad 5 | `src/complementary/cedulaCheckDigit.ts` | `validateCedulaCheckDigit(input)` |
| Igualdad exacta de contraseña | `src/complementary/passwordMatch.ts` | `validatePasswordMatch(password, confirmation)` |
| Generación automática de diagramas | `src/visualization/toCytoscape.ts` | `buildCytoscapeElements(dfa, evaluation, options)` |

## Garantía de fuente única de verdad

La interfaz gráfica (`src/ui/components/StateDiagram.tsx` y `TransitionTable.tsx`) consume directamente las constantes `numericAutomaton`, `cedulaAutomaton`, `emailAutomaton` y `passwordAutomaton`. Ninguna vista define nodos ni transiciones paralelas fuera del motor matemático.
