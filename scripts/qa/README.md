# QA de diseño antes de publicar

Herramientas para comparar Figma con Storybook **local** de Bamboo. El agente
consulta Figma MCP y Code Connect; el ejecutor mide el DOM con Playwright y usa
Figma REST para generar el reporte PDF. El CLI no ejecuta un modelo ni comparte
la autenticación OAuth del MCP.

Consultar la [guía para desarrolladores](../../docs/QA_AGENT.md) y el
[procedimiento del agente](../../skills/qa-design/SKILL.md).

## Primera prueba sin credenciales

Desde la raíz, con dependencias y navegador instalados:

```powershell
npm exec nx run qa-design:test
npm exec nx run qa-design:smoke -- --keep-report
```

El smoke verifica diferencias, coincidencias y una galería pendiente. Conserva
un PDF de demostración y `resultado.json` en `outputs/qa-demo/<fecha>/`. La
referencia Figma es simulada; las capturas y medidas del navegador son reales.
No es una auditoría de los componentes Bamboo.

## Auditoría real

1. Iniciar `npm run storybook:angular` y esperar su compilación.
2. Pedir al agente que lea `skills/qa-design/SKILL.md` y revise el nodo Figma
   contra Storybook local. Identificará la historia y las conexiones disponibles.
3. Para generar el PDF automáticamente, configurar `FIGMA_ACCESS_TOKEN` privado
   y ejecutar `qa-design:audit` con ambos enlaces según la guía.

El CLI necesita una historia individual. Un resultado parcial o bloqueado nunca
equivale a aprobación. No incluir tokens, reportes generados ni cambios a mappings
de otros trabajos en el commit de esta herramienta.
