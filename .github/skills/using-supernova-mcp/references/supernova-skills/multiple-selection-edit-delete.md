---
name: applying-bamboo-multiple-selection-edit-delete
description: Applies the Bamboo pattern for multiple selection for editing and deletion. Use it when designing, reviewing, or implementing bulk actions for records in tables, lists, or card grids on web or mobile.
---

# Applying the Bamboo Pattern for Multiple Selection for Editing and Deletion

## Source of truth

Consult the official pattern before making decisions:
https://bamboo.tec.mx/latest/patterns/seleccion-multiple-editar-eliminar/descripcion-general-Z1OO1pz0

If this skill and the official page differ, follow the official page.

## Scope

Use this pattern when people need to apply the same action to multiple records simultaneously, such as a status change, category assignment, download, or deletion, especially in dense tables, lists, or card grids.

Do not use it for:
- Short lists or single selection; use Radio buttons or Dropdown select instead.
- Navigation or comparative viewing rather than batch modification or destructive operations.

## Procedure

1. Provide an individual Checkbox for each row or card and a master Checkbox in the header for bulk selection.
2. Show selected individual Checkboxes in the Selected state. When selecting through the master Checkbox, transition it from Inactive or Indeterminate to Selected, and give selected rows or cards the interactive background token for Selected.
3. Show and enable the bulk-action context as soon as at least one item is selected, including Edit and Delete controls in the bulk-action bar.
4. Hide the bulk-action bar when nothing is selected, and collapse it automatically when all selections are cleared.
5. Keep row Action icons visible as shortcuts for individual records, while centralizing operations on the entire selection in the bulk-action bar.
6. Provide a clear Deselect all or cancel-selection control in the bulk-action bar. Do not require clearing Checkboxes individually to exit selection.
7. Before executing a destructive bulk action, require an explicit confirmation Modal. Never delete multiple records immediately after a single click on the bar.
8. On web, prefer a floating, content-width bulk-action bar centered above the list. Provide hover background-color transitions for rows and Action icons to communicate interactivity.
9. On mobile, when horizontal space cannot accommodate complete labels such as Select all, use direct icons and omit the Checkbox text as described by the pattern.
10. Use Bamboo Checkbox, Action icon, Table, and the confirmation Modal according to current documentation. Do not invent token values or component properties.

## Avoid

- Showing the bulk-action bar with no selection.
- Applying an individual row action to the entire selection without using the bulk-action context.
- Requiring users to deselect records one by one.
- Executing destructive bulk operations without confirmation.
- Keeping full selection-control labels when mobile space cannot accommodate them.

## Final checklist

Verify that:
- Individual and master Checkboxes communicate selection state.
- Selected rows or cards use the Selected background token.
- The bulk-action bar appears only while at least one record is selected.
- Users can clear the entire selection directly.
- Destructive bulk actions require explicit Modal confirmation.
- Web placement and mobile control presentation follow the available space.

At the end of an implementation or review, briefly summarize how records are selected, where bulk actions appear, and how destructive operations are confirmed.
