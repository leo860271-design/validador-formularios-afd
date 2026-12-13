# Proposiciones

> Responsable: Giordan Macas. Las demostraciones son producción del grupo (cap. 11 del instructivo).
> Este archivo contiene **enunciados, estructura y estrategia**; los pasos de cada demostración los
> escribe y verifica el equipo. Cada proposición tiene su prueba automatizada en `tests/propositions/`.
> Una prueba automatizada exhaustiva y acotada **respalda** la proposición, pero **no** la demuestra.

Definiciones que se usan (deben coincidir con el informe y con `src/core/dfa.ts`):

- δ*(q, ε) = q
- δ*(q, wa) = δ(δ*(q, w), a), para w ∈ Σ*, a ∈ Σ
- L(M) = { w ∈ Σ* : δ*(q₀, w) ∈ F }

---

## Proposición 1 (corrección de M₁): por inducción

**Enunciado (anteproyecto, sección 4.2):** L(M₁) = D⁺.

### Estructura sugerida

1. **Lema (invariante).** Para toda w ∈ Σ*, el estado δ*(q₀, w) queda determinado por la forma de w.
   Completar la tabla: un conjunto de cadenas por estado, de modo que los tres conjuntos **particionen** Σ*.

   | Estado | δ*(q₀, w) es este estado si y solo si w ∈ … |
   |---|---|
   | q₀ | _(completar)_ |
   | q₁ | _(completar)_ |
   | qₑ | _(completar)_ |

   Pregunta guía: ¿qué cadenas nunca salen de q₀? ¿Qué tiene que pasar para entrar en qₑ, y por qué ya no se sale?

2. **Demostración del lema por inducción sobre |w|.**
   - Caso base: |w| = 0, es decir, w = ε. Usar δ*(q₀, ε) = q₀ y verificar las tres filas.
   - Hipótesis inductiva: el lema vale para una w con |w| = k.
   - Paso inductivo: tomar wa con a ∈ Σ y separar en casos **según el estado δ*(q₀, w)** (tres casos)
     y **según la clase de a** (dígito u otro). Usar δ*(q₀, wa) = δ(δ*(q₀, w), a) y la Tabla 1.
     Son 3 × 2 = 6 subcasos; cada uno es una celda de la tabla.
3. **Conclusión.** Como F = {q₁}: w ∈ L(M₁) ⇔ δ*(q₀, w) = q₁ ⇔ (fila q₁ del lema) ⇔ w ∈ D⁺.

### Puntos que la docente suele revisar

- Que la inducción use **wa** (igual que la definición de δ*), no **aw**.
- Que se demuestren las dos inclusiones (o la equivalencia), no solo una.
- Que los conjuntos del lema sean disjuntos y cubran Σ*.
- Que la clase “otro” incluya **todo** símbolo que no sea dígito (δ total).

Prueba automatizada: `tests/propositions/prop1-correccion-M1.test.ts` (137 257 cadenas sobre un alfabeto reducido de 7 símbolos, |w| ≤ 6).

---

## Proposición 2 (cerradura bajo intersección mediante el autómata producto)

**Enunciado (anteproyecto, sección 4.2):** si L₁ = L(M₁) y L₂ = L(M₂) son regulares, entonces L₁ ∩ L₂ es regular.

### Estructura sugerida

1. **Construcción.** Definir M = (Q₁ × Q₂, Σ, δ, (q₀₁, q₀₂), F₁ × F₂) con
   δ((p, q), a) = (δ₁(p, a), δ₂(q, a)). Verificar que M es un AFD: Q₁ × Q₂ es finito
   (|Q₁|·|Q₂| estados) y δ es total porque δ₁ y δ₂ lo son.
2. **Lema.** Para toda w ∈ Σ* y todo (p, q): δ*((p, q), w) = (δ₁*(p, w), δ₂*(q, w)).
   Demostrarlo por inducción sobre |w| (caso base w = ε; paso con wa usando la definición de δ).
