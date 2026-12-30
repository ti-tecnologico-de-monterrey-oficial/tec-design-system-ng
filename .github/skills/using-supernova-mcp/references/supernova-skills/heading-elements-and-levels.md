---
name: applying-bamboo-heading-elements-and-levels
description: Applies the Bamboo pattern for heading elements and levels. Use it when designing, reviewing, or implementing page titles, sections, and subsections with a consistent semantic hierarchy on web or mobile.
---

# Applying the Bamboo Pattern for Heading Elements and Levels

## Source of truth

Consult the official pattern before making decisions:
https://bamboo.tec.mx/latest/patterns/elementos-de-encabezado-y-sus-niveles/descripcion-general-FWWULlyP

If this skill and the official page differ, follow the official page.

## Scope

Use this pattern when a page or application view contains multiple levels of information, introduces sections or subsections, or requires an accessible and consistently navigable content structure.

Do not use it for:
- Decorative or emphasized text that does not introduce content.
- Changes that only alter visual text size.
- Labels, field names, buttons, or other interface elements that do not introduce a new section.

## Procedure

1. Use exactly one H1 per page or view to identify its main content.
2. Introduce each main section with H2.
3. Use H3 for subsections within a main section, H4 for specific content groups, and H5 for smaller subdivisions when needed.
4. Follow the descending hierarchy without skipping levels. When creating a subsection beneath H2, use H3 rather than H4.
5. Choose heading levels according to content importance and structure, never solely according to the desired font size.
6. If a heading needs a different appearance, adjust its visual styling without changing its hierarchical level.
7. On web, preserve the semantic H1–H5 hierarchy regardless of available space. Allow titles to occupy one or more lines according to the container width.
8. On mobile, preserve exactly the same heading hierarchy as on desktop. Visual sizes may decrease for smaller screens without changing levels.
9. Keep mobile heading text concise to avoid unnecessary multiline titles.
10. Use Bamboo's Title component for the documented H1, H2, H3, H4, and H5 levels and follow its current API. Do not invent component properties or typography specifications; consult the component documentation.

## Avoid

- Repeating H1 to emphasize multiple sections on one screen.
- Skipping levels to obtain a preferred visual size.
- Choosing an H4 directly beneath an H1 because it looks right.
- Changing semantic heading levels at mobile breakpoints.
- Treating decorative text, labels, or buttons as section headings.

## Final checklist

Verify that:
- Each page or view has exactly one H1.
- Main sections begin with H2.
- Nested sections follow H3, H4, and H5 as needed without skipping levels.
- Semantic level choices reflect content structure rather than appearance.
- Visual adjustments do not change heading levels.
- Web and mobile preserve the same hierarchy.
- Mobile headings remain concise.

At the end of an implementation or review, briefly summarize the heading hierarchy and how it remains consistent across screen sizes.
