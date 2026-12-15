/**
 * Script de análisis de rendimiento del motor AFD.
 *
 * Mide y compara:
 * 1. `accepts(dfa, w)`: validación rápida sin almacenar recorrido -> O(n) tiempo, O(1) espacio auxiliar.
 * 2. `evaluateDfa(dfa, w)`: evaluación completa con traza y estados visitados -> O(n) tiempo, O(n) espacio.
 *
 * Guarda los resultados reales en `docs/final/benchmark-resultados.json` y
 * `docs/final/benchmark-resultados.md`.
 */

import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { performance } from 'node:perf_hooks';
import { fileURLToPath } from 'node:url';
import { accepts, evaluateDfa } from '../src/core/dfa';
import { numericAutomaton } from '../src/automata/numeric';
import { emailAutomaton } from '../src/automata/email';
import { passwordAutomaton } from '../src/automata/password';
import type { DfaDefinition } from '../src/core/types';

interface BenchmarkRow {
  readonly automatonId: string;
  readonly length: number;
  readonly iterations: number;
  readonly acceptsAvgMs: number;
  readonly evaluateAvgMs: number;
  readonly ratioEvaluateOverAccepts: number;
}

const LENGTHS = [10, 100, 1000, 10000, 100000] as const;

function getIterationsForLength(length: number): number {
  if (length <= 100) return 500;
  if (length <= 1000) return 200;
  if (length <= 10000) return 50;
  return 15;
}

function buildInputForAutomaton(id: string, length: number): string {
  if (id === 'M1') {
    return '7'.repeat(length);
  }
  if (id === 'M3') {
    const domain = '@espoch.edu.ec';
    if (length <= domain.length + 1) {
      return 'a'.repeat(Math.max(1, length - domain.length)) + domain;
    }
    return 'a'.repeat(length - domain.length) + domain;
  }
  // M4: iniciar con 'A1' y rellenar con 'a' para recorrer el producto cartesiano completo
  return length >= 2 ? `A1${'a'.repeat(length - 2)}` : 'A'.repeat(length);
}

function measure<S extends string, C extends string>(
  dfa: DfaDefinition<S, C>,
  input: string,
  iterations: number,
  mode: 'accepts' | 'evaluate',
): number {
  // Calentamiento breve del JIT de V8
  for (let w = 0; w < 5; w += 1) {
    if (mode === 'accepts') accepts(dfa, input);
    else evaluateDfa(dfa, input);
  }

  const start = performance.now();
  let sinkCheck = 0;
  for (let i = 0; i < iterations; i += 1) {
    if (mode === 'accepts') {
      if (accepts(dfa, input)) sinkCheck += 1;
    } else {
      const res = evaluateDfa(dfa, input);
      if (res.accepted) sinkCheck += 1;
    }
  }
  const elapsedMs = performance.now() - start;
  if (sinkCheck < 0) console.log(sinkCheck); // evita eliminación por código muerto
  return elapsedMs / iterations;
}

function main(): void {
  const targets: readonly DfaDefinition<string, string>[] = [
    numericAutomaton as unknown as DfaDefinition<string, string>,
    emailAutomaton as unknown as DfaDefinition<string, string>,
    passwordAutomaton as unknown as DfaDefinition<string, string>,
  ];

  const rows: BenchmarkRow[] = [];

  for (const dfa of targets) {
    for (const length of LENGTHS) {
      const iterations = getIterationsForLength(length);
      const input = buildInputForAutomaton(dfa.id, length);
      const acceptsAvgMs = Number(measure(dfa, input, iterations, 'accepts').toFixed(4));
      const evaluateAvgMs = Number(measure(dfa, input, iterations, 'evaluate').toFixed(4));
      const ratio =
        acceptsAvgMs > 0 ? Number((evaluateAvgMs / acceptsAvgMs).toFixed(2)) : 1;

      rows.push({
        automatonId: dfa.id,
        length,
        iterations,
        acceptsAvgMs,
        evaluateAvgMs,
        ratioEvaluateOverAccepts: ratio,
      });
    }
  }

  const currentDir = dirname(fileURLToPath(import.meta.url));
  const outDir = resolve(currentDir, '../docs/final');
  mkdirSync(outDir, { recursive: true });

  const jsonReport = {
    generatedAt: new Date().toISOString(),
    nodeVersion: process.version,
    platform: `${process.platform}-${process.arch}`,
    complexity: {
      accepts: {
        time: 'O(n)',
        auxiliarySpace: 'O(1)',
        description: 'Solo mantiene el estado actual y recorre la cadena una vez con for...of.',
      },
      evaluateDfa: {
        time: 'O(n)',
        auxiliarySpace: 'O(n)',
        description:
          'Además de recorrer los n símbolos, almacena n+1 estados visitados y n objetos de paso en la traza.',
      },
    },
    results: rows,
  };

  writeFileSync(
    resolve(outDir, 'benchmark-resultados.json'),
    JSON.stringify(jsonReport, null, 2),
    'utf-8',
  );

  const mdLines = [
    '# Resultados de Rendimiento del Motor AFD',
    '',
    `- **Fecha de ejecución:** ${jsonReport.generatedAt}`,
    `- **Entorno:** Node.js ${jsonReport.nodeVersion} (${jsonReport.platform})`,
    '- **Procedencia:** Script de referencia generado con asistencia de IA.',
    '',
    '## Complejidad Teórica',
    '',
    '| Modo de ejecución | Complejidad temporal | Complejidad espacial auxiliar | Uso recomendado |',
    '|---|---|---|---|',
    '| `accepts(M, w)` (sin traza) | `O(n)` | `O(1)` | Validación binaria rápida en lote o en producción |',
    '| `evaluateDfa(M, w)` (con traza completa) | `O(n)` | `O(n)` | Depuración, tabla paso a paso e interfaz visual |',
    '',
    '## Mediciones Reales (promedio por ejecución en milisegundos)',
    '',
    '| Autómata | Longitud (n) | Repeticiones | `accepts` O(1) esp. (ms) | `evaluateDfa` O(n) esp. (ms) | Relación traza / rápida |',
    '|---|---:|---:|---:|---:|---:|',
    ...rows.map(
      (r) =>
        `| ${r.automatonId} | ${r.length.toLocaleString('es-EC')} | ${r.iterations} | ${r.acceptsAvgMs.toFixed(4)} | ${r.evaluateAvgMs.toFixed(4)} | ${r.ratioEvaluateOverAccepts}x |`,
    ),
    '',
    '> Nota: Ambos modos escalan linealmente con la longitud `n` de la cadena (`O(n)`). La diferencia observada corresponde al costo constante por símbolo de construir la lista de estados visitados y los registros detallados de transición en `evaluateDfa`.',
    '',
  ];

  writeFileSync(
    resolve(outDir, 'benchmark-resultados.md'),
    mdLines.join('\n'),
    'utf-8',
  );

  console.table(rows);
  console.log('Reportes guardados en docs/final/benchmark-resultados.{json,md}');
}

main();
