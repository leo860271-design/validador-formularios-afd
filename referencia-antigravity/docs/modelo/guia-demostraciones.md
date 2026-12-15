# Guía de Estudio para Demostraciones Matemáticas (Grupo 10)

Las pruebas automatizadas en Vitest (`tests/propositions/formalProperties.test.ts`) verifican propiedades empíricas sobre cientos de casos, pero **no sustituyen las demostraciones matemáticas formales** exigidas en la asignatura Matemática Discreta I.

A continuación se detalla la estructura recomendada para que el equipo desarrolle y redacte las demostraciones formales:

## 1. Demostración de corrección de $M_1$ ($L(M_1) = D^+$)

- **Objetivo:** Probar que $\delta_1^*(q_0, w) = q_1 \iff |w| \ge 1 \land \forall c \in w, c \in D$.
- **Estrategia (Inducción estructural o sobre longitud $n = |w|$):**
  - *Caso base $n = 0$ ($w = \varepsilon$):* $\delta_1^*(q_0, \varepsilon) = q_0 \notin F_1$, consistente con $|\varepsilon| = 0$.
  - *Caso base $n = 1$ ($w = a$):* si $a \in D$, $\delta_1(q_0, a) = q_1 \in F_1$; si $a \notin D$, $\delta_1(q_0, a) = q_e \notin F_1$.
  - *Paso inductivo:* demostrar previamente dos lemas auxiliares:
    1. Para todo $w \in \Sigma^*$, $\delta_1^*(q_e, w) = q_e$ (invariancia del sumidero).
    2. Para todo $w \in D^+$, $\delta_1^*(q_0, w) = q_1$; y si $w$ contiene algún símbolo $a \notin D$, entonces $\delta_1^*(q_0, w) = q_e$.

## 2. Demostración de corrección de $M_2$ ($L(M_2) = D^{10}$)

- **Objetivo:** Probar por inducción sobre $k = |w|$ ($0 \le k \le 10$) que si $w \in D^k$, entonces $\delta_2^*(q_0, w) = q_k$, y si $|w| > 10$ o existe un símbolo fuera de $D$, entonces $\delta_2^*(q_0, w) = q_e$.
- **Conclusión:** $\delta_2^*(q_0, w) \in F_2 = \{q_{10}\} \iff w \in D^{10}$.

## 3. Demostración del Teorema del Producto Cartesiano ($M_4 = A_1 \times A_2 \times A_3$)

- **Lema central (Inducción sobre $|w|$):**
  Para dos AFD $A = (Q_A, \Sigma, \delta_A, q_{0A}, F_A)$ y $B = (Q_B, \Sigma, \delta_B, q_{0B}, F_B)$, probar por inducción sobre $n = |w|$ que:
  $$\delta_{A \times B}^*((q_A, q_B), w) = (\delta_A^*(q_A, w), \delta_B^*(q_B, w))$$
  - *Base ($w = \varepsilon$):* ambos lados valen $(q_A, q_B)$.
  - *Paso ($w = u a$):* usar la hipótesis inductiva sobre $u$ y la definición de $\delta_{A \times B}$.
- **Corolario:** $( \delta_A^*(q_{0A}, w), \delta_B^*(q_{0B}, w) ) \in F_A \times F_B \iff w \in L(A) \cap L(B)$.
- Aplicando asociatividad de la intersección de conjuntos, se obtiene $L(M_4) = L(A_1) \cap L(A_2) \cap L(A_3)$.

## 4. Demostración de unicidad del dígito verificador (Unidad 5)

- Sea $S \in \mathbb{Z}_{\ge 0}$ la suma ajustada de los primeros 9 dígitos.
- Por el algoritmo de la división en $\mathbb{Z}$ entre $10$, existe un único residuo $r = S \bmod 10 \in \{0, 1, \dots, 9\}$.
- Definiendo $d_9^* = (10 - r) \bmod 10 \in \{0, \dots, 9\}$, se cumple que $S + d_9^* \equiv 0 \pmod{10}$, y cualquier otro $d \in \{0, \dots, 9\}$ con $d \neq d_9^*$ satisface $S + d \not\equiv 0 \pmod{10}$.
- Por tanto, existe **un único** dígito verificador válido para cada prefijo de 9 dígitos.
