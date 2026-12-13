# Plantilla del artículo técnico (formato IEEE)

> Coordinación: Diego Shagnay. Redacción: todo el grupo.
> Usar la **plantilla oficial de conferencia de IEEE** (Word o LaTeX), descargada del sitio de IEEE,
> o la que indique la docente. Este archivo solo planifica el contenido.
> Extensión habitual: 4–6 páginas a doble columna (confirmar con la docente).
> Referencias en **estilo IEEE** (numéricas [1], [2]…), a diferencia del informe (APA 7).

| Sección IEEE | Contenido | Longitud orientativa | Fuente en el repositorio |
|---|---|---|---|
| Title | Título en inglés o español (confirmar), ≤ 15 palabras | — | — |
| Authors | Seis integrantes, afiliación (ESPOCH, FIE, Carrera de Ingeniería de Software), correo institucional | — | README |
| Abstract | Problema, método (AFD, producto, U5), resultados reales, conclusión; 150–250 palabras | 1 párrafo | — |
| Index Terms | 4–6 palabras clave | 1 línea | — |
| I. Introduction | Motivación, contribución, organización del artículo | ½ pág. | Informe §1 |
| II. Theoretical Background | AFD, δ*, lenguajes regulares, intersección, ℤ₁₀ | ¾ pág. | Informe §3 |
| III. Formal Model | M₁–M₄ (una tabla y un diagrama representativos), Proposiciones con demostración resumida | 1 pág. | `docs/modelo/` |
| IV. Implementation | Arquitectura, correspondencia, complejidad | ¾ pág. | `docs/arquitectura.md` |
| V. Evaluation | Pruebas, cobertura, mediciones de tiempo **reales** | ½–¾ pág. | `tests/README.md`, `docs/evidencias/` |
| VI. Conclusions | Conclusiones y trabajo futuro | ¼ pág. | Informe §9 |
| References | Estilo IEEE, mismas obras verificadas que el informe | — | `plantilla-informe.md` |

Ejemplo de formato IEEE de una referencia (convertir cada obra verificada):
`[1] K. H. Rosen, Discrete Mathematics and Its Applications, 8th ed. New York, NY, USA: McGraw-Hill Education, 2019.`
