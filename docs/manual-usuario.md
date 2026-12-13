# Manual de usuario

## 1. Propósito

La aplicación valida cinco campos de un formulario. Cuatro de ellos (número, cédula, correo institucional y contraseña) se validan con un **autómata finito determinista (AFD)**; la confirmación de contraseña es una **validación complementaria**, porque compara dos campos.

## 2. Pantalla principal

| Zona | Contenido |
|---|---|
| Aviso amarillo (solo durante el desarrollo) | Lista de elementos del núcleo que aún no están implementados |
| Formulario (izquierda) | Los cinco campos, cada uno con su mensaje de aceptación o rechazo |
| Diagrama de estados (derecha) | AFD del campo seleccionado y resumen de su quíntupla |
| Recorrido carácter por carácter | Controles de paso y tabla con cada transición aplicada |
| Tabla de transiciones | δ del autómata seleccionado |

En pantallas pequeñas las zonas se muestran una debajo de otra.

## 3. Uso

1. Hacer clic en un campo (o tabularlo): queda marcado con una barra granate y su autómata aparece en el diagrama.
2. Escribir. La validación se hace **en cada tecla**:
   - **Cadena aceptada** (verde): δ*(q₀, w) ∈ F.
   - **Cadena rechazada** (rojo): se indica el carácter y la posición que llevaron al estado de error, o que la entrada está incompleta.
3. Revisar el recorrido:
   - **Anterior / Siguiente** o el deslizador avanzan carácter por carácter.
   - ⏮ vuelve al estado inicial (paso 0); ⏭ va al final.
   - También se puede hacer clic en una fila de la tabla del recorrido.
   - El diagrama resalta en granate el estado actual y la última transición, y en azul el camino recorrido.
4. En el diagrama se puede ampliar con la rueda del mouse o con dos dedos, y mover los estados arrastrándolos.
   - **Centrar** vuelve a encuadrar todo el autómata.
   - **Descargar PNG** guarda el diagrama, con el resaltado del paso visible, como imagen en alta resolución (útil para las figuras del informe).

## 4. Convenciones del diagrama

| Elemento | Significado |
|---|---|
| Flecha que no sale de ningún estado | Estado inicial q₀ |
| Círculo con doble borde | Estado de aceptación (F) |
| Círculo gris discontinuo | Estado de error (sumidero) |
| Línea discontinua | Transición que lleva al estado de error |
| Etiqueta de una arista | Clases de símbolos que producen esa transición |

## 5. Campos

| Campo | Regla (resumen; la definición formal está en `docs/modelo/`) |
|---|---|
| Número | Uno o más dígitos 0–9 |
| Cédula | Diez dígitos (las reglas adicionales dependen del modelo aprobado) |
| Correo institucional | Dominio institucional aprobado |
| Contraseña | Intersección de varios requisitos (autómata producto) |
| Confirmar contraseña | Igual a la contraseña (fuera del AFD) |

## 6. Limitaciones

- El correo usa una gramática simplificada; no valida todas las direcciones posibles.
- La aplicación no envía ni guarda datos: todo ocurre en el navegador.
- (Completar con las limitaciones que fije el modelo aprobado.)
