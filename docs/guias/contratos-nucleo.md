# Guía del núcleo: contratos, ejemplos y lista de revisión

> Destinatarios: Matthew De la Cruz (implementación), Giordan Macas (modelo), Cristian Cruz (pruebas).
> Documento auxiliar elaborado con asistencia de IA (registrado en el Anexo B). **No contiene la
> implementación del núcleo**: solo los contratos que deben cumplir los módulos para que la interfaz y
> las pruebas funcionen sin cambios.

Orden de trabajo, pseudocódigo orientativo y criterios de aceptación: [`tareas-nucleo.md`](tareas-nucleo.md).

## 1. Mapa del núcleo

| Archivo | Exporta (nombre exacto) | Elemento formal |
|---|---|---|
| `src/core/types.ts` | tipos `AFD`, `Paso`, `Recorrido`, firmas `Funcion*` | M = (Q, Σ, δ, q₀, F) — **ya definido** |
| `src/core/alphabet.ts` | predicados auxiliares (`esDigito`, `esMayuscula`, …) | c: Σ → C |
| `src/core/dfa.ts` | `delta`, `deltaEstrella`, `acepta`, `ejecutar` | δ, δ*, L(M), recorrido |
| `src/core/product.ts` | `producto` | M₁ × M₂ |
| `src/automata/numeric.ts` | `M1_NUMERICO` | M₁ |
| `src/automata/cedula.ts` | `M2_CEDULA` | M₂ |
| `src/automata/email.ts` | `M3_CORREO` | M₃ |
| `src/automata/password.ts` | `M4_CONTRASENA`, `COMPONENTES_CONTRASENA` | M₄ = A₁ × A₂ × A₃ |
| `src/automata/index.ts` | reexporta los cuatro `M*` | catálogo |
| `src/complementary/passwordMatch.ts` | `contrasenasCoinciden` | validación complementaria |
| `src/complementary/cedulaCheckDigit.ts` | `verificarDigitoCedula` | U5 (pendiente de aprobación) |

`src/integracion/nucleo.ts` lee esas exportaciones. Si una falta, la interfaz muestra el campo como
pendiente y las pruebas de contrato quedan **omitidas** con la etiqueta `[PENDIENTE: …]`. En cuanto se
exporta con el nombre y la firma correctos, la interfaz y las pruebas se activan solas. Si la firma no
coincide con la del contrato, `npm run typecheck` falla en `src/integracion/nucleo.ts`: es intencional.

## 2. Clases de símbolos (c: Σ → C)

Σ real es todo Unicode, así que la tabla δ se escribe sobre **clases**. Formalmente:
δ(q, a) = δ_C(q, c(a)). La tabla del informe y `m.delta` tienen una columna por clase.

Requisitos:

1. `c` es **total**: cualquier carácter (tilde, ñ, emoji, espacio) devuelve una clase de `m.clases`.
   Normalmente existe una clase `'otro'` que lleva al estado de error.
2. Sin expresiones regulares: comparar caracteres (`s >= '0' && s <= '9'`) o puntos de código.
3. Cuidado: `'١'` (dígito arábigo) y `'０'` (ancho completo) **no** son dígitos de D = {0,…,9}.
   `tests/helpers/quintupla.ts → SIMBOLOS_BORDE` los incluye a propósito.

## 3. Motor: δ y δ*

Definición que debe reflejar el código (y que se usa en la Proposición 1):

- δ*(q, ε) = q
- δ*(q, wa) = δ(δ*(q, w), a)  para w ∈ Σ*, a ∈ Σ
- w ∈ L(M) ⇔ δ*(q₀, w) ∈ F

Contrato de `ejecutar(m, w)` → `Recorrido`:

| Campo | Condición que comprueban las pruebas |
|---|---|
| `pasos.length` | = número de caracteres Unicode de w (un emoji cuenta 1) |
| `estados` | `[q₀, r₁, …, rₙ]`, longitud n + 1; `pasos[i].desde = estados[i]`, `pasos[i].hacia = estados[i+1]` |
| `final` | `estados[n]` = δ*(q₀, w) |
| `aceptada` | `m.aceptacion.includes(final)` |
| `posicionError` | índice del primer paso que **entra** a `m.error`; `undefined` si nunca entra |

Complejidad esperada (para el informe): tiempo Θ(n) con n = |w|, porque cada carácter produce una
consulta de tabla O(1); memoria O(1) adicional para `acepta` y Θ(n) para `ejecutar` (guarda la traza).
Justificar en el informe por qué consultar `m.delta[q][c]` es O(1) (acceso a propiedad de objeto).

### Ejemplo pequeño (no es uno de los cuatro AFD del proyecto)

AFD "número par de a" sobre Σ = {a, b, otro} (está en `tests/fixtures/juguete.ts`):

| δ_C | a | b | otro |
|---|---|---|---|
| → **par** (F) | impar | par | par |
| impar | par | impar | impar |

