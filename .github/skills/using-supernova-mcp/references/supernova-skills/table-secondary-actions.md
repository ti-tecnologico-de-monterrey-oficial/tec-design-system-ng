---
name: applying-bamboo-table-secondary-actions
description: Applies the Bamboo pattern for secondary actions in tables. Use it when designing, reviewing, or implementing row actions represented by icons, tooltips, or an actions menu on web or mobile.
---

# Applying the Bamboo Pattern for Secondary Table Actions

## Source of truth

Consult the official pattern before making decisions:
https://bamboo.tec.mx/latest/patterns/acciones-secundarias-en-tablas/descripcion-general-hE2sv3ov

If this skill and the official page differ, follow the official page.

## Scope

Use this pattern for secondary actions associated with table rows, such as viewing, editing, deleting, duplicating, or downloading a record.

Do not use it for:
- Actions outside a table.
- Icons that communicate a system state rather than an interactive action.
- Cases where color has a defined functional or semantic meaning, such as success, warning, or error.

## Procedure

1. Keep the table's row information more visually prominent than its secondary actions.
2. Use Bamboo's default visual treatment for all secondary actions in the table. Keep their color, size, and hierarchy consistent; do not use different colors to distinguish actions.
3. Differentiate actions through their icons, their position in the actions column, and a Tooltip when the icon's meaning needs clarification.
4. Preserve the interaction states defined by the Bamboo component, including hover, focus, pressed, and disabled. Do not add custom colors, sizes, or styles to emphasize one secondary action over another without a documented functional reason.
5. Show actions directly in the row only when they do not crowd the row or interfere with reading its content. Group them in an actions menu when their number or the available space makes the row harder to scan.
6. On mobile, prioritize the row information. Group multiple actions in a menu when space is limited, and preserve the touch target dimensions specified by the Bamboo component.
7. Use the relevant Bamboo components and follow their current APIs: Table, Button icon, and Tooltip as needed. Do not invent component properties or visual specifications; consult the component documentation.

## Avoid

- Assigning a different color to each action, such as green for edit, red for delete, or blue for download.
- Letting secondary actions compete visually with the table's primary information.
- Showing a long sequence of icons that makes the row harder to scan.
- Reducing icon touch targets to fit more actions.
- Replacing Bamboo's interaction states with custom styling.

## Final checklist

Verify that:
- All secondary actions use a consistent Bamboo visual treatment.
- Icons are understandable from their meaning and context; use a Tooltip when needed.
- The table content remains the visual priority.
- Actions are grouped in a menu when space or action count affects readability, especially on mobile.
- Interaction states and touch target dimensions follow the Bamboo component specifications.

At the end of an implementation or review, briefly summarize how row actions are presented and whether any are grouped in a menu.
