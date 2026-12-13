# Plantilla del informe final (20–30 páginas)

> Coordinación: Diego Shagnay. Revisión final: Leo Concha.
> Esta plantilla solo da **estructura, extensión orientativa y responsables**. Ajustar títulos y orden
> al Instructivo Fin de Ciclo si difieren. El texto lo redacta el grupo; no copiar contenido generado
> por IA sin verificarlo y declararlo en el Anexo B.
> Archivo final y fuentes: `docs/final/`.

## Formato general (verificar con el instructivo)

- Extensión del cuerpo: 20 a 30 páginas, sin contar anexos.
- Citas y referencias en APA 7.ª edición; mínimo 10 referencias, al menos 3 libros de Matemática Discreta.
- Figuras y tablas numeradas, con título y fuente.
- Ecuaciones numeradas cuando se citen (p. ej. definición de δ*).

## Estructura y presupuesto de páginas

| N.º | Sección | Págs. | Responsable principal | Insumos en el repositorio |
|---|---|---|---|---|
| — | Carátula (ESPOCH, FIE, Carrera de Ingeniería de Software, asignatura, **Grupo 10**, integrantes, docente, período, fecha) | 1 | Leo Concha | README (integrantes) — **verificar nombres y número de grupo** |
| — | Resumen / Abstract (150–250 palabras cada uno) y palabras clave | 1 | Diego Shagnay | — |
| — | Índices (contenido, figuras, tablas) | 1–2 | Diego Shagnay | — |
| 1 | Introducción: problema, justificación, alcance y limitaciones | 2 | Leo Concha | Anteproyecto |
| 2 | Objetivos (general y específicos) | 1 | Leo Concha | Anteproyecto |
| 3 | Marco teórico: alfabetos, cadenas, lenguajes; AFD y quíntupla; δ*; lenguajes regulares; cerradura bajo intersección; aritmética modular (U5) | 4–5 | Giordan Macas | Libros de referencia |
| 4 | Modelo matemático: formalización de M₁–M₄, tablas de transición, diagramas, trazas a mano | 5–6 | Giordan Macas | `docs/modelo/M*.md` |
| 5 | Proposiciones y demostraciones (P1, P2, P3) | 3–4 | Giordan Macas | `docs/modelo/proposiciones.md` |
| 6 | Diseño e implementación: arquitectura, correspondencia formalismo ↔ software, pseudocódigo, complejidad | 3–4 | Matthew De la Cruz, Anthony Vinueza | `docs/arquitectura.md`, `docs/modelo/correspondencia.md`, `docs/modelo/pseudocodigo-complejidad.md` |
| 7 | Pruebas y resultados: estrategia, casos, resultados reales de `npm test`, cobertura, mediciones de tiempo | 3 | Cristian Cruz | `tests/README.md`, `coverage/`, `docs/evidencias/` |
| 8 | Gestión del proyecto: roles, tablero, ramas, PR, distribución de commits | 1–2 | Diego Shagnay | `docs/seguimiento/plan-trabajo.md`, historial de Git |
| 9 | Conclusiones y recomendaciones (una conclusión por objetivo específico) | 1 | Todo el grupo | — |
| — | Referencias (APA 7) | 1–2 | Diego Shagnay | sección siguiente |
| — | Anexo A: coevaluación; Anexo B: declaración de IA; Anexo C: matriz de observaciones (primer anexo) | — | Leo Concha | `docs/anexos/` |

## Lista de verificación antes de entregar

- [ ] Todas las tablas δ del informe coinciden con `src/automata/*`.
- [ ] Las cifras de pruebas y cobertura son las de una ejecución real (captura con fecha en `docs/evidencias/`).
- [ ] Ninguna referencia citada sin haberla consultado.
- [ ] Anexo B completo, con la columna “Cómo se verificó” llena.
- [ ] Anexo C con todas las observaciones del acta.
- [ ] Carátula con “Grupo 10” y nombres correctos.
- [ ] URL del repositorio en la sección 8 y en la carátula o en el resumen.

## Referencias candidatas (VERIFICAR antes de citar)

Obras reales y conocidas sugeridas como punto de partida. El grupo debe **consultar físicamente o en
línea cada una**, confirmar edición, año y editorial del ejemplar que use (biblioteca ESPOCH,
biblioteca virtual) y ajustar la referencia. No citar una obra que no se haya leído.

Libros de Matemática Discreta (mínimo 3):

1. Rosen, K. H. (2019). *Discrete mathematics and its applications* (8th ed.). McGraw-Hill Education. — Existe traducción al español (*Matemática discreta y sus aplicaciones*); citar la edición consultada.
2. Johnsonbaugh, R. (2018). *Discrete mathematics* (8th ed.). Pearson. — Existe traducción (*Matemáticas discretas*).
3. Grimaldi, R. P. (2004). *Discrete and combinatorial mathematics: An applied introduction* (5th ed.). Pearson Addison-Wesley.
4. Epp, S. S. (2020). *Discrete mathematics with applications* (5th ed.). Cengage Learning.

Teoría de autómatas:

5. Hopcroft, J. E., Motwani, R., & Ullman, J. D. (2007). *Introduction to automata theory, languages, and computation* (3rd ed.). Pearson Addison-Wesley.
6. Sipser, M. (2013). *Introduction to the theory of computation* (3rd ed.). Cengage Learning.
7. Rabin, M. O., & Scott, D. (1959). Finite automata and their decision problems. *IBM Journal of Research and Development, 3*(2), 114–125.

Software:

8. Franz, M., Lopes, C. T., Huck, G., Dong, Y., Sumer, O., & Bader, G. D. (2016). Cytoscape.js: A graph theory library for visualisation and analysis. *Bioinformatics, 32*(2), 309–311. https://doi.org/10.1093/bioinformatics/btv557

Pendientes de buscar por el grupo (no inventar datos):

9. Fuente **oficial** del algoritmo del dígito verificador de la cédula ecuatoriana (Proposición 3).
10. Documentación oficial usada: TypeScript, React, Vitest (formato APA para sitios web, con fecha de consulta).
11. Fuente sobre validación de formularios web o accesibilidad (p. ej. W3C), si se cita en la introducción.
