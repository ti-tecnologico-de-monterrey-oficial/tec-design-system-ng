---
name: applying-bamboo-list-detail-display
description: Applies the Bamboo pattern for list-detail display. Use it when designing, reviewing, or implementing an interface for browsing a list and inspecting the selected item's details on web or mobile.
---

# Applying the Bamboo Pattern for List-Detail Display

## Source of truth

Consult the official pattern before making decisions:
https://bamboo.tec.mx/latest/patterns/visualizacion-de-lista-mas-detalle/descripcion-general-UuX69Pbs

If this skill and the official page differ, follow the official page.

## Scope

Use this pattern when list items have additional information, people review several items consecutively, and retaining the list context supports navigation or comparison without requiring a fully independent detail screen.

Do not use it for:
- Details requiring a broad or complex full-screen experience.
- Lists whose items have no additional information.
- Content whose quantity or structure makes simultaneous list and detail areas significantly restrict the information space.
- Long, independent workflows for each item.

## Procedure

1. On web with sufficient width, place the list in the left column and the selected item's details in the right column. Keep both areas visible while people navigate between items.
2. Use Container button or List group for selectable list items. Clearly identify the selected item visually.
3. Update the existing detail area whenever another item is selected, preserving the visible list on the wide web layout.
4. When no item is initially selected, show the pattern's empty state in the detail area using Vertical layout container.
5. Start from the recommended 50% list and 50% detail column proportions, then account for each column's content. A list with short text and extensive details may use a narrower list column and wider detail column.
6. When the web window becomes narrow, hide the right column and show only the list. Selecting an item may show only its detail with a way back to the list, or show the detail in a modal instead of navigating between sections.
7. On mobile, initially show only the list. Selecting an item may show a detail-only view with a return option or open the detail in a modal.
8. When returning to the list on mobile, retain the last selected item's visual selection until another item is selected.
9. Use Container button, List group, and Vertical layout container according to their current Bamboo documentation. Do not invent a breakpoint or component properties.

## Avoid

- Hiding the list while viewing details in the wide web layout.
- Forcing repeated navigation between separate list and detail screens when both columns can remain visible.
- Updating the selection without updating its details or visually identifying the selected item.
- Leaving the initial detail area without the defined empty state when nothing is selected.
- Applying equal column widths rigidly when content calls for another proportion.
- Losing the last selected item when returning to the mobile list.

## Final checklist

Verify that:
- Wide web layouts keep the list on the left and details on the right.
- Selection is visually clear and changes update the detail area.
- An empty state appears when there is no initial selection.
- Column proportions account for content, using 50% and 50% as the recommendation rather than an inflexible requirement.
- Narrow web and mobile layouts offer a detail return path or a modal.
- Returning to the mobile list preserves the previous selection.

At the end of an implementation or review, briefly summarize the column layout, selection behavior, initial empty state, and narrow-screen detail presentation.
