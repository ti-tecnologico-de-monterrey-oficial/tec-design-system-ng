---
name: applying-bamboo-table-content-alignment
description: Applies the Bamboo pattern for table content alignment. Use it when designing, reviewing, or implementing tables with text, quantities, identifiers, dates, graphical indicators, selection controls, or row actions on web or mobile.
---

# Applying the Bamboo Pattern for Table Content Alignment

## Source of truth

Consult the official pattern before making decisions:
https://bamboo.tec.mx/latest/patterns/alineacion-de-contenido-de-tablas/descripcion-general-gJLbXZyX

If this skill and the official page differ, follow the official page.

## Scope

Use this pattern when information appears in a table, especially when people compare multiple records or scan financial, academic, administrative, or analytical data.

Do not use it for:
- Content presented as cards, lists, or dashboards governed by another pattern.
- Editorial content, such as articles or long descriptions.
- Alignment decisions based only on appearance or symmetry rather than data type.

## Procedure

1. Choose alignment according to the meaning of each column. Keep one alignment throughout the column and align its header with its content.
2. Left-align text, including names, titles, descriptions, email addresses, locations, and labels.
3. Right-align comparable quantities, including currency, percentages, grades, credits, and metrics. For example, right-align $15,420.00, 98%, 1,245, and 4.8.
4. Treat identifiers as text and left-align them even when they contain only digits. This includes student numbers, IDs, tax identifiers, reference numbers, telephone numbers, and postal codes.
5. Left-align dates and times, including their headers, and maintain one consistent format throughout each column.
6. Horizontally center columns containing only graphical elements, such as Checkbox, Radio Button, Status Badge, Avatar, icons, and visual indicators.
7. Keep action alignment consistent, preferably at the far right of the table. Group actions such as edit, delete, view details, and an actions menu at the end so people read the data first.
8. Place the most important data columns toward the left, provide enough whitespace for scanning, and apply the same alignment conventions across the product's tables.
9. On web, use horizontal space to avoid unnecessary wrapping. Interactive elements must preserve their column's alignment without disrupting other cells. Keep alignment unchanged during sorting, filtering, and pagination.
10. On mobile, preserve the web alignment rules, including during horizontal scrolling. Prioritize readability rather than changing alignment to fit. When truncated content is revealed through a Tooltip or another supporting mechanism, preserve its alignment.
11. Use the relevant Bamboo components and follow their current APIs: Table, Checkbox, Badge, Button, Icon Button, and Action Menu as needed. Do not invent component properties or visual specifications; consult the component documentation.

## Avoid

- Centering all table content for symmetry.
- Mixing alignments within a column.
- Left-aligning comparable quantities.
- Right-aligning numeric identifiers as though they were quantities.
- Aligning a header differently from its column content.
- Changing alignment during scrolling, sorting, filtering, or pagination.

## Final checklist

Verify that:
- Alignment follows each column's data type.
- Text, identifiers, dates, and times are left-aligned.
- Comparable quantities are right-aligned.
- Graphical-only columns are centered.
- Actions remain consistently aligned, preferably at the far right.
- Each header matches its column's alignment.
- Alignment remains consistent across web, mobile, and table interactions.

At the end of an implementation or review, briefly summarize how column alignment reflects the data types and remains consistent across platforms.