Traza a mano de w = "aba": par —a→ impar —b→ impar —a→ par. δ*(par, "aba") = par ∈ F → **aceptada**.
El `Recorrido` esperado:

```ts
{
  cadena: 'aba',
  pasos: [
    { indice: 0, simbolo: 'a', clase: 'a', desde: 'par', hacia: 'impar' },
    { indice: 1, simbolo: 'b', clase: 'b', desde: 'impar', hacia: 'impar' },
    { indice: 2, simbolo: 'a', clase: 'a', desde: 'impar', hacia: 'par' },
  ],
  estados: ['par', 'impar', 'impar', 'par'],
  final: 'par',
  aceptada: true,
  posicionError: undefined,
}
```

## 4. Autómata producto

Para M₁ = (Q₁, Σ, δ₁, q₀₁, F₁) y M₂ = (Q₂, Σ, δ₂, q₀₂, F₂):
M = (Q₁ × Q₂, Σ, δ, (q₀₁, q₀₂), F₁ × F₂) con δ((p, q), a) = (δ₁(p, a), δ₂(q, a)).

Decisiones que deben quedar escritas en `docs/modelo/M4-contrasena.md`:

1. **Codificación de pares.** Los estados del contrato son `string`; p. ej. `` `${p}|${q}` ``.
2. **Clases del producto.** Si c₁ ≠ c₂, la clase del producto para a es el par (c₁(a), c₂(a)).
   Con tres componentes el producto se aplica dos veces: (A₁ × A₂) × A₃.
3. **Estados alcanzables.** Generar todo Q₁ × Q₂ es correcto; generar solo los alcanzables desde
   (q₀₁, q₀₂) (búsqueda en anchura) produce un diagrama más legible. Ambas opciones son válidas.

Error frecuente: usar F = F₁ × Q₂ ∪ Q₁ × F₂. Eso reconoce L₁ ∪ L₂, no L₁ ∩ L₂.
`tests/core/product.test.ts` y la Proposición 2 lo detectan.

## 5. Forma de un AFD del catálogo (ejemplo de estructura, tabla vacía)

```ts
import type { AFD } from '../core/types';

type EstadoM1 = 'q0' | 'q1' | 'qe';
type ClaseM1 = 'digito' | 'otro';

export const M1_NUMERICO: AFD<EstadoM1, ClaseM1> = {
  nombre: 'M₁ — campo numérico',
  estados: ['q0', 'q1', 'qe'],
  clases: ['digito', 'otro'],
  clasificar: /* c: Σ → C, escrita por el equipo */,
  delta: {
    q0: { digito: /* Tabla 1 */, otro: /* Tabla 1 */ },
    q1: { digito: /* … */, otro: /* … */ },
    qe: { digito: /* … */, otro: /* … */ },
  },
  inicial: 'q0',
  aceptacion: [/* F */],
  error: 'qe',
  descripcion: { q0: 'nada leído', q1: '…', qe: 'error (sumidero)' },
  descripcionClases: { digito: '0–9', otro: 'cualquier otro carácter' },
};
```

Como `EstadoM1` y `ClaseM1` son uniones de literales, si falta una celda de la tabla el compilador lo
señala. Los nombres `q0`, `q1`, `qe` coinciden con el ejemplo del anteproyecto que comprueba
`tests/ejemplo-anteproyecto.test.ts`.

## 6. Lista de revisión antes de abrir el pull request del núcleo

- [ ] `npm run typecheck` sin errores (incluye la verificación de firmas de `src/integracion/nucleo.ts`).
- [ ] `npm test`: ninguna prueba `[PENDIENTE]` del módulo que implementaste sigue omitida.
- [ ] No hay `RegExp`, `/…/.test(` ni `.match(` en `src/core`, `src/automata`, `src/complementary`:
      `grep -rnE "RegExp|\.match\(|/.+/\.test\(" src/core src/automata src/complementary`
- [ ] La tabla `delta` coincide celda por celda con la tabla aprobada en `docs/modelo/`.
- [ ] Cobertura del núcleo ≥ 70 % en líneas, funciones, ramas y sentencias (sin bajar el umbral).
- [ ] Se recorre la cadena con `for…of` o `Array.from` (no `w[i]`).
- [ ] Comentario de complejidad en `dfa.ts`.
- [ ] Si se usó IA, registrarlo en `docs/anexos/B-declaracion-ia.md`.

## 7. Errores típicos a revisar en el código aportado

| Síntoma | Causa probable |
|---|---|
| ε aceptada en M₁ | q₀ ∈ F |
| `" 12"` aceptada | el clasificador ignora espacios o hace `trim()` antes del AFD |
| Emoji cuenta como dos pasos | se usó `w[i]` / `w.length` |
| `undefined` como estado | δ parcial: falta una celda o el clasificador devuelve una clase que no existe |
| Producto acepta de más | F definida como unión |
| La interfaz muestra "pendiente" aunque el código existe | nombre de exportación distinto al del contrato |
