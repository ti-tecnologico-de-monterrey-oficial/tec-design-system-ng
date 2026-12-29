---
name: applying-bamboo-chart-js-numerical-data-visualization
description: Applies the Bamboo pattern for Chart.js numerical data visualization. Use it when designing, reviewing, or implementing simple charts for comparisons, trends, and quantitative information on web or mobile.
---

# Applying the Bamboo Pattern for Chart.js Numerical Data Visualization

## Source of truth

Consult the official pattern before making decisions:
https://bamboo.tec.mx/latest/patterns/uso-de-chart-js-para-representacion-de-datos-numericos/descripcion-general-PyTenXbl

If this skill and the official page differ, follow the official page.

## Scope

Use this pattern for simple numerical visualizations that clarify comparisons, categories, or trends and communicate more effectively than a table.

Do not use it for:
- Simple data that is clearer as text or a table.
- Cases where exact precision is critical and must not depend on hover or other interaction.
- Visualizations without a clear objective or whose graphical representation could mislead.
- Advanced analytics, complex dashboards, or intensive data processing; prefer specialized BI tools such as Microsoft Power BI.

## Procedure

1. Define the information objective and select the Chart.js chart type accordingly. For example, use a line chart for change over time with dates on the X axis.
2. Do not use more than one chart type to represent the same dataset in the same view.
3. Show labels, units, and sufficient context without requiring a Tooltip. Keep axes, labels, and values legible.
4. Differentiate multiple series clearly using color and a Legend.
5. Use interaction, such as hover or selection, to show precise values through Tooltips and highlight the active element without overcrowding the main visualization.
6. Structure the chart in an appropriate Card, section, or Global container. Use Chart.js for rendering and dataset management, with Labels, Legend, and Tooltip as needed.
7. Keep Bamboo charts limited to basic visualizations that complement the interface. Use specialized analytical platforms for complex exploration, reporting, or large-scale data needs instead of treating Bamboo as an advanced visualization library.
8. On web, adapt charts to the container width without horizontal scrolling. Keep supporting legends, labels, and tooltips from hiding the main data visualization.
9. When several charts share a web screen, maintain consistent visual scale and hierarchy for comparison. Update chart information without changing its structure or causing unexpected layout shifts.
10. On mobile, prioritize the most relevant information and reduce secondary elements when space is limited. Use the available screen width with an aspect ratio that preserves readability.
11. Avoid multiple complex charts in one mobile view; organize them vertically when needed. Support essential interactions such as tapping to inspect values, with elements that are easy to select on touchscreens.
12. Follow current Bamboo chart guidance and Chart.js documentation for responsive behavior. Do not invent component properties or numerical chart specifications.

## Avoid

- Charts with no labels, units, or explanatory context.
- Depending exclusively on tooltips to explain the data.
- Different chart types for the same dataset within one view.
- Illegible axes, obscured data, or unexpected layout changes during updates.
- Replacing specialized BI platforms with complex analytical interfaces built from Bamboo charts.
- Crowding mobile screens with multiple complex visualizations.

## Final checklist

Verify that:
- The visualization has a clear objective and an appropriate chart type.
- Each dataset uses only one chart type per view.
- Labels, units, context, and series identification remain understandable without interaction.
- Tooltips reinforce precise values without hiding the main visualization.
- Charts adapt to web containers and mobile screens while preserving readability.
- Complex analytical requirements are directed to an appropriate specialized platform.

At the end of an implementation or review, briefly summarize the chart's objective, visible context, responsive behavior, and any need for specialized analytics tooling.
