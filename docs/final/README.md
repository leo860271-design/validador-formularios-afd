# Entregables finales — Grupo 10

Estado general y pasos para la entrega: [`ESTADO-ENTREGA.md`](../../ESTADO-ENTREGA.md).

> **Todo lo de esta carpeta son estructuras editables, no documentos terminados.** Los datos que
> contienen (pruebas, PR, commits, tecnologías) son reales al 13 de diciembre de 2026. Lo marcado en
> **amarillo** o con `[Completar …]` es redacción propia del grupo: resumen, demostraciones, análisis,
> resultados finales y conclusiones.

| Archivo | Qué es | Estado | Responsable de completarlo |
|---|---|---|---|
| [`informe/Informe-Final-Grupo10.docx`](informe/Informe-Final-Grupo10.docx) | Informe (Word, A4, 22 páginas de estructura; meta 20–30) con carátula, índice, guía de extensión, secciones 1–7, referencias y anexos A–C | Plantilla con datos reales | Diego Shagnay (edición), cada integrante su sección |
| [`articulo/Articulo-IEEE-Grupo10.docx`](articulo/Articulo-IEEE-Grupo10.docx) | Artículo IEEE editable en Word (dos columnas) | Plantilla | Leo Concha, Giordan Macas |
| [`articulo/articulo-ieee.tex`](articulo/articulo-ieee.tex) | El mismo artículo en LaTeX (IEEEtran) para Overleaf | Plantilla **no compilada** (no había LaTeX en el entorno) | Ídem |
| [`presentacion/Defensa-Grupo10.pptx`](presentacion/Defensa-Grupo10.pptx) | Presentación de defensa, 17 diapositivas, notas del orador con el reparto | Plantilla | Todo el grupo |
| [`pdf/`](pdf/) | PDF de las tres plantillas, convertidos con LibreOffice para revisar el formato (el índice del informe sale vacío: se llena en Word) | Vista previa, **no** entregable | — |
| [`referencias.md`](referencias.md) | 17 referencias APA 7 y su estado de verificación | Sin verificar en línea | Cada integrante verifica las que cite |
| [`figuras/`](figuras/) | Arquitectura (PNG) y capturas de la interfaz (escritorio y móvil) | Capturas con el núcleo pendiente | Anthony Vinueza (recapturar al terminar el núcleo) |
| [`plantilla-informe.md`](plantilla-informe.md), [`plantilla-articulo-ieee.md`](plantilla-articulo-ieee.md) | Guías de contenido por sección (PR #11) | Guía | — |
| [`../anexos/`](../anexos/) | Anexos A (coevaluación), B (declaración de IA), C (observaciones) | Parcial: firmas, evaluaciones y verificaciones pendientes | Leo Concha |

## Regenerar los documentos

Los `.docx` y el `.pptx` se generan desde [`fuentes/`](fuentes/); los datos compartidos están en
[`fuentes/datos.cjs`](fuentes/datos.cjs). **Regenerar sobrescribe el archivo**: si ya editaron el
documento en Word o PowerPoint, no lo regeneren (o actualicen primero `datos.cjs` y vuelvan a pegar su texto).

```bash
npm install --no-save docx pptxgenjs playwright
node docs/final/fuentes/generar-informe.cjs
node docs/final/fuentes/generar-articulo.cjs
node docs/final/fuentes/generar-presentacion.cjs
```

- Al abrir el informe en Word, actualizar el índice: clic derecho sobre él → *Actualizar campos*.
- La presentación se generó con los colores del tema aplicados; si se regenera sin la variable
  `APLICAR_TEMA`, PowerPoint muestra la paleta estándar de Office hasta que se elija el tema en *Diseño → Variantes → Colores*.
- Capturas: `npm run build && npx vite preview --port 4176` y, en otra terminal, `node docs/final/fuentes/capturar-interfaz.cjs`.
- Figura de arquitectura: `node docs/final/fuentes/renderizar-figura.cjs docs/final/fuentes/arquitectura.html docs/final/figuras/arquitectura.png`.
- Playwright necesita su navegador la primera vez: `npx playwright install chromium`.
