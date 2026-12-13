# Plan de trabajo y distribución de contribuciones

> Responsable: Leo Concha (seguimiento) y Diego Shagnay (repositorio).
> Requisito: **al menos 20 commits reales distribuidos entre los seis integrantes**. Los commits hechos
> con IA (autor “Claude”) **no** cuentan como contribución de un integrante y se declaran en el Anexo B.
> Cada integrante hace sus commits con su propia cuenta, desde su computador, sobre trabajo propio.

## 1. Configuración de cada integrante (una vez)

```bash
git config --global user.name "Nombre Apellido"
```

```bash
git config --global user.email "correo-asociado-a-github@ejemplo.com"
```

Usar el mismo correo que la cuenta de GitHub, para que los commits aparezcan en su perfil.

## 2. Flujo por tarea

```bash
git switch main
```

```bash
git pull
```

```bash
git switch -c feature/<tema-corto>
```

Trabajar, luego:

```bash
git add <archivos>
```

```bash
git commit -m "tipo(alcance): descripción en presente"
```

```bash
git push -u origin feature/<tema-corto>
```

Abrir el PR en GitHub con la plantilla, enlazar el issue (`Relacionado con #N` o `Closes #N`) y pedir revisión a otro integrante. Fusionar con **“Create a merge commit”**.

## 3. Tareas con commits sugeridos (mínimo 4 por integrante → 24)

| Integrante | Issue | Tareas que producen commits propios |
|---|---|---|
| Leo Concha | #1 | 1) Completar Anexo C con el acta real. 2) Corregir carátula/identificación del grupo. 3) Actualizar el tablero y registrar el seguimiento semanal en este archivo. 4) Ejecutar `npm run medir` cuando exista el núcleo y llevar la tabla al informe (§6). 5) Revisión final del informe. |
| Giordan Macas | #2 | 1) M₁ transcrito y aprobado. 2) M₂ formalizado. 3) M₃ formalizado. 4) M₄ y sus componentes. 5) Demostración P1. 6) Demostración P2. 7) Enunciado y demostración P3. |
| Matthew De la Cruz | #3 | 1) `alphabet.ts`. 2) `dfa.ts` (`delta`, `deltaEstrella`). 3) `ejecutar` con traza. 4) `product.ts`. 5) M₁ y M₂ en `src/automata`. 6) M₃ y M₄. 7) `passwordMatch.ts`. 8) Pseudocódigo y complejidad. |
| Anthony Vinueza | #4 | 1) Revisar y ajustar la interfaz del PR #9 (textos, estilos, accesibilidad). 2) Integrar los AFD reales y revisar cada diagrama. 3) Exportar diagramas como imagen para el informe (`cy.png()`). 4) Capturas de la interfaz en `docs/evidencias/`. |
| Cristian Cruz | #5 | 1) Completar casos de M₂. 2) Casos de M₃. 3) Casos de M₄. 4) Prueba de P3. 5) Trazas a mano de `docs/modelo/` como pruebas. 6) Evidencias de `npm test` y cobertura. |
| Diego Shagnay | #6 | 1) Revisar README y manuales. 2) Informe: marco de redacción y referencias verificadas. 3) Artículo IEEE. 4) Subir informe y fuentes a `docs/final/`. 5) Registro de evidencias del trabajo colaborativo. |

## 4. Control del avance

Contar commits por autor (en la rama `main`, excluyendo fusiones):

```bash
git shortlog -sne --no-merges main
```

| Fecha de corte | Leo | Giordan | Matthew | Anthony | Cristian | Diego | Total |
|---|---|---|---|---|---|---|---|
| | | | | | | | |

## 5. Dependencias entre tareas

```mermaid
flowchart LR
  G[Giordan: tablas aprobadas] --> M[Matthew: autómatas en src/automata]
  M2[Matthew: dfa.ts y product.ts] --> M
  M --> A[Anthony: integración visual]
  M --> C[Cristian: casos y cobertura ≥ 70 %]
  G --> P[Giordan: demostraciones]
  P --> C
  C --> D[Diego: informe §7 y artículo]
  A --> D
```

El camino crítico es **tablas aprobadas → núcleo → pruebas con cobertura**. Las PR #8 (contratos)
y #9 (interfaz) dejan listo todo lo demás para que, en cuanto el núcleo exporte cada función,
la interfaz y las pruebas se activen sin cambios.
