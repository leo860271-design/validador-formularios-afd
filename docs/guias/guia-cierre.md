# Guía de cierre: lo único que falta para poder entregar

> Fecha: 13 de diciembre de 2026 · Estado de partida: `main` en `ffe577b`, con 21 pruebas aprobadas,
> 53 omitidas, 14 `todo` y 0 líneas de núcleo.
> Esta guía reúne en un solo lugar **qué falta, en qué orden, en qué archivo, con qué contrato y cómo
> se comprueba**. No incluye código del núcleo ni demostraciones: son trabajo del equipo
> (instructivo, cap. 11). Se elaboró con asistencia de IA (Anexo B).
> Material de detalle: pseudocódigo orientativo en [`tareas-nucleo.md`](tareas-nucleo.md); tablas de
> contrato en [`contratos-nucleo.md`](contratos-nucleo.md); estrategias de las demostraciones en
> [`../modelo/proposiciones.md`](../modelo/proposiciones.md).

---

## 1. Qué impide entregar (en una tabla)

| # | Bloqueo | Archivo(s) | Responsable | Bloquea a |
|---|---|---|---|---|
| B1 | Motor del AFD inexistente | `src/core/dfa.ts`, `src/core/alphabet.ts` | Matthew | todo lo demás |
| B2 | M₁ sin código | `src/automata/numeric.ts`, `src/automata/index.ts` | Matthew (tabla: Giordan) | Proposición 1, figura de la interfaz |
| B3 | Decisiones de modelado de M₂–M₄ sin tomar ([#15](https://github.com/leo860271-design/validador-formularios-afd/issues/15)) | `docs/modelo/M2`, `M3`, `M4` | Giordan | B5, B6, B7 y 8 pruebas `todo` |
| B4 | Producto y confirmación sin código | `src/core/product.ts`, `src/complementary/passwordMatch.ts` | Matthew | M₄, Proposición 2 |
| B5–B7 | M₂, M₃, M₄ sin código | `src/automata/cedula.ts`, `email.ts`, `password.ts` | Matthew (tablas: Giordan) | cobertura, resultados |
| B8 | Demostraciones sin redactar | `docs/modelo/proposiciones.md` → informe §3.3 | Giordan | informe, artículo, defensa |
| B9 | Proposición 3 / U5 sin aprobación ([#14](https://github.com/leo860271-design/validador-formularios-afd/issues/14)) | `src/complementary/cedulaCheckDigit.ts` | Leo (consulta), Giordan | 5 pruebas `todo` |
| B10 | 14 pruebas `todo` sin escribir y cobertura real desconocida | `tests/**` | Cristian | resultados del informe |
| B11 | Ningún commit de 5 de los 6 integrantes | — | todos | observación 3 del acta |

**Regla para B11:** cada integrante sube su parte **desde su propia cuenta**, en su rama y con PR.
No pidan a otra persona (ni a la IA) que haga los commits por ustedes: el historial es evidencia.

---

## 2. Prioridades y dependencias

```
                ┌──────────── P0: B1 dfa.ts ────────────┐
                │                                       │
         P1: B2 M₁ + index.ts                  P2: B4 product.ts, passwordMatch.ts
                │                                       │
                │      P1 (en paralelo): B3 decisiones M₂–M₄, B9 consulta docente
                │                                       │
                └────────► P3: B5 M₂ · B6 M₃ · B7 M₄ (= producto de componentes)
                                        │
                           P4: B10 pruebas todo + cobertura ≥ 70 %
                                        │
                           P5: resultados reales → informe, artículo, presentación

     Desde el día 1, sin esperar código: B8 demostraciones (Giordan), B3 y B9 (Leo y Giordan)
```

| Prioridad | Tarea | Puede empezar | Termina cuando |
|---|---|---|---|
| **P0** | B1 motor | ya | `tests/core/dfa.test.ts`: 10 aprobadas |
| **P1** | B2 M₁ | tras P0 (la tabla ya está en el anteproyecto) | 17 pruebas más aprobadas (ver §4) |
| **P1** | B3 decisiones, B9 consulta | ya | quedan escritas en `docs/modelo/M2`–`M4` y en el issue |
| **P1** | B8 demostraciones 1 y 2 | ya | lista de revisión del §6 completa |
| **P2** | B4 producto y confirmación | tras P0 | 8 pruebas más aprobadas |
| **P3** | B5, B6, B7 | tras P0 + B3 (M₄ también tras el producto) | 17 pruebas más aprobadas |
| **P4** | B10 | por autómata, en cuanto exista | `npm test` con 0 omitidas, 0 `todo`, cobertura ≥ 70 % |
| **P5** | Documentos | tras P4 | ver §8 |

Si B9 no se aprueba a tiempo: **no implementen el dígito verificador**. Dejen las pruebas de U5 como
`todo`, declárenlo en el informe como alcance excluido y quiten la Proposición 3 de la presentación.
Es preferible a presentar algo no aprobado.

---

## 3. Contratos exactos (lo que tiene que exportar cada archivo)

Los tipos ya están en `src/core/types.ts`; no los cambien. Si una firma no coincide, `npm run typecheck`
falla en `src/integracion/nucleo.ts`: esa es la señal de que el contrato no se cumple.

| Archivo | Exportación (nombre exacto) | Firma / tipo | Regla que verifican las pruebas |
|---|---|---|---|
| `src/core/dfa.ts` | `delta` | `(m, q, simbolo) => E` | `m.delta[q][m.clasificar(simbolo)]` |
| | `deltaEstrella` | `(m, q, w) => E` | δ*(q, ε) = q; δ*(q, wa) = δ(δ*(q, w), a) |
| | `acepta` | `(m, w) => boolean` | `m.aceptacion.includes(deltaEstrella(m, m.inicial, w))` |
| | `ejecutar` | `(m, w) => Recorrido` | `pasos.length` = nº de caracteres Unicode; `estados.length` = pasos + 1; `posicionError` = índice del primer paso que **entra** a `m.error` |
| `src/core/alphabet.ts` | predicados libres (`esDigito`, …) | `(s: string) => boolean` | sin expresiones regulares; `'١'`, `'０'` no son dígitos |
| `src/core/product.ts` | `producto` | `(m1: AFD, m2: AFD, nombre?) => AFD` | F = F₁ × F₂; quíntupla bien formada |
| `src/automata/numeric.ts` | `M1_NUMERICO` | `AFD<'q0' \| 'q1' \| 'qe', 'digito' \| 'otro'>` | nombres de estado `q0`, `q1`, `qe` y `error: 'qe'` (los usa `tests/ejemplo-anteproyecto.test.ts`) |
| `src/automata/cedula.ts` | `M2_CEDULA` | `AFD<…>` | según `docs/modelo/M2-cedula.md` |
| `src/automata/email.ts` | `M3_CORREO` | `AFD<…>` | según `docs/modelo/M3-correo.md` |
| `src/automata/password.ts` | `M4_CONTRASENA`, `COMPONENTES_CONTRASENA` | `AFD`, `readonly AFD[]` | M₄ acepta ⇔ todos los componentes aceptan |
| `src/automata/index.ts` | reexporta `M1_NUMERICO`, `M2_CEDULA`, `M3_CORREO`, `M4_CONTRASENA` | `export { … } from './…'` | sin esto la interfaz y las pruebas **no ven** el AFD |
| `src/complementary/passwordMatch.ts` | `contrasenasCoinciden` | `(a, b) => boolean` | distingue mayúsculas y espacios |
| `src/complementary/cedulaCheckDigit.ts` | `verificarDigitoCedula` | `(cedula) => { valido, esperado?, detalle }` | **solo tras aprobación (B9)** |

Toda `AFD` debe cumplir lo que revisa `tests/helpers/quintupla.ts`: sin estados ni clases repetidas,
q₀ ∈ Q, F ⊆ Q, δ total (una celda por estado y clase) y, si declara `error`, que sea sumidero y no
esté en F. El clasificador tiene que ser **total**: cualquier carácter (ñ, tilde, emoji, espacio)
devuelve alguna clase de `m.clases`.

Restricciones que comprueba la CI en `src/core`, `src/automata` y `src/complementary`:
prohibidos `RegExp`, `.match(`, `.matchAll(` y `/…/.test(`. Tampoco se permiten librerías de autómatas.

---

## 4. Paso a paso, con la comprobación de cada paso

Antes de empezar, una vez:

```bash
git checkout main
git pull
npm ci
```

Cada tarea se hace en una rama propia:

```bash
git checkout -b feature/<tarea>
```

Para probar **un solo archivo** sin que el umbral de cobertura corte la ejecución:

```bash
npx vitest run tests/core/dfa.test.ts
```

### P0 · Motor (`src/core/dfa.ts`, `src/core/alphabet.ts`) — Matthew

1. Escribir `delta`, `deltaEstrella`, `acepta` y `ejecutar` siguiendo el pseudocódigo de
   `tareas-nucleo.md` §1. Recorrer la cadena con `for (const a of w)`, nunca con `w[i]`.
2. Escribir en `alphabet.ts` solo los predicados que de verdad usen los AFD. Una función que nadie
   llama baja la cobertura de funciones.
3. Comprobar:
   ```bash
   npm run typecheck
   npx vitest run tests/core/dfa.test.ts
   ```
   Esperado: **10 passed**. Estas pruebas usan dos AFD de juguete (`tests/fixtures/juguete.ts`), así que
   no dependen de ninguna tabla del proyecto.
4. Añadir al menos una prueba propia en `tests/core/dfa.test.ts`: una traza calculada a mano.

### P1 · M₁ (`src/automata/numeric.ts` + `index.ts`) — Matthew, tabla de Giordan

1. Giordan transcribe la Tabla 1 del anteproyecto en `docs/modelo/M1-numerico.md` y la firma en la sección 6.
2. Matthew la copia celda por celda en `M1_NUMERICO` (estados `q0`, `q1`, `qe`; clases `digito`, `otro`;
   `error: 'qe'`) y agrega `export { M1_NUMERICO } from './numeric';` en `index.ts`.
3. Comprobar:
   ```bash
   npx vitest run tests/ejemplo-anteproyecto.test.ts tests/automata/numeric.test.ts tests/propositions/prop1-correccion-M1.test.ts
   ```
   Esperado: **17 passed** (3 + 13 + 1).
4. Comprobar en el navegador: `npm run dev`, escribir `2026` y `20a6` en «Número» y ver el
   diagrama, el recorrido y el mensaje de error en la posición 3.

### P2 · Producto y confirmación — Matthew

1. `producto` según `tareas-nucleo.md` §3. Decidir (y anotar en `docs/modelo/M4-contrasena.md`) si se
   construyen todos los pares o solo los alcanzables.
2. `contrasenasCoinciden` con comparación exacta. Decidir qué pasa con la confirmación vacía y
   convertir ese `it.todo` en prueba.
3. Comprobar:
   ```bash
   npx vitest run tests/core/product.test.ts tests/propositions/prop2-interseccion.test.ts tests/complementary/passwordMatch.test.ts
   ```
   Esperado: **8 passed** (4 + 2 + 2). La prueba de la Proposición 2 sobre M₄ sigue omitida hasta P3.

### P3 · M₂, M₃, M₄ — Giordan (modelo), luego Matthew (código)

Para cada autómata, en este orden:

1. Giordan cierra las decisiones de #15 y completa el archivo del modelo (secciones 1–5): lenguaje,
   quíntupla, clases, tabla δ total y **tres trazas calculadas a mano**. Lo revisa Matthew y firma la sección 6.
2. Matthew transcribe la tabla aprobada y la reexporta en `index.ts`.
3. Cristian convierte en pruebas reales los `it.todo` del archivo de pruebas y copia las trazas a mano
   como casos que comparan `r.estados`. Para la cédula solo usar **números sintéticos**, nunca cédulas reales.
4. Comprobar:

   | Autómata | Comando | Esperado antes de los `todo` |
   |---|---|---|
   | M₂ | `npx vitest run tests/automata/cedula.test.ts` | 7 passed + 2 todo |
   | M₃ | `npx vitest run tests/automata/email.test.ts` | 6 passed + 3 todo |
   | M₄ | `npx vitest run tests/automata/password.test.ts tests/propositions/prop2-interseccion.test.ts` | 4 + 3 passed + 3 todo |

   Para M₄: `COMPONENTES_CONTRASENA` es el arreglo de los AFD componentes (A₁, A₂, A₃) y
   por ejemplo, `M4_CONTRASENA = producto(producto(A₁, A₂), A₃)`. La prueba de la Proposición 2 sobre M₄ compara
   ambos para todas las cadenas cortas.

   Si el producto completo genera un diagrama ilegible, usen la versión de pares alcanzables y
   descríbanla en el informe. No oculten estados para que «se vea mejor».

### P4 · Pruebas y cobertura — Cristian

1. Los 14 `todo` que hay hoy, por archivo:

   | Archivo | `todo` | Depende de |
   |---|---|---|
   | `tests/automata/cedula.test.ts` | 2 | #15 |
   | `tests/automata/email.test.ts` | 3 | #15 |
   | `tests/automata/password.test.ts` | 3 | #15 |
   | `tests/complementary/passwordMatch.test.ts` | 1 | decisión de P2 |
   | `tests/complementary/cedulaCheckDigit.test.ts` | 3 | #14 |
   | `tests/propositions/prop3-digito-verificador.test.ts` | 2 | #14 |

2. Ejecución completa, la misma de la CI:
   ```bash
   npm run typecheck
   npm test
   npm run build
   ```
   Esperado al final: **0 failed, 0 skipped**; `todo` solo en los archivos de U5, si no se aprobó; y la
   tabla «Coverage summary» con las cuatro cifras ≥ 70 %.
3. Si la cobertura no llega: abrir `coverage/index.html` y escribir pruebas para las líneas en rojo.
   **No** se cambian `coverage.include` ni los umbrales de `vite.config.ts`.

---

## 5. Criterios de aceptación (lista única de cierre)

### Núcleo y autómatas
- [ ] `npm run typecheck` sin errores; la CI del PR en verde.
- [ ] Sin expresiones regulares ni librerías de autómatas en el núcleo.
- [ ] Cada tabla `delta` coincide celda por celda con la tabla firmada en `docs/modelo/M*.md`.
- [ ] Cada `M*.md` tiene tres trazas a mano, y las tres están como pruebas.
- [ ] La interfaz muestra los cuatro campos con diagrama, sin el aviso «pendiente» (salvo U5 si no se aprobó).
- [ ] Comentario de complejidad en `dfa.ts`: tiempo Θ(n); memoria O(1) para `acepta` y Θ(n) para `ejecutar`.
- [ ] Cada integrante puede explicar en la defensa el código de su parte.

### Pruebas
- [ ] `npm test`: 0 fallidas y 0 omitidas; ningún `todo` fuera de U5.
- [ ] Cobertura ≥ 70 % en líneas, funciones, ramas y sentencias, sin tocar la configuración.
- [ ] `npm run medir` ejecutado. Las columnas del AFD ya no dicen «pendiente».

---

## 6. Demostraciones — Giordan (redacción propia)

Las pruebas automatizadas **solo comprueban casos finitos**: no sustituyen las demostraciones.
Las estrategias están en `docs/modelo/proposiciones.md`; aquí solo está la lista con la que la
demostración se da por terminada.

**Proposición 1 (L(M₁) = D⁺, por inducción):**
- [ ] El lema asigna a cada estado (q₀, q₁, qₑ) un conjunto de cadenas, y los tres conjuntos particionan Σ*.
- [ ] El caso base es w = ε.
- [ ] El paso inductivo usa **wa** (como la definición de δ*) y cubre los 3 × 2 = 6 subcasos (estado × clase de a).
- [ ] La conclusión usa F = {q₁} y demuestra la equivalencia completa (las dos inclusiones).

**Proposición 2 (L(M₁ × M₂) = L(M₁) ∩ L(M₂)):**
- [ ] El lema δ*((p, q), w) = (δ₁*(p, w), δ₂*(q, w)) está demostrado por inducción sobre |w|.
- [ ] Se justifica que F = F₁ × F₂ (y por qué F₁ × Q₂ ∪ Q₁ × F₂ daría la unión).
- [ ] Hay un ejemplo pequeño verificado a mano (el de `proposiciones.md` §2 o uno propio).

**Proposición 3:** solo después de la respuesta de la docente en #14 y con una fuente oficial citada.

Para cada demostración, otro integrante (no el autor) la revisa y lo registra en el Anexo B o en el PR.

---

## 7. Cómo entregarme el código para depurarlo e integrarlo

Cuando un integrante termine una tarea:

1. Hace commit desde su cuenta, sube la rama (`git push -u origin feature/<tarea>`) y abre un PR hacia `main`.
2. Me pasa el número del PR. Yo hago lo siguiente, **sin reescribir el algoritmo**:
   - Ejecuto la CI local (tipos, prohibición de expresiones regulares, pruebas, cobertura y compilación) y
     reporto los fallos con la prueba y la línea exactas.
   - Señalo errores concretos en comentarios del PR, por ejemplo una celda de δ distinta de la tabla firmada,
     un clasificador no total o `w[i]` en lugar de puntos de código. La corrección la hace el autor.
   - Compruebo en el navegador que el campo se conecta solo a la interfaz. Si la interfaz necesita un ajuste,
     ese cambio sí lo puedo hacer yo, porque la interfaz no es núcleo.
3. Cuando `main` tenga el núcleo completo, actualizo con los **resultados reales**:
   - `ESTADO-ENTREGA.md`;
   - `docs/final/fuentes/datos.cjs` (pruebas, cobertura, tiempos y commits), y vuelvo a generar los
     documentos **solo si todavía no los editaron a mano**; si ya los editaron, les paso las cifras para que las copien;
   - las capturas de la interfaz y la tabla de `npm run medir`.

Lo que **no** haré: escribir el núcleo, las tablas δ, las demostraciones, el texto del informe,
la coevaluación ni las firmas.

---

## 8. Después del código: cerrar los documentos

Dónde va cada resultado real:

| Resultado | Dónde va |
|---|---|
| Salida de `npm test` (pruebas y cobertura) | Informe §5, Tabla 5.1; artículo, Tabla II; presentación, diapositiva «Pruebas automatizadas» |
| Tabla de `npm run medir` | Informe §6.1; presentación, diapositiva «Algoritmo de aceptación» |
| Diagramas PNG («Descargar PNG» en la app) | Informe §3.2; artículo §III; presentación, diapositiva «Los cuatro autómatas» |
| `git shortlog -sn --no-merges main` | Informe, Tabla 6.2; presentación, diapositiva «Proceso y herramientas» |
| Demostraciones | Informe §3.3 completo; artículo y presentación, solo la idea |

El orden de cierre está en [`ESTADO-ENTREGA.md`](../../ESTADO-ENTREGA.md) §9.
