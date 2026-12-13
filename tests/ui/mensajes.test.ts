// Pruebas de los mensajes de la interfaz con recorridos escritos a mano (se ejecutan siempre).
import { describe, expect, it } from 'vitest';
import { describirResultado, mensajeFalla, mostrarSimbolo } from '../../src/ui/mensajes';
import { validar } from '../../src/ui/hooks/useDfaValidation';
import type { Recorrido } from '../../src/core/types';
import { nucleo } from '../../src/integracion/nucleo';
import { TERMINA_EN_B } from '../fixtures/juguete';

const base = { pasos: [], estados: ['s0'], final: 's0', aceptada: false } as const;

describe('Mensajes de aceptación y rechazo', () => {
  it('cadena vacía en un campo obligatorio', () => {
    const m = describirResultado(TERMINA_EN_B, { ...base, cadena: '' });
    expect(m.tipo).toBe('vacia');
    expect(m.detalle).toContain('∉ F');
  });

  it('aceptada', () => {
    const r: Recorrido = {
      cadena: 'b',
      pasos: [{ indice: 0, simbolo: 'b', clase: 'b', desde: 's0', hacia: 's1' }],
      estados: ['s0', 's1'],
      final: 's1',
      aceptada: true,
    };
    expect(describirResultado(TERMINA_EN_B, r)).toMatchObject({ tipo: 'aceptada', titulo: 'Cadena aceptada' });
  });

  it('rechazada por un carácter no permitido: indica carácter y posición (base 1)', () => {
    const r: Recorrido = {
      cadena: 'a b',
      pasos: [
        { indice: 0, simbolo: 'a', clase: 'a', desde: 's0', hacia: 's0' },
        { indice: 1, simbolo: ' ', clase: 'otro', desde: 's0', hacia: 'err' },
        { indice: 2, simbolo: 'b', clase: 'b', desde: 'err', hacia: 'err' },
      ],
      estados: ['s0', 's0', 'err', 'err'],
      final: 'err',
      aceptada: false,
      posicionError: 1,
    };
    const m = describirResultado(TERMINA_EN_B, r);
    expect(m.tipo).toBe('rechazada');
    expect(m.detalle).toContain('«␣» en la posición 2');
  });

  it('rechazada por entrada incompleta (no pasó por el estado de error)', () => {
    const r: Recorrido = {
      cadena: 'a',
      pasos: [{ indice: 0, simbolo: 'a', clase: 'a', desde: 's0', hacia: 's0' }],
      estados: ['s0', 's0'],
      final: 's0',
      aceptada: false,
    };
    expect(describirResultado(TERMINA_EN_B, r).detalle).toContain('incompleta');
  });

  it('símbolos invisibles y excepciones', () => {
    expect(mostrarSimbolo(' ')).toBe('␣');
    expect(mostrarSimbolo('\t')).toBe('⇥');
    expect(mostrarSimbolo('x')).toBe('x');
    expect(mensajeFalla(new Error('δ indefinida')).detalle).toContain('δ indefinida');
  });
});

describe('validar() sin núcleo', () => {
  it('sin autómata informa qué exportación falta', () => {
    expect(validar(undefined, 'M1_NUMERICO en src/automata', '12').mensaje.tipo).toBe('pendiente');
  });
  it.skipIf(!!nucleo.ejecutar)('sin motor informa que falta ejecutar', () => {
    expect(validar(TERMINA_EN_B, 'x', 'ab').mensaje.detalle).toContain('ejecutar');
  });
});
