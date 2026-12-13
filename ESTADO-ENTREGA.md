# Estado de la entrega — Grupo 10

**Fecha de corte:** 13 de diciembre de 2026 · **Rama `main`:** `0d900d5` (incluye los PR #7–#13) más el PR #16 de cierre, que solo agrega documentos y no cambia `src/`
· **Preparado por:** Claude Code (asistente de IA) por encargo de Leo Concha; declarado en el Anexo B.

> Este archivo distingue tres cosas: **lo que funciona** (verificado con pruebas o ejecución),
> **lo que es plantilla** (estructura lista para que el grupo escriba) y **lo que falta**.
> Ningún resultado de este archivo es inventado: cada cifra viene de una ejecución en la fecha de corte.

---

## 1. Requisitos cumplidos

Funcionan y están verificados (pruebas automatizadas, compilación o ejecución en el navegador):

| Requisito | Evidencia |
|---|---|
| Interfaz en español, diseño universitario, colores institucionales discretos, adaptable a móvil | `src/App.tsx`, `src/styles.css`; capturas en `docs/final/figuras/` |
| Diagramas de estados automáticos (Cytoscape.js) con estados inicial, finales y de error diferenciados | `src/visualization/toCytoscape.ts`; 7 pruebas en verde con autómatas de juguete |
| Recorrido carácter por carácter (paso a paso, sincronizado con diagrama y tabla) | `StepControls`, `TraceTable` |
| Tabla de transiciones y quíntupla generadas a partir del AFD | `TransitionTable`, `Quintuple` |
| Mensajes de aceptación y rechazo | `src/ui/mensajes.ts`; 7 pruebas en verde |
| Validación en tiempo real (en cada pulsación) | `src/ui/validacion.ts` — **depende del motor del núcleo, que falta** |
| Exportar el diagrama a PNG y centrarlo | `StateDiagram.tsx` (PR #12, probado con Playwright) |
| Contratos del núcleo y pruebas de contrato listas para activarse | `src/core/types.ts`, `src/integracion/nucleo.ts`, `tests/` (PR #8) |
| CI en GitHub Actions: tipos, prohibición de expresiones regulares en el núcleo, pruebas, cobertura | `.github/workflows/ci.yml` |
| Medición de tiempos reproducible | `npm run medir` (solo la línea base mientras no haya núcleo) |
| README bilingüe, manuales de instalación y de usuario, arquitectura | PR #11 |

## 2. Requisitos pendientes

**Guía práctica para resolverlos, por prioridad y con los comandos de verificación: [`docs/guias/guia-cierre.md`](docs/guias/guia-cierre.md).**

| Requisito | Qué falta | Responsable (según el plan) | Guía |
|---|---|---|---|
| **Núcleo AFD**: δ, δ*, aceptación, recorrido, clasificación de símbolos | Implementarlo (sin expresiones regulares ni librerías de autómatas) | Matthew De la Cruz | `docs/guias/tareas-nucleo.md`, `docs/guias/contratos-nucleo.md` |
| Autómata producto | Implementar `producto` | Matthew De la Cruz | Ídem |
| M₁ numérico, M₂ cédula, M₃ correo, M₄ contraseña | Quíntuplas, tablas δ aprobadas y su código en `src/automata/` | Giordan Macas (modelo), Matthew De la Cruz (código) | `docs/modelo/guia-formalizacion.md`, `M1`–`M4` |
| Confirmación de contraseña | Implementar `contrasenasCoinciden` | Matthew De la Cruz | `tests/complementary/passwordMatch.test.ts` |
| Dígito verificador de la cédula (U5) y Proposición 3 | **Aprobación de la docente** y fuente oficial del algoritmo | Leo Concha (consulta), Giordan Macas | `docs/modelo/proposiciones.md` |
| Demostraciones de las Proposiciones 1–3 | Redacción propia | Giordan Macas | `docs/modelo/proposiciones.md` |
| 14 pruebas `todo` | Escribir los casos que dependen de decisiones del modelo | Cristian Cruz | `tests/README.md` |
| Cobertura ≥ 70 % real | Depende del núcleo | Cristian Cruz | `vite.config.ts` (umbral sin cambios) |
| Redacción del informe, artículo, presentación | Todo lo marcado en amarillo | Todos (edición: Diego Shagnay) | `docs/final/README.md` |
| Anexos A y B | Coevaluación, firmas y columna «Cómo se verificó» | Todos | `docs/anexos/` |
| Historial distribuido entre los seis integrantes | Commits propios de cada integrante | Todos | `docs/seguimiento/plan-trabajo.md` |

## 3. Resultados reales de compilación y pruebas

Ejecutados sobre `main` en `0d900d5`, después de fusionar #12 y #13, con Node v22.23.5:

| Comando | Resultado |
|---|---|
| `npm ci` | Correcto |
| `npm run typecheck` (`tsc --noEmit`) | Correcto, sin errores |
| `npm run build` | Correcto. Aviso de Vite: el paquete JS pesa 678,47 kB (213,51 kB gzip), por Cytoscape.js |
| `npm test` | **Archivos:** 3 aprobados, 12 omitidos (15). **Pruebas:** 21 aprobadas, 0 fallidas, 53 omitidas, 14 `todo` (88) |
| `npm run medir` | Funciona, pero solo mide la línea base (recorrer la cadena sin AFD; mediana de 30 repeticiones): n = 10 → 0,0005 ms; 100 → 0,0028 ms; 1000 → 0,0246 ms; 10 000 → 0,0437 ms; 100 000 → 0,4365 ms. Las columnas del AFD dicen «pendiente». Son tiempos del contenedor de la nube, no del equipo del grupo |
| GitHub Actions | Verde en `main` después de cada fusión (#8–#13) y en los PR #12, #13 y #16 antes de fusionarlos |

Las 53 pruebas omitidas no son fallos ocultos: se saltan con el motivo `[PENDIENTE: falta …]` porque
el núcleo no exporta todavía las funciones del contrato. Se activan solas cuando el equipo lo implemente.
Las 21 aprobadas prueban la infraestructura, la visualización y los mensajes, **no** el núcleo.

## 4. Cobertura

```
Statements : 100% ( 0/0 )   Branches : 100% ( 0/0 )
Functions  : 100% ( 0/0 )   Lines    : 100% ( 0/0 )
```

**Este 100 % no significa nada:** se mide sobre `src/core`, `src/automata` y `src/complementary`, que
todavía no tienen código ejecutable (0 de 0 líneas). El umbral de 70 % sigue configurado y **no se redujo**;
hoy se cumple de forma vacía. La cobertura real se conocerá cuando exista el núcleo.

## 5. Pull requests

| PR | Contenido | Estado |
|---|---|---|
| [#7](https://github.com/leo860271-design/validador-formularios-afd/pull/7) | Estructura inicial | Fusionado (por Leo Concha) |
| [#8](https://github.com/leo860271-design/validador-formularios-afd/pull/8) | Contratos del núcleo e infraestructura de pruebas | Fusionado (merge commit `9a312c9`) |
| [#9](https://github.com/leo860271-design/validador-formularios-afd/pull/9) | Interfaz, diagramas y recorrido | Fusionado (`d97619c`) |
| [#10](https://github.com/leo860271-design/validador-formularios-afd/pull/10) | Guía de formalización y estructura de proposiciones | Fusionado (`254b598`) |
| [#11](https://github.com/leo860271-design/validador-formularios-afd/pull/11) | README, manuales, arquitectura, plantillas y anexos | Fusionado (`13b2a56`) |
| [#12](https://github.com/leo860271-design/validador-formularios-afd/pull/12) | Exportar PNG, medición de tiempos, guía de tareas del núcleo | Fusionado (`7859681`) |
| [#13](https://github.com/leo860271-design/validador-formularios-afd/pull/13) | Entregables finales (este archivo, informe, artículo, presentación, referencias) | Fusionado (`0d900d5`) |
| [#16](https://github.com/leo860271-design/validador-formularios-afd/pull/16) | Cierre: PDF de las plantillas, datos actualizados y este estado final | Se fusiona después de comprobar la CI |

Las fusiones #8–#13 se hicieron con «Create a merge commit», comprobando antes de cada una que no hubiera
conflictos y que la CI estuviera en verde, y después que `main` instalara, compilara y pasara las pruebas.
**Nota de autoría:** se hicieron por la API de GitHub con la cuenta de Leo Concha, por lo que GitHub
registra esos merge commits a nombre de `leo860271-design`, aunque los ejecutó el asistente con la autorización del líder (Anexo B, filas 10 y 14).

**Historial en `main` tras #13 (46 commits, `git shortlog -sn`):** 37 de «Claude» (asistente de IA: 36 de contenido y 1 merge de actualización de rama), 2 de contenido de Leo Concha (con dos identidades de Git distintas: unificarlas) y 7 merge commits a nombre de `leo860271-design` (#7 fusionado por Leo; #8–#13 por el asistente con su cuenta). **Ningún otro integrante tiene commits todavía** (observación 3 del acta).

**Issues:** se comentó el avance en los issues #1–#6 (sin cerrarlos) y se abrieron #14 (Proposición 3 / U5) y #15 (decisiones de modelado de M₂–M₄).

## 6. Documentos disponibles

| Documento | Tipo |
|---|---|
| [`README.md`](README.md) | Terminado (bilingüe) |
| [`docs/manual-instalacion.md`](docs/manual-instalacion.md), [`docs/manual-usuario.md`](docs/manual-usuario.md), [`docs/arquitectura.md`](docs/arquitectura.md) | Terminados (describen el estado actual) |
| [`docs/guias/contratos-nucleo.md`](docs/guias/contratos-nucleo.md), [`docs/guias/tareas-nucleo.md`](docs/guias/tareas-nucleo.md) | Guías para el equipo |
| [`docs/modelo/`](docs/modelo/) | Plantillas y estrategias; **sin demostraciones** |
| [`docs/final/informe/Informe-Final-Grupo10.docx`](docs/final/informe/Informe-Final-Grupo10.docx) | **Plantilla** con datos reales (22 páginas de estructura) |
| [`docs/final/articulo/Articulo-IEEE-Grupo10.docx`](docs/final/articulo/Articulo-IEEE-Grupo10.docx), [`articulo-ieee.tex`](docs/final/articulo/articulo-ieee.tex) | **Plantillas** (el `.tex` no se compiló) |
| [`docs/final/presentacion/Defensa-Grupo10.pptx`](docs/final/presentacion/Defensa-Grupo10.pptx) | **Plantilla**, 17 diapositivas |
| [`docs/final/referencias.md`](docs/final/referencias.md) | 17 referencias APA 7, **sin verificar en línea** |
| [`docs/anexos/`](docs/anexos/) | A: vacío para la coevaluación · B: registro de IA actualizado, verificación pendiente · C: matriz de observaciones en curso |
| [`docs/final/pdf/`](docs/final/pdf/) | **PDF de las plantillas** (informe, artículo, presentación), generados con LibreOffice para revisar el formato. No son la entrega: contienen los recuadros amarillos sin completar, y el índice del informe sale vacío hasta actualizarlo en Word |
| [`docs/final/README.md`](docs/final/README.md) | Índice de entregables y cómo regenerarlos |

## 7. Actividades que requieren intervención humana

1. **Revisar el contenido** ya fusionado (#8–#13, #16). Se puede revertir cualquier PR desde GitHub (*Revert*) si algo no se acepta.
2. **Implementar el núcleo** (Matthew De la Cruz) y las cuatro quíntuplas (Giordan Macas): sin esto la aplicación no valida nada. Antes, cerrar las decisiones de modelado de M₂–M₄ ([issue #15](https://github.com/leo860271-design/validador-formularios-afd/issues/15)).
3. **Consultar a la docente** la Proposición 3 / U5 y conseguir la fuente oficial del dígito verificador ([issue #14](https://github.com/leo860271-design/validador-formularios-afd/issues/14)).
4. **Redactar las demostraciones** de las Proposiciones 1–3.
5. **Escribir las 14 pruebas `todo`** y alcanzar la cobertura real ≥ 70 %.
6. **Hacer commits propios** cada integrante, desde su cuenta (observación 3).
7. **Redactar** todo lo marcado en amarillo en el informe, el artículo y la presentación, con los resultados finales.
8. **Verificar las 17 referencias** en catálogo, editorial o DOI y marcar ☑ en `referencias.md`.
9. **Completar el Anexo B**: la columna «Cómo se verificó» y la fila de ChatGPT (el asistente no sabe dónde se usó).
10. **Anexo A** (coevaluación) y **firmas**: solo los integrantes.
11. **Anexo C**: confirmar la observación 4 con el acta y la escritura de los nombres.
12. **Recapturar** las figuras de la interfaz con el núcleo funcionando.
13. **Subir la entrega al aula virtual** (el asistente no publica fuera del repositorio).

## 8. Bloqueos registrados

| Bloqueo | Efecto | Cómo resolverlo |
|---|---|---|
| La API de Google Books respondió HTTP 429 en todos los intentos | Referencias sin verificar en línea | Verificación manual (punto 8) |
| No hay LaTeX en el entorno | `articulo-ieee.tex` sin compilar | Compilar en Overleaf con IEEEtran |
| La CLI de GitHub solo admite la API REST (GraphQL rechazado) | No se pudo actualizar el tablero de GitHub Projects | Mover las tarjetas a mano |
| Núcleo sin implementar (restricción académica) | Validación, cobertura y tiempos del AFD sin resultados | Punto 2 |
| Se desconoce dónde se usó ChatGPT | Fila incompleta en el Anexo B | Punto 9 |

## 9. Instrucciones exactas para revisar y preparar la entrega

1. Todos los PR del asistente ya están fusionados. Leer este archivo y `docs/final/README.md`.
2. Abrir los PDF de `docs/final/pdf/` para ver cómo quedan las plantillas; editar siempre los `.docx` y el `.pptx`, no los PDF.
3. Actualizar la copia local:
   ```bash
   git checkout main
   git pull
   npm ci
   ```
4. Comprobar que todo compila y ver el estado real de las pruebas:
   ```bash
   npm run typecheck
   npm run build
   npm test
   ```
5. Implementar el núcleo siguiendo `docs/guias/guia-cierre.md` (prioridades P0–P5), cada integrante en su rama (`git checkout -b feature/<tarea>`), con PR revisado por otro integrante.
6. Repetir el punto 4 hasta tener 0 omitidas, 0 `todo` y cobertura ≥ 70 %. Ejecutar `npm run medir` y copiar la tabla al informe.
7. Recapturar las figuras (ver `docs/final/README.md`).
8. Abrir `docs/final/informe/Informe-Final-Grupo10.docx` en Word, completar lo marcado en amarillo, borrar la sección «Guía de extensión», actualizar el índice (clic derecho → *Actualizar campos*) y comprobar que queden entre 20 y 30 páginas.
9. Completar el artículo (Word o Overleaf) y la presentación; ensayar la demostración con `npm run dev`.
10. Completar y firmar los Anexos A, B y C; verificar las referencias.
11. Exportar el informe y el artículo a PDF y revisarlos antes de subirlos al aula virtual.
