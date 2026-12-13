/**
 * Responsable: Matthew De la Cruz (demostración: Giordan Macas)
 * Elemento formal: autómata producto M₁ × M₂ (Proposición 2)
 *
 * PENDIENTE — implementación a cargo del equipo (ver política de IA, cap. 11 del instructivo).
 *
 * Construye el AFD de la intersección: estados Q₁ × Q₂, inicial (q₀₁, q₀₂), F₁ × F₂,
 * δ((p, q), a) = (δ₁(p, a), δ₂(q, a)).
 * Se usa para la contraseña (longitud mínima ∩ contiene dígito ∩ contiene mayúscula).
 *
 * CONTRATO (docs/guias/contratos-nucleo.md §4):
 *   export function producto(m1: AFD, m2: AFD, nombre?: string): AFD
 *   - Estados: pares (p, q) codificados como texto, p. ej. `${p}|${q}` (decidir y documentar).
 *   - Clases: si m1 y m2 clasifican distinto, la clase del producto para el símbolo a es el
 *     par (c₁(a), c₂(a)); generar solo los pares que aparecen o todos C₁ × C₂ (decidir).
 *   - F = F₁ × F₂ (intersección). Ojo: F₁ × Q₂ ∪ Q₁ × F₂ sería la UNIÓN.
 *   - Generar solo los pares alcanzables desde (q₀₁, q₀₂) es opcional pero reduce el diagrama.
 */

export {};
