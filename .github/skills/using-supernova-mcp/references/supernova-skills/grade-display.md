---
name: applying-bamboo-grade-display
description: Applies the Bamboo pattern for grade display. Use it when designing, reviewing, or implementing main grades, partial grades, or screens that need a clear visual hierarchy between them.
---

# Applying the Bamboo Pattern for Grade Display

## Source of truth

Consult the official pattern before making decisions:
https://bamboo.tec.mx/latest/patterns/visualizacion-de-calificaciones/descripcion-general-4AJntTGh

If this skill and the official page differ, follow the official page.

## Scope

Use this pattern when presenting a main grade, one or more partial grades, or a screen containing grade information.

Do not use it for:
- Values that do not represent grades.
- Indicators, metrics, or percentages covered by another visualization pattern.
- Numbers that do not need to be represented as grades.
- Information whose representation is already defined by another Bamboo pattern or component.

## Procedure

1. Determine whether each displayed grade is a main grade or a partial grade before choosing its visual treatment.
2. Use the Grade Value component's Main Score variant with its rhomboid shape for a main grade.
3. Use the Grade Value component's Partial Score variant with its rectangular box for a partial grade. The partial-grade box has the same height as the text line.
4. Preserve greater visual hierarchy for the main grade, especially when main and partial grades appear together.
5. Follow the Grade Value documentation for shapes, dimensions, spacing, and styles. Do not invent numerical dimensions or change the visual treatment for a particular context.
6. Apply the same main-versus-partial distinction consistently across every screen using this pattern. The source does not define separate web or mobile rules; do not introduce platform-specific exceptions to its grade representation.

## Avoid

- Giving main and partial grades the same visual representation.
- Replacing the main grade's rhomboid or the partial grade's rectangular box with custom shapes.
- Changing grade styling for a particular screen outside Bamboo's specifications.
- Applying grade visuals to unrelated metrics or ordinary numerical values.
- Letting partial grades compete with the main grade's visual hierarchy.

## Final checklist

Verify that:
- Each value represents a grade and is classified as main or partial.
- Main grades use the Grade Value rhomboid variant.
- Partial grades use the rectangular variant at text-line height.
- Main grades remain visually more prominent than partial grades.
- Dimensions, spacing, and styling follow the Grade Value documentation.
- Grade representation is consistent across screens.

At the end of an implementation or review, briefly summarize how main and partial grades are distinguished and whether their visual hierarchy is consistent.
