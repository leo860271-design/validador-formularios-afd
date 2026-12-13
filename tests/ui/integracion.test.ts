// Prueba de integración interfaz ↔ núcleo: validar() (src/ui/validacion.ts) con el motor real
// de src/core/dfa.ts sobre un AFD de juguete. Se activa cuando existe ejecutar.
// Escrita con asistencia de IA (Claude Code, Anexo B).
import { describe, expect, it } from 'vitest';
import { validar } from '../../src/ui/validacion';
import { nucleo } from '../../src/integracion/nucleo';
import { aElementosCytoscape } from '../../src/visualization/toCytoscape';
import { TERMINA_EN_B } from '../fixtures/juguete';
import { etiquetaPendiente } from '../helpers/casos';

const listo = nucleo.ejecutar !== undefined;
const titulo = 'Integración: validar() usa el motor real';

describe.skipIf(!listo)(listo ? titulo : `${titulo} ${etiquetaPendiente('ejecutar')}`, () => {
  it('acepta y entrega el recorrido completo', () => {
    const v = validar(TERMINA_EN_B, 'x', 'ab');
    expect(v.mensaje.tipo).toBe('aceptada');
    expect(v.recorrido?.estados).toEqual(['s0', 's0', 's1']);
  });

  it('rechaza indicando el carácter y la posición (base 1) que llevan al error', () => {
    const v = validar(TERMINA_EN_B, 'x', 'ab#b');
    expect(v.mensaje.tipo).toBe('rechazada');
    expect(v.mensaje.detalle).toContain('«#» en la posición 3');
    expect(v.recorrido?.posicionError).toBe(2);
  });

  it('distingue la entrada incompleta del error', () => {
    const v = validar(TERMINA_EN_B, 'x', 'ba');
    expect(v.mensaje.tipo).toBe('rechazada');
    expect(v.mensaje.detalle).toContain('incompleta');
  });

  it('campo vacío', () => {
    expect(validar(TERMINA_EN_B, 'x', '').mensaje.tipo).toBe('vacia');
  });

  it('el recorrido real se dibuja: el estado actual del diagrama es δ*(q₀, w)', () => {
    const r = validar(TERMINA_EN_B, 'x', 'aab').recorrido!;
    const nodos = aElementosCytoscape(TERMINA_EN_B, r).filter((e) => e.data.source === undefined);
    const actual = nodos.filter((e) => String(e.classes ?? '').split(' ').includes('actual'));
    expect(actual.map((e) => e.data.id)).toEqual([r.final]);
  });
});
