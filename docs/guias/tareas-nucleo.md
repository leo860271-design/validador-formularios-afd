# Tareas del núcleo: pseudocódigo orientativo y criterios de aceptación

> **Para empezar, leer primero [`guia-cierre.md`](guia-cierre.md)**, que reúne prioridades, contratos, comandos y criterios de cierre. Este archivo conserva el pseudocódigo de detalle.

> Destinatarios: Matthew De la Cruz (implementación), Giordan Macas (tablas), Cristian Cruz (pruebas).
> Documento auxiliar elaborado con asistencia de IA (Anexo B). El **pseudocódigo es orientativo**:
> describe el algoritmo que exige la teoría, pero no es código TypeScript. La implementación, sus
> decisiones y su explicación en la defensa son responsabilidad del equipo.
> Contratos exactos: [`contratos-nucleo.md`](contratos-nucleo.md) y `src/core/types.ts`.

## 0. Orden recomendado (camino crítico)

| Paso | Módulo | Responsable | Depende de | Pruebas que pasan de omitidas a ejecutadas |
|---|---|---|---|---|
| 1 | `src/core/dfa.ts` → `delta`, `deltaEstrella`, `acepta`, `ejecutar` | Matthew | nada (usa los AFD de juguete) | `tests/core/dfa.test.ts` (10 pruebas) |
| 2 | `src/automata/numeric.ts` + `index.ts` → `M1_NUMERICO` | Matthew (tabla: Giordan) | 1 | `ejemplo-anteproyecto` (3), `automata/numeric` (13), Proposición 1 (1) |
| 3 | `src/core/product.ts` → `producto` | Matthew | 1 | `tests/core/product.test.ts` (4), Proposición 2 (2) |
| 4 | `src/complementary/passwordMatch.ts` | Matthew | — | `complementary/passwordMatch` (2) |
| 5 | `src/automata/cedula.ts` → `M2_CEDULA` | Matthew (tabla: Giordan) | 1 y tabla aprobada | `automata/cedula` (7) + casos válidos por escribir |
| 6 | `src/automata/email.ts` → `M3_CORREO` | Matthew (tabla: Giordan) | 1 y gramática aprobada | `automata/email` (6) + casos por escribir |
| 7 | `src/automata/password.ts` → `M4_CONTRASENA`, `COMPONENTES_CONTRASENA` | Matthew (tablas: Giordan) | 1, 3 | `automata/password` (4), Proposición 2 sobre M₄ (1) |
| 8 | `src/complementary/cedulaCheckDigit.ts` | Matthew | aprobación docente de U5 | `complementary/cedulaCheckDigit`, Proposición 3 (por escribir) |

Al terminar el paso 1 ya se puede comprobar el motor completo sin depender de ninguna tabla del proyecto.
Con los pasos 1–4 la interfaz muestra el campo Número con diagrama, recorrido y tablas.

Comando para ver qué falta en cualquier momento:

```bash
npm test 2>&1 | grep -E "PENDIENTE|Tests "
```

## 1. Motor del AFD — `src/core/dfa.ts`

### Pseudocódigo orientativo

```
FUNCIÓN Delta(M, q, a)
  c ← M.clasificar(a)                 // c: Σ → C, total
  DEVOLVER M.delta[q][c]              // δ_C(q, c)

FUNCIÓN DeltaEstrella(M, q, w)
  r ← q                               // δ*(q, ε) = q
  PARA CADA símbolo a DE w, de izquierda a derecha (puntos de código Unicode)
    r ← Delta(M, r, a)                // δ*(q, xa) = δ(δ*(q, x), a)
  DEVOLVER r

FUNCIÓN Acepta(M, w)
  DEVOLVER DeltaEstrella(M, M.inicial, w) ∈ M.aceptacion

FUNCIÓN Ejecutar(M, w)
  r ← M.inicial ; estados ← [r] ; pasos ← [] ; i ← 0 ; posError ← indefinido
  PARA CADA símbolo a DE w
    c ← M.clasificar(a) ; s ← M.delta[r][c]
    agregar a pasos { indice: i, simbolo: a, clase: c, desde: r, hacia: s }
    SI posError es indefinido Y M.error está definido Y s = M.error Y r ≠ M.error
      posError ← i
    r ← s ; agregar r a estados ; i ← i + 1
  DEVOLVER { cadena: w, pasos, estados, final: r, aceptada: r ∈ M.aceptacion, posicionError: posError }
```

### Criterios de aceptación

