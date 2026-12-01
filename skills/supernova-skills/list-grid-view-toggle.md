---
name: applying-bamboo-list-grid-view-toggle
description: Applies the Bamboo pattern for switching between list and grid views. Use it when designing, reviewing, or implementing a collection that offers both presentations while preserving its information, filters, search, ordering, and navigation context.
---

# Applying the Bamboo Pattern for Switching Between List and Grid Views

## Source of truth

Consult the official pattern before making decisions:
https://bamboo.tec.mx/latest/patterns/cambio-entre-vista-de-lista-y-vista-de-cuadricula/descripcion-general-wDAC1WBr

If this skill and the official page differ, follow the official page.

## Scope

Use this pattern when the same collection benefits from both a detailed list presentation and a visual or compact grid presentation, such as catalogs, directories, search results, files, or products.

Do not use it for:
- Information that can only be represented appropriately in one of the two views.
- Collections where offering both views provides no meaningful benefit.
- Changes that navigate to another section or a completely different experience.
- Cases already handled by a more specific visualization-switching pattern or component.

## Procedure

1. Present two adjacent buttons that directly select list or grid view. Keep both options visible and available throughout interaction with the collection.
2. Use recognizable icons: `list` for the list view and `grid-view` for the grid view. Keep both buttons equal in dimensions, visual hierarchy, and interactive area.
3. Visually distinguish the active button using the treatment the official page calls Enabled. Give the inactive option the secondary appearance the page calls Disabled while preserving its documented role as an interactive alternative that can be selected. Consult the current component documentation rather than assuming these labels are API properties.
4. Place the selector near collection controls such as search, filters, and sorting. When recognizable icons and context are sufficient, omit visible text inside the buttons and provide accessible names and tooltips.
5. Allow only one selected view at a time. Update the presentation immediately when another view is selected, and keep the selector's visual state synchronized with the displayed content.
6. Preserve the same items and their content when switching. Retain applied filters, search criteria, and sorting, and avoid unnecessary page reloads or loss of navigation context.
7. Choose an initial default according to the information and context. If the experience supports remembering preferences, restore the last selected view when the person returns to the same section.
8. Keep switching immediate and avoid animations that make reading difficult or interrupt interaction.
9. Use vertically arranged, consistently aligned rows for the list view. Prioritize descriptive information, reading, and comparison when items have multiple attributes, without overwhelming each row.
10. Use columns and rows for the grid view when items are primarily identified through visual or summarized information. Keep item dimensions, alignment, spacing, and hierarchy consistent.
11. Adapt the grid's column count to the available space and the minimum size needed to display each item correctly. Do not hide important information or make it difficult to consult as space changes.
12. Use the relevant Bamboo components and follow their current APIs: Button, Icon, and Action Icon as documented, together with the components representing collection items. Do not invent component properties or platform-specific dimensions; consult the component documentation.

## Avoid

- Hiding one view option behind an additional interaction.
- Making the inactive view impossible to select.
- Changing the collection's information, filters, search, or sorting when switching.
- Using a view switch to navigate to a different experience.
- Introducing disruptive reloads or animations.
- Crowding list rows or shrinking grid items until important information becomes unreadable.

## Final checklist

Verify that:
- Both adjacent view options remain visible and selectable.
- The icons, accessible names, and tooltips make their purposes understandable.
- Exactly one option is selected and matches the displayed content.
- Switching is immediate and preserves information and context.
- List rows support reading and comparison.
- Grid columns adapt to the available space without hiding important information.
- Any supported view preference is restored consistently.

At the end of an implementation or review, briefly summarize how the view selector works and what information and context are preserved when switching.
