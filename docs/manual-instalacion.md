# Manual de instalación y ejecución

## 1. Requisitos

| Herramienta | Versión | Comprobar con |
|---|---|---|
| Node.js | 22.12 o superior | `node -v` |
| npm | incluido con Node.js | `npm -v` |
| Git | cualquiera reciente | `git --version` |
| Navegador | Chrome, Firefox o Edge actuales | — |

No se necesita base de datos, servidor externo ni cuenta de usuario.

## 2. Obtener el código

```bash
git clone https://github.com/leo860271-design/validador-formularios-afd.git
```

```bash
cd validador-formularios-afd
```

## 3. Instalar dependencias

```bash
npm ci
```

`npm ci` instala exactamente las versiones de `package-lock.json`. Usar `npm install` solo para agregar o actualizar una dependencia (y justificarlo en el PR).

## 4. Ejecutar en modo desarrollo

```bash
npm run dev
```

Abrir la dirección que muestra la consola (por defecto http://localhost:5173). Los cambios en `src/` se recargan solos.

## 5. Comprobaciones

| Comando | Qué hace |
|---|---|
| `npm run typecheck` | Verifica los tipos de TypeScript (incluye el contrato del núcleo) |
| `npm test` | Ejecuta las pruebas de `tests/` y mide la cobertura del núcleo (umbral 70 %) |
| `npm run test:watch` | Pruebas en modo observación mientras se programa |
| `npm run build` | Verificación de tipos + compilación de producción en `dist/` |
| `npm run preview` | Sirve la compilación de `dist/` para revisarla |
| `npm run medir` | Mide el tiempo de validación para n = 10 … 100 000 (sección de resultados del informe) |

El reporte de cobertura se abre en `coverage/index.html`. En GitHub Actions se publica como artefacto `cobertura` de cada ejecución.

## 6. Problemas frecuentes

| Síntoma | Solución |
|---|---|
| `Unsupported engine` o errores de sintaxis al instalar | Actualizar Node.js a 22.12 o superior |
| El puerto 5173 está ocupado | `npm run dev -- --port 5174` |
| Un campo dice “Pendiente de implementación” | Es normal hasta que el núcleo exporte ese autómata o función (ver `docs/guias/contratos-nucleo.md`) |
| Pruebas “skipped” con `[PENDIENTE]` | Esperan una exportación del núcleo; no cuentan como aprobadas (ver `tests/README.md`) |
| `npm test` falla por cobertura | Falta probar código del núcleo; agregar pruebas, **no** bajar el umbral |
