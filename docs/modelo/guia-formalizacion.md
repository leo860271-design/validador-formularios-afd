# Guía de formalización de los cuatro AFD

> Responsable del contenido: Giordan Macas (Matemático). Revisión: Matthew De la Cruz.
> Documento auxiliar elaborado con asistencia de IA (Anexo B). Da **estructura, criterios y errores
> frecuentes**. Las definiciones, tablas y demostraciones las redacta y verifica el equipo.

## 1. Orden de trabajo para cada autómata

1. **Lenguaje en palabras.** Una oración sin ambigüedad: qué cadenas se aceptan.
2. **Lenguaje como conjunto.** Notación de conjuntos o concatenación/potencias: D⁺, D¹⁰, etc.
3. **Clases de símbolos.** Partición de Σ: C = {…}, c: Σ → C. Toda clase tiene que ser necesaria
   (dos clases que se comportan igual en todas las filas se pueden fusionar).
4. **Estados con significado.** Para cada q, escribir *qué se sabe de la cadena leída* al estar en q.
   Esa descripción es la que después se convierte en el invariante de la demostración.
5. **Tabla δ total.** Una celda por (estado, clase). Ninguna vacía. Incluir el estado de error.
6. **Diagrama.** Puede generarse con la aplicación (cuando el núcleo esté listo) y exportarse como imagen.
7. **Trazas a mano.** Mínimo una aceptada, una rechazada y un caso límite, con la sucesión r₀…rₙ.
8. **Aprobación.** Firma de revisión de Algoritmos (nombre y fecha) en la sección 5 del archivo.

## 2. Decisiones de modelado pendientes (llevar a reunión / consultar a la docente)

| Autómata | Decisión | Opciones | Efecto |
|---|---|---|---|
| M₂ cédula | ¿Código de provincia en el AFD? | (a) solo D¹⁰; (b) dos primeros dígitos ∈ {01,…,24, 30} | (b) agrega estados y lo debe justificar una fuente oficial |
| M₂ cédula | ¿Tercer dígito < 6 (persona natural)? | incluir / no incluir | Igual que arriba |
| M₂ cédula | ¿Dígito verificador dentro del AFD? | (a) validación complementaria; (b) AFD con estados (posición, suma mod 10) | (b) es la opción B de la Proposición 3 |
| M₃ correo | Dominio exacto | p. ej. `@espoch.edu.ec`; ¿subdominios? | Cada carácter fijo del dominio es un estado |
| M₃ correo | Parte local | letras minúsculas, dígitos, `.`, `_`; ¿mayúsculas? ¿`.` inicial/final o doble? | Registrar como **limitación** de la gramática simplificada |
| M₄ contraseña | Longitud mínima n | 8 es habitual | M de longitud necesita n + 1 estados (0…n, “n o más”) |
| M₄ contraseña | Requisitos | dígito, mayúscula, ¿minúscula?, ¿símbolo? | Cada requisito es un AFD de 2 estados; el producto tiene ∏|Qᵢ| estados |
| M₄ contraseña | ¿Producto completo o solo alcanzables? | ambas correctas | Cambia el número de estados del diagrama |
| Todos | ¿ε es aceptada? | En campos obligatorios, no | q₀ ∉ F |

## 3. Comprobaciones antes de entregar una tabla

- [ ] q₀ ∈ Q y F ⊆ Q.
- [ ] δ es total: |Q| · |C| celdas, ninguna vacía.
- [ ] El estado de error es sumidero y no pertenece a F.
- [ ] Cada estado es alcanzable desde q₀ (si no, se elimina o se justifica).
- [ ] Las trazas a mano coinciden con la tabla celda por celda.
- [ ] La cadena vacía tiene el resultado decidido en la tabla 2.
- [ ] Los nombres de estados y clases son los mismos en el documento y en `src/automata/*.ts`.

`tests/helpers/quintupla.ts` hace automáticamente las cuatro primeras comprobaciones sobre el código.

## 4. Errores matemáticos frecuentes

| Error | Cómo detectarlo | Corrección |
|---|---|---|
| Tabla con celdas vacías (AFD “parcial”) | contar celdas | agregar el estado de error y enviar ahí lo que falta |
| q₀ ∈ F en un campo obligatorio | ε sería aceptada | sacar q₀ de F |
| Usar δ con caracteres y en la tabla clases sin definir c | la quíntupla no menciona c | definir c: Σ → C y δ(q, a) = δ_C(q, c(a)) |
| “La cédula no es regular porque tiene dígito verificador” | — | todo lenguaje **finito** es regular; D¹⁰ con cualquier restricción es finito |
| F del producto = F₁ × Q₂ ∪ Q₁ × F₂ | da la unión | F = F₁ × F₂ |
| Inducción sobre aw cuando δ* se definió con wa | el paso inductivo no encaja con la definición | hacer la inducción con w → wa, igual que la definición de δ* |
| Probar solo “si w ∈ L entonces M acepta” | falta la otra inclusión | demostrar L(M) ⊆ L **y** L ⊆ L(M), o una equivalencia por estados |
| Confundir “regular” con “expresión regular de programación” | — | las `RegExp` de JavaScript no se usan en el núcleo; “regular” es la clase de lenguajes |
