/**
 * Responsable: Matthew De la Cruz (con revisión de Giordan Macas)
 * Elemento formal: quíntupla M = (Q, Σ, δ, q₀, F)
 *
 * CONTRATO DE TIPOS (solo tipos, sin lógica). Lo usan la interfaz, la visualización y
 * las pruebas de contrato. Si el equipo decide cambiarlo, actualizar también
 * docs/guias/contratos-nucleo.md y docs/modelo/correspondencia.md.
 *
 * Decisión de diseño: δ no se define sobre cada carácter de Σ (miles de símbolos Unicode),
 * sino sobre clases de símbolos. Para cada AFD existe una función total c: Σ → C y
 *   δ(q, a) = δ_C(q, c(a)),
 * donde δ_C: Q × C → Q es la tabla que se transcribe del modelo. Así δ sigue siendo
 * total aunque el usuario escriba tildes, ñ o emojis: todos caen en alguna clase (p. ej. 'otro').
 */

/** Identificador de un estado q ∈ Q, p. ej. 'q0', 'q1', 'qe'. */
export type Estado = string;

/** Nombre de una clase de símbolos c ∈ C, p. ej. 'digito', 'arroba', 'otro'. */
export type Clase = string;

/** Función de clasificación c: Σ → C. Debe ser TOTAL: devuelve una clase para cualquier carácter. */
export type Clasificador<C extends Clase = Clase> = (simbolo: string) => C;

/**
 * Tabla de transición δ_C: Q × C → Q.
 * Cuando E y C son uniones de literales, TypeScript obliga a que haya exactamente una
 * entrada por estado y por clase: la totalidad de δ se comprueba al compilar.
 */
export type TablaTransicion<E extends Estado = Estado, C extends Clase = Clase> = Readonly<
  Record<E, Readonly<Record<C, E>>>
>;

/** AFD M = (Q, Σ, δ, q₀, F), con Σ representado mediante el clasificador. */
export interface AFD<E extends Estado = Estado, C extends Clase = Clase> {
  /** Nombre corto para la interfaz, p. ej. 'M₁ — campo numérico'. */
  readonly nombre: string;
  /** Q, en el orden en que se quieren mostrar en tablas y diagramas. */
  readonly estados: readonly E[];
  /** C, las clases de símbolos (columnas de la tabla de transición). */
  readonly clases: readonly C[];
  /** c: Σ → C. */
  readonly clasificar: Clasificador<C>;
  /** δ_C: Q × C → Q. */
  readonly delta: TablaTransicion<E, C>;
  /** q₀ ∈ Q. */
  readonly inicial: E;
  /** F ⊆ Q. */
  readonly aceptacion: readonly E[];
  /**
   * Estado de error (sumidero) si el modelo tiene uno: q tal que δ(q, c) = q para toda c y q ∉ F.
   * Solo se usa para dibujarlo distinto y para informar la posición del error.
   */
  readonly error?: E;
  /** Descripción en palabras de cada estado (tabla y diagrama). Opcional. */
  readonly descripcion?: Readonly<Partial<Record<E, string>>>;
  /** Descripción en palabras de cada clase, p. ej. { digito: '0–9' }. Opcional. */
  readonly descripcionClases?: Readonly<Partial<Record<C, string>>>;
}

/** Un paso del recorrido: δ(desde, simbolo) = hacia. */
export interface Paso<E extends Estado = Estado, C extends Clase = Clase> {
  /** Posición del carácter en la cadena, empezando en 0. */
  readonly indice: number;
  /** Carácter leído (un punto de código Unicode, no una unidad UTF-16). */
  readonly simbolo: string;
  /** c(simbolo). */
  readonly clase: C;
  readonly desde: E;
  readonly hacia: E;
}

/** Resultado de procesar una cadena w = a₁a₂…aₙ. */
export interface Recorrido<E extends Estado = Estado, C extends Clase = Clase> {
  readonly cadena: string;
  /** n pasos, uno por carácter. */
  readonly pasos: readonly Paso<E, C>[];
  /** Sucesión de estados r₀ = q₀, r₁, …, rₙ: longitud n + 1. */
  readonly estados: readonly E[];
  /** rₙ = δ*(q₀, w). */
  readonly final: E;
  /** true si y solo si δ*(q₀, w) ∈ F. */
  readonly aceptada: boolean;
  /**
   * Índice del primer carácter cuya transición entró al estado de error, si lo hubo.
   * undefined si el AFD no declara `error` o nunca se llegó a él.
   */
  readonly posicionError?: number;
}

/* ------------------------------------------------------------------------------------------
 * Firmas que deben exportar los módulos del núcleo (los implementa el equipo).
 * La interfaz y las pruebas de contrato las buscan con estos nombres exactos.
 * ---------------------------------------------------------------------------------------- */

/** src/core/dfa.ts → export function delta(...) — una sola transición δ(q, a). */
export type FuncionDelta = <E extends Estado, C extends Clase>(m: AFD<E, C>, q: E, simbolo: string) => E;

/** src/core/dfa.ts → export function deltaEstrella(...) — δ*(q, w). */
export type FuncionDeltaEstrella = <E extends Estado, C extends Clase>(m: AFD<E, C>, q: E, w: string) => E;

/** src/core/dfa.ts → export function acepta(...) — w ∈ L(M). */
export type FuncionAcepta = <E extends Estado, C extends Clase>(m: AFD<E, C>, w: string) => boolean;

/** src/core/dfa.ts → export function ejecutar(...) — δ* con traza completa. */
export type FuncionEjecutar = <E extends Estado, C extends Clase>(m: AFD<E, C>, w: string) => Recorrido<E, C>;

/** src/core/product.ts → export function producto(...) — M₁ × M₂ (L(M₁) ∩ L(M₂)). */
export type FuncionProducto = (m1: AFD, m2: AFD, nombre?: string) => AFD;

/** src/complementary/passwordMatch.ts → export function contrasenasCoinciden(...). */
export type FuncionCoincidencia = (contrasena: string, confirmacion: string) => boolean;

/** Resultado de la validación complementaria del dígito verificador (U5). */
export interface ResultadoDigitoVerificador {
  readonly valido: boolean;
  /** Dígito que debería tener la posición 10 según el algoritmo, si se pudo calcular. */
  readonly esperado?: number;
  /** Explicación breve para mostrar al usuario. */
  readonly detalle: string;
}

/** src/complementary/cedulaCheckDigit.ts → export function verificarDigitoCedula(...). */
export type FuncionDigitoVerificador = (cedula: string) => ResultadoDigitoVerificador;

/**
 * src/automata/index.ts debe exportar estos nombres. Mientras falte alguno,
 * la interfaz muestra el campo como "pendiente" en lugar de fallar.
 */
export interface CatalogoAutomatas {
  readonly M1_NUMERICO: AFD;
  readonly M2_CEDULA: AFD;
  readonly M3_CORREO: AFD;
  readonly M4_CONTRASENA: AFD;
}
