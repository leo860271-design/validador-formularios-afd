// Responsable: Cristian Cruz (enunciado: Giordan Macas)
// Proposición 2: L(M₁ × M₂) = L(M₁) ∩ L(M₂). Comprobación exhaustiva acotada sobre AFD de juguete
// y, cuando existan, sobre los componentes reales de la contraseña.
import { describe, expect, it } from 'vitest';
import { nucleo } from '../../src/integracion/nucleo';
import * as password from '../../src/automata/password';
import type { AFD } from '../../src/core/types';
import { cadenasHasta } from '../helpers/cadenas';
import { etiquetaPendiente } from '../helpers/casos';
import { PAR_DE_A, TERMINA_EN_B } from '../fixtures/juguete';

const { producto, acepta } = nucleo;
const listo = producto !== undefined && acepta !== undefined;
const titulo = 'Proposición 2 — cerradura bajo intersección';

describe.skipIf(!listo)(listo ? titulo : `${titulo} ${etiquetaPendiente('producto y acepta')}`, () => {
  it('el producto acepta w si y solo si ambos componentes aceptan w (w ∈ {a,b,c}^{≤8})', () => {
    const P = producto!(PAR_DE_A, TERMINA_EN_B);
    for (const w of cadenasHasta(['a', 'b', 'c'], 8)) {
      expect(acepta!(P, w)).toBe(acepta!(PAR_DE_A, w) && acepta!(TERMINA_EN_B, w));
    }
  });

  it('el producto es conmutativo en lenguaje: L(M₁ × M₂) = L(M₂ × M₁)', () => {
    const P = producto!(PAR_DE_A, TERMINA_EN_B);
    const Q = producto!(TERMINA_EN_B, PAR_DE_A);
    for (const w of cadenasHasta(['a', 'b', 'c'], 6)) expect(acepta!(P, w)).toBe(acepta!(Q, w));
  });

  // Se activa si src/automata/password.ts exporta sus componentes en COMPONENTES_CONTRASENA.
  const componentes = (password as { COMPONENTES_CONTRASENA?: readonly AFD[] }).COMPONENTES_CONTRASENA;
  const M4 = (password as { M4_CONTRASENA?: AFD }).M4_CONTRASENA;
  it.skipIf(!componentes || !M4)('M₄ acepta w ⇔ todos sus componentes aceptan w (alfabeto reducido, |w| ≤ 9)', () => {
    for (const w of cadenasHasta(['a', 'A', '1', '#'], 9)) {
      expect(acepta!(M4!, w)).toBe(componentes!.every((m) => acepta!(m, w)));
    }
  });
});
