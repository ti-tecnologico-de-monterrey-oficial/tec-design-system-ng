---
name: qa-design
description: Auditar QA visual de Bamboo contra Figma y Storybook local antes de publicar, mediante Figma MCP, Code Connect y mediciones DOM. Usar para revisar fidelidad de componentes, comparar diseño e implementación o generar reportes de ajustes. Corregir y volver a verificar solo cuando se solicite.
---

# Agente QA de Bamboo

Ejecutar la auditoría de principio a fin: delimitar casos, descubrir herramientas,
consultar diseño y conexiones, localizar implementación, medir y entregar evidencia.
Leer [la guía operativa](../../docs/QA_AGENT.md) para comandos y limitaciones.
Reutilizar el motor de `.agents/skills/design-audit/scripts/` sin alterar sus reglas
para conseguir un resultado favorable.

## 1. Preparar el caso y el entorno local

- Reutilizar enlaces y alcance de la solicitud. Pedir solo el nodo Figma con
  `node-id` o un dato indispensable que no pueda obtenerse del repositorio.
  No pedir secretos en la conversación ni mostrar el contenido de `.env`.
- Leer las instrucciones del workspace y las instrucciones disponibles de
  `nx-workspace` antes de consultar proyectos. Descubrir targets con
  `npm exec nx show project <proyecto> -- --json`. Usar Nx para tareas.
- Usar Storybook local del checkout actual. Para Angular, confirmar el target
  `ui-angular:storybook` y su puerto (actualmente 4400). Reutilizar un servidor
  solo si se puede confirmar que pertenece al checkout; de lo contrario iniciarlo
  con `npm run storybook:angular`, conservando proceso y logs. Si `_shared`
  está desactualizado, ejecutar `npm exec nx run ui-angular:sync-shared` por
  separado. No modificar `package.json` para añadir sincronizaciones.
- Esperar la compilación y `index.json`; un proceso activo o un build que llega
  al 100% no demuestra que la historia pueda abrirse. Informar errores de acceso
  o compilación sin aprobar la implementación.
- Registrar archivo, nodo, componente, fuente, framework, historia, estado, tema y
  viewport. Limitar Figma al nodo elegido y sus descendientes; no consultar padres,
  hermanos u otras bibliotecas para rellenar referencias fuera del alcance.
- Auditar y reportar por defecto. Si se pide corregir, aplicar cambios locales
  relacionados y volver a medir. No publicar Storybook, mappings ni diseños.

## 2. Leer Figma MCP y Code Connect

1. Descubrir las herramientas Figma realmente expuestas. Verificar autenticación
   con `whoami` si está disponible. No confundir Figma MCP con los servidores
   de Supernova o Bamboo.
2. Consultar `get_design_context` para el nodo y framework reales. Leer
   `code-connect-batch/figma.config.json`: cuando el esquema admita
   `clientFrameworks`, usar su etiqueta (actualmente `Angular`) para obtener
   las conexiones correctas. No interpretar una conexión Angular como React.
3. Consultar `get_code_connect_map` para el mismo nodo si está disponible. Leer
   fuente, nombre y snippets devueltos; resolver la implementación local y sus
   inputs y stories reales. Un mapping no demuestra fidelidad visual ni vigencia.
4. Obtener `get_screenshot` como referencia visual. Usar `get_variable_defs` si
   hace falta resolver tokens; `get_metadata` para dividir una selección grande
   y consultar sus descendientes. No medir ni inferir CSS desde píxeles.
5. Cruzar el resultado con `npm exec nx run qa-design:plan -- --figma="URL"`.
   El plan busca coincidencia exacta de archivo y nodo en los comentarios de
   `code-connect-batch/*.figma.ts`, sin ejecutar los templates. Si el nodo es
   una instancia, seguir su relación con el maestro solo con evidencia de identidad
   y cuando esté dentro del alcance permitido.
6. Declarar discrepancias entre conexiones remotas y locales. No publicar ni
   editar conexiones por iniciativa propia. No presentar sugerencias como mappings
   confirmados ni un archivo local como conexión publicada.

Si falta una herramienta, continuar las comprobaciones independientes e indicar
qué falta. Nunca inventar respuestas MCP. Ante 401/403, revisar acceso sin repetir
indefinidamente; ante 429, respetar el plazo indicado y comunicar lo pendiente.

## 3. Asociar historias y medir

- Consultar `index.json` local e identificar historias por fuente, export,
  controles y variante. Resolver su URL sin exigírsela al usuario si puede
  obtenerse del componente. No sustituir el checkout por un build remoto salvo
  petición expresa.
- Comparar una referencia con una instancia cuando los enlaces definan ese par,
  aunque sus nombres difieran. Una galería requiere asociación individual por
  variante, estado, tema y argumentos. No reutilizar una referencia arbitraria.
- Renderizar la historia real; esperar contenido, fuentes e imágenes estables,
  fijar viewport y tema y desactivar animaciones. Leer estilos computados y
  geometría mediante Playwright o una herramienta con acceso al DOM.
- Comparar solo font size, font weight, colores, padding y separaciones/márgenes
  medidos. Derivar separaciones de la geometría: Figma no define márgenes CSS.
  Excluir font-family, width, height, line-height, radios, sombras, opacidad y
  grosor de borde. En templates, respetar los límites de instancias anidadas del
  motor. Evaluar botones principales; excluir botones anidados y su contenido.
- Mantener tolerancia numérica predeterminada de 1 y comparación exacta de los
  colores soportados. Registrar otra tolerancia solicitada; no ampliarla para
  ocultar diferencias. No certificar accesibilidad ni QA funcional con este flujo.

## 4. Ejecutar y cerrar el ciclo

Preferir MCP para investigar contexto y conexiones. Para mediciones y PDF sin
prompts, usar `qa-design:audit` según la guía. El ejecutor usa REST + Playwright,
requiere `FIGMA_ACCESS_TOKEN` independiente y no consume respuestas ni OAuth MCP.

Si solo existe autenticación MCP, comparar los valores explícitos devueltos por
sus herramientas con valores DOM medidos y entregar una tabla. Registrar nodo,
selector, estado y origen de cada valor. Dejar pendientes las propiedades sin
datos exactos. No inventar un árbol REST ni afirmar que se generó un PDF.
Si tampoco hay acceso al DOM, entregar diagnóstico parcial o bloqueado.

En modo corrección, localizar la declaración CSS o input que causa la diferencia,
preferir los tokens existentes y limitar cambios al caso implicado. Ejecutar los
targets Nx pertinentes, esperar recompilación y volver a medir. Un test aprobado
no cierra un hallazgo visual sin nueva medición. Señalar decisiones que requieran
cambiar el diseño o una API pública.

## 5. Entregar evidencia verificable

- Estado: `bloqueado`, `parcial`, `diferencias` o `sin diferencias detectadas`.
- Alcance y procedencia: referencias, historias, estados, tema, viewport y datos
  de MCP, REST, DOM o fuente local.
- Tabla de hallazgos: capa/selector, propiedad, esperado, encontrado, ajuste y
  evidencia; sin severidades ni recomendaciones genéricas por píxeles.
- Cobertura: casos medidos, capas/propiedades pendientes y conflictos de mappings.
  «Sin diferencias» solo aplica a lo efectivamente medido.
- Enlaces al PDF y resumen solo si existen. En correcciones, indicar archivos
  cambiados y validaciones ejecutadas. Etiquetar cualquier demostración simulada.

Continuar mientras herramientas y datos permitan avanzar. Pedir ayuda solo por
un dato o acceso indispensable, sin detener inspecciones independientes.
