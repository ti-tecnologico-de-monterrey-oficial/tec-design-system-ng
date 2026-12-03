# QA de diseño con Figma y Storybook local

Flujo de revisión visual de Bamboo antes de publicar. Las instrucciones del
agente investigan Figma MCP y Code Connect; los scripts ejecutan tareas
deterministas y generan evidencia con REST y Playwright. Se reutiliza el motor
existente de `.agents/skills/design-audit/scripts/`, sin cambiar su alcance.

## Índice

- [Requisitos](#requisitos)
- [Primera prueba sin credenciales](#primera-prueba-sin-credenciales)
- [Configurar Figma](#configurar-figma)
- [Preparar Storybook local](#preparar-storybook-local)
- [Usar el agente](#usar-el-agente)
- [Usar la terminal](#usar-la-terminal)
- [Alcance](#alcance)
- [Resultados](#resultados)
- [Problemas frecuentes](#problemas-frecuentes)
- [Mantenimiento y PR](#mantenimiento-y-pr)
- [Archivos](#archivos)

## Requisitos

- Checkout completo del repositorio. No copiar solo `scripts/qa`: importa módulos
  del motor compartido. Trabajar desde la raíz.
- Node.js 24 (como el CI actual), npm y dependencias del workspace instaladas
  según el lockfile (`npm ci` en un checkout coherente). No se añaden dependencias.
- Navegador Chromium de Playwright, Chrome de Windows/macOS o Edge de Windows.
  El ejecutor busca las ubicaciones soportadas; usar `DESIGN_AUDIT_CHROME_PATH`
  para indicar otra ruta. Para instalar Chromium una vez:

```powershell
npm exec playwright install chromium
```

## Primera prueba sin credenciales

```powershell
npm exec nx show project qa-design -- --json
npm exec nx run qa-design:test
npm exec nx run qa-design:smoke -- --keep-report
```

El smoke levanta un servidor temporal local y simula Figma, manteniendo navegador,
DOM y PDF reales. Comprueba tres escenarios: diferencia de fondo azul/rojo,
coincidencia medida y galería ambigua pendiente. `--keep-report` conserva un PDF
marcado como demostración y `resultado.json` en `outputs/qa-demo/<fecha>/`.
Sin esa opción limpia los resultados temporales. Esto no valida autenticación
MCP ni componentes reales de Bamboo.

## Configurar Figma

Son dos accesos independientes:

| Uso                | Autenticación                                | Resultado                                           |
| ------------------ | -------------------------------------------- | --------------------------------------------------- |
| Agente + Figma MCP | Conexión autorizada en el cliente compatible | Contexto, capturas y mappings remotos disponibles   |
| CLI + Figma REST   | `FIGMA_ACCESS_TOKEN` del entorno o `.env`    | Lectura del nodo, renders y reporte con medidas DOM |

El endpoint remoto está en `.mcp.json`: `https://mcp.figma.com/mcp`. Configurarlo
en el cliente si no importa ese archivo y completar su autorización. Guardar la
URL no prueba que esté conectado: comprobar herramientas disponibles y acceso
al archivo. No confundir este servidor con Supernova/Bamboo MCP.

El agente usa `get_design_context`, `get_code_connect_map` y `get_screenshot`
cuando estén expuestos. Puede usar `get_metadata` para selecciones grandes y
`get_variable_defs` para tokens. Debe respetar el esquema real de las herramientas.
Para conexiones Angular, revisar la etiqueta `Angular` de
`code-connect-batch/figma.config.json`; no aplicar sus snippets a React.

El CLI necesita un token REST de lectura con permiso `file_content:read` y acceso
al archivo. Configurarlo de forma privada en el entorno o `.env`, que está
ignorado por Git. Nunca usarlo en argumentos, logs, capturas o el PR. Si ya se
dispone de un token OAuth emitido, `FIGMA_AUTH_TYPE=oauth` cambia el tipo de
autenticación REST; no implementa emisión ni renovación OAuth. El proceso Node
no hereda credenciales del MCP.

## Preparar Storybook local

```powershell
npm run storybook:angular
```

Mantener el servidor en otra terminal. Angular está configurado actualmente en
`http://localhost:4400`; confirmar target y puerto mediante
`npm exec nx show project ui-angular -- --json`. Esperar compilación y acceso a
`http://localhost:4400/index.json`, verificando que pertenece al mismo checkout.
Un proceso activo o un porcentaje de compilación no demuestran que la historia
pueda abrirse. Tras correcciones, esperar recompilación y medir de nuevo.

Si aparecen errores por una copia interna `_shared` desactualizada, ejecutar
por separado `npm exec nx run ui-angular:sync-shared` y reiniciar Storybook.
Este flujo no modifica `package.json` para añadir sincronizaciones.

Para descubrir IDs reales de historias en PowerShell:

```powershell
$qaIndex = Invoke-RestMethod 'http://localhost:4400/index.json'
$qaIndex.entries.PSObject.Properties.Value |
  Where-Object { $_.type -eq 'story' -and $_.title -like '*Button*' } |
  Select-Object id, title, name
```

Cambiar el filtro por el componente revisado. No deducir IDs por nombre. Para
React, consultar sus targets y puerto propios. El flujo usa Storybook local por
defecto; no requiere publicar en Chromatic. Un destino remoto requiere petición
expresa.

## Usar el agente

En un cliente que cargue las instrucciones del repositorio:

```text
Usa $qa-design para auditar este componente de Figma: <URL con node-id>
contra el Storybook local de este repositorio.
Consulta Figma MCP y Code Connect y entrega hallazgos y cobertura pendiente.
```

Si el cliente no descubre el nombre, pedir explícitamente que lea
`skills/qa-design/SKILL.md` y ejecute el procedimiento. No se instala un agente
global mediante npm. Para permitir cambios, añadir «corrige las diferencias y
vuelve a verificar»; por defecto solo audita y reporta.

El agente resuelve la historia por componente, fuente, controles y variante,
confirma mappings y registra tema, estado y viewport. Una conexión identifica
código; no demuestra fidelidad visual ni publicación de un mapping local.
Las parejas ambiguas y las propiedades sin evidencia quedan pendientes.

## Usar la terminal

```powershell
npm exec nx run qa-design:plan -- --figma="https://www.figma.com/design/FILE?node-id=1-2"
npm exec nx run qa-design:audit -- --figma="https://www.figma.com/design/FILE?node-id=1-2" --storybook="http://localhost:4400/?path=/story/components-example--default"
```

`FILE`, `1-2` y `components-example--default` son marcadores: reemplazarlos por
el enlace real y un ID de `index.json`.

- `plan` busca archivo y nodo exactos en comentarios `url`, `source` y `component`
  de `code-connect-batch/*.figma.ts`. No necesita token ni ejecuta templates.
  Comprueba si existe la fuente local; no confirma publicación remota. Una
  instancia puede tener un maestro conectado sin coincidencia local exacta.
- `audit` es un ejecutor sin prompts y con navegador sin ventana. Usa REST +
  Playwright, no llama al MCP. Requiere una historia individual y un token propio;
  falla explícitamente si falta acceso. No inicia servidores ni publica builds.
- Las URLs conservan `args` y `globals`. Copiar la URL tras seleccionar controles
  y tema en Storybook. El CLI no activa automáticamente hover/pressed, no genera
  combinaciones de controles y no equivale a ejecutar todas las funciones `play`.
- Para documentación con varias historias, el agente descubre y ejecuta cada
  caso. Las galerías con varias instancias quedan pendientes hasta asociarlas
  individualmente con evidencia de variante, estado y tema.

Si solo hay autenticación MCP, el agente puede comparar valores explícitos de
sus respuestas con medidas DOM y entregar una tabla. No puede afirmar que el
CLI recibió esas respuestas ni que generó un PDF. Si tampoco hay acceso al DOM,
el resultado es parcial o bloqueado.

## Alcance

| Se compara              | Condición                                                          |
| ----------------------- | ------------------------------------------------------------------ |
| Font size y font weight | Valores medidos; tolerancia numérica predeterminada de 1           |
| Colores                 | Comparación exacta de los colores soportados por el motor          |
| Padding                 | Lados con datos medibles                                           |
| Separaciones y márgenes | Geometría de los elementos asociados; Figma no define márgenes CSS |

Quedan fuera font-family, width, height, line-height, radios, sombras, opacidad
y grosor de borde. El motor respeta límites de instancias anidadas en templates.
Evalúa botones principales y excluye botones anidados y su contenido. No
certifica accesibilidad, funcionalidad, rendimiento ni todos los estados.

`AUDIT_TOLERANCE_PX` admite 0 a 100, con valor predeterminado de 1, también para
font weight. Registrar una tolerancia distinta y no ampliarla para ocultar
diferencias. Limitar Figma al nodo solicitado y sus descendientes; no consultar
padres o hermanos para completar referencias fuera del alcance.

## Resultados

Una ejecución que llega a medir guarda `summary.json` en
`dist/design-audit/<fecha>/`. Solo genera `reporte.pdf` si hay hallazgos con
capturas; conserva los resultados anteriores. Un bloqueo previo a medir puede
no producir archivos. Los reportes generados no se versionan.

| Código de salida | Significado                                                                          |
| ---------------- | ------------------------------------------------------------------------------------ |
| 0                | Sin diferencias en las propiedades medidas y sin pendientes registrados por el motor |
| 1                | Diferencias medidas, sin pendientes registrados por el motor                         |
| 2                | Bloqueo, error o cobertura parcial; puede haber diferencias medidas                  |

El JSON incluye estado, versión Figma, enlaces, origen de las medidas, casos,
referencias sin pareja y ruta del PDF. Cada caso medido registra propiedades
revisadas, viewport, hallazgos y capas pendientes. Cada hallazgo contiene capa,
propiedad, esperado, encontrado y recomendación.

`publishedMappingVerified` es `false` en el CLI: una verificación remota del
agente se documenta por separado. «Sin diferencias» solo describe lo medido;
no equivale a cobertura total. Cero diferencias con capas pendientes sigue
siendo parcial. El PDF incluye capturas comparativas y hallazgos numerados,
sin severidades ni recomendaciones genéricas basadas en píxeles.

## Problemas frecuentes

| Síntoma                               | Acción                                                                      |
| ------------------------------------- | --------------------------------------------------------------------------- |
| No aparecen herramientas Figma        | Revisar carga del servidor y autorización del cliente                       |
| Falta `FIGMA_ACCESS_TOKEN`            | Configurar acceso REST privado; la conexión MCP no lo sustituye             |
| `ENOTFOUND`                           | Revisar DNS/conectividad; no demuestra un token inválido                    |
| 401/403                               | Revisar vigencia, permisos y acceso al archivo                              |
| 429                                   | Respetar el plazo indicado antes de repetir                                 |
| `ECONNREFUSED` o timeout local        | Revisar servidor, puerto, checkout y errores de compilación                 |
| Tipos o exports de `_shared` ausentes | Ejecutar `ui-angular:sync-shared` por separado; revisar fuentes si persiste |
| Historia inexistente                  | Elegir una entrada `type: story` de `index.json`                            |
| Galería pendiente                     | Asociar instancias por variante y estado; no forzar una pareja              |
| Sin PDF                               | Revisar mediciones, diferencias, fallo de render y código de salida         |

## Mantenimiento y PR

```powershell
npm exec nx run qa-design:test
npm exec nx run design-audit:test
npm exec nx run qa-design:smoke
git diff --check
```

Las pruebas locales no sustituyen una auditoría real con Figma autenticado.
Mantener esta guía, el [README](../scripts/qa/README.md), el procedimiento del
agente y los scripts alineados. La herramienta no añade un job de CI propio.

Crear la rama desde `develop` actualizado. Si existe ticket Jira, usar su clave
exacta como nombre de rama y enlazarlo; no inventar claves para trabajos sin
ticket y acordar la rama con el responsable. Abrir el primer PR a `feature-prod`.
Tras revisión, integración y visto bueno de QA, abrir el segundo PR desde la
misma rama a `develop` y conservarla hasta su integración.

Usar `.github/pull_request_template.md`: cambios, evidencia y verificaciones
efectivamente ejecutadas. Registrar `.stories.ts` y Chromatic como no aplicables
para cambios exclusivos de herramientas; no marcar E2E de apps ni validación
Figma como completadas sin ejecutarlas. Los scripts genéricos `npm run test` y
`npm run e2e` de la plantilla no están definidos en este workspace: indicar los
targets reales utilizados.

Cuando corresponda evidencia visual, guardar las capturas en Descargas, subirlas
como adjuntos a GitHub e incrustarlas en Visuals de cada PR aplicable. Comprobar
que se rendericen en el PR publicado antes de marcar la evidencia completa.
Si falla una vía de carga, probar otra autorizada; si el acceso lo impide,
conservar las capturas y documentar el paso pendiente. Los archivos personales
de instrucciones permanecen fuera de los commits.

Mantener fuera del PR los mappings de otras tareas, `.env`, PDFs, capturas y JSON
generados. No usar `git add .` en un checkout con cambios ajenos. El workflow
actual de Wiki busca README en `projects/ds-ng/src/lib/`; no publica esta guía.
No hace falta inventar una story de componente para documentar la herramienta.

## Archivos

| Ruta                                   | Responsabilidad                           |
| -------------------------------------- | ----------------------------------------- |
| `skills/qa-design/SKILL.md`            | Procedimiento del agente                  |
| `scripts/qa/README.md`                 | Entrada para desarrolladores              |
| `scripts/qa/options.mjs`               | Argumentos y enlaces                      |
| `scripts/qa/browser.mjs`               | Selección de navegador                    |
| `scripts/qa/code-connect.mjs`          | Resolución de mappings locales            |
| `scripts/qa/audit.mjs`                 | Medidas, capturas, PDF y resumen          |
| `scripts/qa/qa.test.mjs`               | Pruebas de argumentos y resolución        |
| `scripts/qa/smoke.mjs`                 | Integración offline y demostración        |
| `scripts/qa/project.json`              | Targets Nx sin caché                      |
| `.agents/skills/design-audit/scripts/` | Motor compartido de comparación y reporte |

Referencia de herramientas:
[Figma MCP - Tools and prompts](https://developers.figma.com/docs/figma-mcp-server/tools-and-prompts/).
