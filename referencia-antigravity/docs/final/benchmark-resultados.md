# Resultados de Rendimiento del Motor AFD

- **Fecha de ejecución:** 2026-12-15T22:01:32.199Z
- **Entorno:** Node.js v22.24.0 (darwin-arm64)
- **Procedencia:** Script de referencia generado con asistencia de IA.

## Complejidad Teórica

| Modo de ejecución | Complejidad temporal | Complejidad espacial auxiliar | Uso recomendado |
|---|---|---|---|
| `accepts(M, w)` (sin traza) | `O(n)` | `O(1)` | Validación binaria rápida en lote o en producción |
| `evaluateDfa(M, w)` (con traza completa) | `O(n)` | `O(n)` | Depuración, tabla paso a paso e interfaz visual |

## Mediciones Reales (promedio por ejecución en milisegundos)

| Autómata | Longitud (n) | Repeticiones | `accepts` O(1) esp. (ms) | `evaluateDfa` O(n) esp. (ms) | Relación traza / rápida |
|---|---:|---:|---:|---:|---:|
| M1 | 10 | 500 | 0.0008 | 0.0013 | 1.62x |
| M1 | 100 | 500 | 0.0022 | 0.0060 | 2.73x |
| M1 | 1.000 | 200 | 0.0059 | 0.0193 | 3.27x |
| M1 | 10.000 | 50 | 0.0666 | 0.2246 | 3.37x |
| M1 | 100.000 | 15 | 0.6458 | 4.5638 | 7.07x |
| M3 | 10 | 500 | 0.0010 | 0.0044 | 4.4x |
| M3 | 100 | 500 | 0.0024 | 0.0048 | 2x |
| M3 | 1.000 | 200 | 0.0176 | 0.0372 | 2.11x |
| M3 | 10.000 | 50 | 0.1843 | 0.3056 | 1.66x |
| M3 | 100.000 | 15 | 1.7560 | 5.6468 | 3.22x |
| M4 | 10 | 500 | 0.0005 | 0.0012 | 2.4x |
| M4 | 100 | 500 | 0.0015 | 0.0085 | 5.67x |
| M4 | 1.000 | 200 | 0.0119 | 0.0305 | 2.56x |
| M4 | 10.000 | 50 | 0.1090 | 0.2282 | 2.09x |
| M4 | 100.000 | 15 | 1.1138 | 5.0255 | 4.51x |

> Nota: Ambos modos escalan linealmente con la longitud `n` de la cadena (`O(n)`). La diferencia observada corresponde al costo constante por símbolo de construir la lista de estados visitados y los registros detallados de transición en `evaluateDfa`.
