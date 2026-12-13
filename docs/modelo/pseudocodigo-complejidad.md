# Pseudocódigo y análisis de complejidad (plantilla)

> Responsables: Matthew De la Cruz (pseudocódigo) y Giordan Macas (análisis). Lo redacta el equipo a
> partir del código que implemente; esta plantilla solo fija el formato y lo que debe justificarse.

## 1. Formato sugerido

```
ALGORITMO <Nombre>
ENTRADA:  <tipos y significado>
SALIDA:   <tipo y significado>
PRECONDICIÓN: <p. ej. δ total, q ∈ Q>
1  …
2  …
DEVOLVER …
```

Algoritmos que deben aparecer:

1. `Delta(M, q, a)` — una transición usando c: Σ → C.
2. `DeltaEstrella(M, q, w)` — iterativo, indicando la relación con la definición recursiva.
3. `Ejecutar(M, w)` — con registro de la traza.
4. `Producto(M₁, M₂)` — construcción del autómata producto.
5. (Opcional) `VerificarDigito(cédula)` — si se aprueba la Proposición 3.

## 2. Tabla de complejidad (completar y justificar cada celda)

n = |w|; |Q|, |C| tamaños del autómata.

| Algoritmo | Tiempo | Memoria adicional | Justificación (completar) |
|---|---|---|---|
| Delta | | | ¿cuánto cuesta c(a)? ¿y acceder a la tabla? |
| DeltaEstrella / acepta | | | ¿cuántas veces se ejecuta el ciclo? |
| Ejecutar | | | ¿qué se guarda por cada carácter? |
| Producto (completo) | | | ¿cuántas celdas tiene la tabla resultante? |
| Validación de un formulario de k campos | | | |

## 3. Evidencia experimental (sección de resultados del informe)

`npm run medir` (`scripts/medicion.medir.ts`) mide la mediana del tiempo para n = 10 … 100 000. Registrar equipo, versión
de Node, tamaños de n, repeticiones y la gráfica. Contrastar la pendiente con la complejidad teórica;
**no** inventar valores: solo reportar mediciones realmente ejecutadas.
