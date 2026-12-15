# Definiciones Formales de los Autómatas Finitos Deterministas

> **Procedencia:** Documentación técnica de referencia generada con asistencia de IA para estudio y verificación del Grupo 10 (ESPOCH — Matemática Discreta I, PAO 3). No sustituye las demostraciones matemáticas manuscritas o formales del equipo.

Cada validador se modela como una quíntupla $M = (Q, \Sigma, \delta, q_0, F)$ con función de transición **total** ($\delta: Q \times \Sigma \to Q$).

---

## 1. $M_1$: Validador Numérico ($D^+$)

- **$Q$:** $\{q_0, q_1, q_e\}$
- **$\Sigma$:** $\{\text{DIGIT} \ (0..9),\ \text{OTHER} \ (\text{cualquier otro símbolo Unicode})\}$
- **$q_0$:** $q_0$
- **$F$:** $\{q_1\}$
- **Lenguaje:** $L(M_1) = \{ w \in \{0..9\}^+ \} = D^+$

### Tabla de transición $\delta_1$

| Estado | `0..9` (`DIGIT`) | `otro` (`OTHER`) |
|---|---|---|
| $\to q_0$ | $q_1$ | $q_e$ |
| $* q_1$ | $q_1$ | $q_e$ |
| $\perp q_e$ | $q_e$ | $q_e$ |

---

## 2. $M_2$: Validador de Formato de Cédula ($D^{10}$)

- **$Q$:** $\{q_0, q_1, q_2, q_3, q_4, q_5, q_6, q_7, q_8, q_9, q_{10}, q_e\}$
- **$\Sigma$:** $\{\text{DIGIT},\ \text{OTHER}\}$
- **$q_0$:** $q_0$
- **$F$:** $\{q_{10}\}$
- **Lenguaje:** $L(M_2) = \{ w \in \{0..9\}^* \mid |w| = 10 \} = D^{10}$

### Tabla de transición $\delta_2$

| Estado | `0..9` (`DIGIT`) | `otro` (`OTHER`) |
|---|---|---|
| $\to q_0$ | $q_1$ | $q_e$ |
| $q_i \ (1 \le i \le 9)$ | $q_{i+1}$ | $q_e$ |
| $* q_{10}$ | $q_e$ | $q_e$ |
| $\perp q_e$ | $q_e$ | $q_e$ |

> **Nota de alcance:** $M_2$ valida exclusivamente la longitud y naturaleza numérica (10 dígitos ASCII). No valida la existencia real de la persona ni el dígito verificador modular.

---

## 3. $M_3$: Validador de Correo Institucional (`@espoch.edu.ec`)

- **$Q$:** $\{q_0, q_1, q_2, \dots, q_{15}, q_e\}$ (17 estados)
- **$\Sigma$:** $\{e, s, p, o, c, h, d, u, L_{\text{otra}}, \text{DIGIT}, \text{DOT}, \text{UNDERSCORE}, \text{AT}, \text{OTHER}\}$ (14 clases disjuntas)
- **$q_0$:** $q_0$
- **$F$:** $\{q_{15}\}$
- **Lenguaje (gramática académica simplificada):**
  $$L(M_3) = \{ u\texttt{@espoch.edu.ec} \mid u \in L \cdot (L \cup D \cup \{\texttt{.}, \texttt{\_}\})^* \}$$

### Resumen de transiciones $\delta_3$

| Estado | Significado | Transición válida | Cualquier otra clase |
|---|---|---|---|
| $\to q_0$ | Inicio | Cualquier letra ASCII $\to q_1$ | $q_e$ |
| $q_1$ | Usuario válido | Letra, `0..9`, `.`, `_` $\to q_1$; `@` $\to q_2$ | $q_e$ |
| $q_2$ | Vio `@` | `e` $\to q_3$ | $q_e$ |
| $q_3$ | Vio `@e` | `s` $\to q_4$ | $q_e$ |
| $q_4$ | Vio `@es` | `p` $\to q_5$ | $q_e$ |
| $q_5$ | Vio `@esp` | `o` $\to q_6$ | $q_e$ |
| $q_6$ | Vio `@espo` | `c` $\to q_7$ | $q_e$ |
| $q_7$ | Vio `@espoc` | `h` $\to q_8$ | $q_e$ |
| $q_8$ | Vio `@espoch` | `.` $\to q_9$ | $q_e$ |
| $q_9$ | Vio `@espoch.` | `e` $\to q_{10}$ | $q_e$ |
| $q_{10}$ | Vio `@espoch.e` | `d` $\to q_{11}$ | $q_e$ |
| $q_{11}$ | Vio `@espoch.ed` | `u` $\to q_{12}$ | $q_e$ |
| $q_{12}$ | Vio `@espoch.edu` | `.` $\to q_{13}$ | $q_e$ |
| $q_{13}$ | Vio `@espoch.edu.` | `e` $\to q_{14}$ | $q_e$ |
| $q_{14}$ | Vio `@espoch.edu.e` | `c` $\to q_{15}$ | $q_e$ |
| $* q_{15}$ | `@espoch.edu.ec` completo | — | $q_e$ |
| $\perp q_e$ | Sumidero | — | $q_e$ |

---

## 4. $M_4 = A_1 \times A_2 \times A_3$: Validador de Contraseña

Alfabeto común: $\Sigma_4 = \{\text{DIGIT} \ (0..9),\ \text{UPPER} \ (A..Z),\ \text{OTHER}\}$.

1. **$A_1$ (longitud $\ge 8$):** $Q_1 = \{L_0, \dots, L_8\}$, $F_1 = \{L_8\}$, avanza $L_i \to L_{i+1}$ para todo $\sigma \in \Sigma_4$ ($i < 8$) y $L_8 \to L_8$.
2. **$A_2$ (al menos 1 dígito):** $Q_2 = \{D_0, D_1\}$, $F_2 = \{D_1\}$, $D_0 \xrightarrow{\text{DIGIT}} D_1$, resto permanece.
3. **$A_3$ (al menos 1 mayúscula):** $Q_3 = \{U_0, U_1\}$, $F_3 = \{U_1\}$, $U_0 \xrightarrow{\text{UPPER}} U_1$, resto permanece.

El producto cartesiano $M_4 = (Q_1 \times Q_2 \times Q_3, \Sigma_4, \delta, (L_0, D_0, U_0), \{(L_8, D_1, U_1)\})$ tiene $9 \times 2 \times 2 = 36$ estados totales y $108$ transiciones explícitas.

---

## 5. Extensión Experimental (Unidad 5: Aritmética Modular)

Separada de $M_2$, la verificación del dígito verificador ecuatoriano para persona natural ($d_2 < 6$, provincia $01..24$) emplea coeficientes alternados $c = (2,1,2,1,2,1,2,1,2)$:

$$v_i = \begin{cases} d_i \cdot c_i & \text{si } d_i \cdot c_i < 10 \\ d_i \cdot c_i - 9 & \text{si } d_i \cdot c_i \ge 10 \end{cases}, \qquad S = \sum_{i=0}^{8} v_i$$

$$\text{Dígito verificador esperado} = (10 - (S \bmod 10)) \bmod 10$$

Estado académico: **propuesta experimental pendiente de aprobación docente**.