3. **Conclusión.** w ∈ L(M) ⇔ δ*((q₀₁, q₀₂), w) ∈ F₁ × F₂ ⇔ (por el lema) δ₁*(q₀₁, w) ∈ F₁ y
   δ₂*(q₀₂, w) ∈ F₂ ⇔ w ∈ L₁ ∩ L₂. Por tanto L₁ ∩ L₂ = L(M) es regular.
4. **Aplicación en el proyecto.** M₄ = (A₁ × A₂) × A₃. Explicar por qué aplicar dos veces la
   proposición da la intersección de los tres lenguajes y cuántos estados resultan.

### Ejemplo para el informe (pequeño, verificable a mano)

Usar los AFD de `tests/fixtures/juguete.ts` (“número par de a” y “termina en b”): construir la tabla del
producto (6 estados) y trazar `aab` (aceptada) y `ab` (rechazada).

Prueba automatizada: `tests/propositions/prop2-interseccion.test.ts` (todas las w ∈ {a, b, c}^{≤8} y,
cuando existan, los componentes reales de la contraseña).

---

## Proposición 3 (integración de la Unidad 5): **pendiente de elegir y de aprobación docente**

Requisito previo: citar una **fuente oficial** del algoritmo del dígito verificador de la cédula
ecuatoriana (Registro Civil u otra norma). No usar blogs como única fuente. Describir el algoritmo en
el informe a partir de esa fuente, en términos de ℤ₁₀ (congruencias módulo 10).

Notación sugerida: d₁…d₁₀ dígitos de la cédula, coeficientes cᵢ (según la fuente), una función
g(x) para los productos que superan 9 (según la fuente), y S = Σᵢ g(cᵢ·dᵢ) para i = 1…9.

### Opción A — detección de errores (propiedad aritmética)

**Enunciado candidato:** si se cambia un solo dígito dᵢ (1 ≤ i ≤ 10) por otro distinto, el número
resultante no satisface la condición del dígito verificador.

Estrategia:
1. Escribir la condición de validez como una congruencia módulo 10.
2. Observar que cambiar dᵢ por dᵢ′ modifica S solo en el término i (linealidad de la suma).
3. Mostrar que, para cada coeficiente posible, la función d ↦ g(cᵢ·d) mod 10 es **inyectiva** en
   {0, …, 9} (es decir, una biyección de ℤ₁₀). Basta construir su tabla de 10 valores.
4. Concluir que la diferencia de sumas no es ≡ 0 (mod 10).

Extensión opcional: analizar la transposición de dígitos adyacentes e identificar con precisión
qué pares **no** se detectan (si los hay), con su justificación.

Prueba automatizada sugerida: para cada posición y cada par (d, d′) con d ≠ d′ (10 × 9 casos por
posición), comprobar que la congruencia deja de cumplirse.

### Opción B — regularidad (une U5 con los autómatas)

**Enunciado candidato:** el lenguaje de las cadenas de 10 dígitos con dígito verificador correcto es
regular; lo reconoce un AFD cuyos estados son pares (posición i, suma parcial S mod 10) más un estado
de error.

Estrategia:
1. Definir Q = {0, …, 9} × ℤ₁₀ ∪ {q_fin, qₑ} (o equivalente), q₀ = (0, 0).
2. Definir δ((i, s), d) = (i + 1, (s + g(cᵢ₊₁·d)) mod 10) para i < 9, y la transición del décimo dígito.
3. Demostrar por inducción que δ*(q₀, d₁…dₖ) = (k, Σ_{i≤k} g(cᵢ·dᵢ) mod 10).
4. Concluir por la definición de F. Contar los estados y comentar que es mucho más pequeño que
   enumerar las 10⁹ cédulas válidas.

Observación: la opción B permite mostrar el dígito verificador en el mismo diagrama, pero aumenta
el número de estados (≈ 100); la opción A se mantiene como validación complementaria y es más
sencilla de explicar. **Decisión del equipo con la aprobación de la docente.**

Prueba automatizada: `tests/propositions/prop3-digito-verificador.test.ts` (en `todo` hasta la aprobación).