- [ ] Las cuatro funciones se exportan con los nombres y firmas del contrato (`npm run typecheck` sin errores).
- [ ] `tests/core/dfa.test.ts`: 0 omitidas, 0 fallidas.
- [ ] No hay `RegExp`, `.match(` ni `/…/.test(` (lo revisa el CI).
- [ ] El recorrido usa puntos de código (`for…of`), no `w[i]`.
- [ ] Comentario de complejidad: tiempo Θ(n); memoria O(1) para `acepta` y Θ(n) para `ejecutar`.
- [ ] Al menos una prueba nueva escrita por el equipo (p. ej. una traza calculada a mano).

## 2. Clasificador — `src/core/alphabet.ts` y cada AFD

### Pseudocódigo orientativo

```
FUNCIÓN EsDigito(a)
  DEVOLVER a tiene un solo carácter Y '0' ≤ a ≤ '9'       // comparación de códigos

FUNCIÓN ClasificarM1(a)
  SI EsDigito(a) ENTONCES DEVOLVER 'digito'
  DEVOLVER 'otro'                                          // garantiza que c sea total
```

### Criterios de aceptación

- [ ] `problemasClasificador(M, SIMBOLOS_BORDE)` devuelve `[]` para cada AFD (lo comprueban las pruebas de `tests/automata`).
- [ ] `'١'`, `'０'`, `'ñ'`, `'😀'` y el espacio caen en una clase que lleva al error cuando corresponde.

## 3. Autómata producto — `src/core/product.ts`

### Pseudocódigo orientativo (versión completa Q₁ × Q₂)

```
FUNCIÓN Producto(M1, M2, nombre)
  par(x, y) ← texto que codifica el par (x, y), p. ej. x + "|" + y
  C ← { par(c1, c2) : c1 ∈ M1.clases, c2 ∈ M2.clases }
  Q ← { par(p, q) : p ∈ M1.estados, q ∈ M2.estados }
  PARA CADA p ∈ M1.estados, q ∈ M2.estados, c1 ∈ M1.clases, c2 ∈ M2.clases
    δ[par(p, q)][par(c1, c2)] ← par(M1.delta[p][c1], M2.delta[q][c2])
  clasificar(a) ← par(M1.clasificar(a), M2.clasificar(a))
  F ← { par(p, q) : p ∈ M1.aceptacion, q ∈ M2.aceptacion }      // INTERSECCIÓN
  DEVOLVER AFD(nombre, Q, C, clasificar, δ, par(M1.inicial, M2.inicial), F)
```

Variante opcional (menos estados): construir solo los pares alcanzables desde el inicial con una
búsqueda en anchura. Si se elige, documentarlo en `docs/modelo/M4-contrasena.md`.

### Criterios de aceptación

- [ ] `tests/core/product.test.ts` y `tests/propositions/prop2-interseccion.test.ts`: 0 omitidas, 0 fallidas.
- [ ] El estado de error del producto (si se declara) es sumidero y no está en F.
- [ ] Complejidad documentada: Θ(|Q₁|·|Q₂|·|C₁|·|C₂|) para la versión completa.

## 4. Autómatas del proyecto — `src/automata/*.ts`

Forma de cada archivo: ver la sección 5 de `contratos-nucleo.md`.

### Criterios de aceptación (cada AFD)

- [ ] La tabla `delta` coincide celda por celda con la tabla aprobada en `docs/modelo/M*.md` (firma de revisión en ese archivo).
- [ ] `problemasQuintupla(M)` devuelve `[]`.
- [ ] Las trazas calculadas a mano en `docs/modelo/M*.md` están como pruebas en `tests/automata/`.
- [ ] Los `it.todo` del archivo de pruebas correspondiente se convirtieron en pruebas reales.
- [ ] El diagrama de la interfaz se revisó visualmente (Anthony) y se exportó como figura para el informe.

## 5. Validaciones complementarias — `src/complementary/*.ts`

```
FUNCIÓN ContrasenasCoinciden(a, b)
  SI b es vacía ENTONCES DEVOLVER falso        // decisión a documentar
  DEVOLVER a = b (comparación exacta, distingue mayúsculas)
```

El dígito verificador **no** se implementa hasta tener la aprobación docente y la fuente oficial del
algoritmo (ver Proposición 3 en `docs/modelo/proposiciones.md`).

## 6. Cobertura

- [ ] `npm test` termina sin error con el umbral del 70 % en líneas, funciones, ramas y sentencias de
      `src/core`, `src/automata` y `src/complementary`.
- [ ] No se modificó `coverage.include` ni los umbrales de `vite.config.ts`.
- [ ] Copiar el resumen de cobertura (`coverage/coverage-summary.json` o la tabla de la consola) al
      informe, sección 5, con la fecha de la ejecución.
