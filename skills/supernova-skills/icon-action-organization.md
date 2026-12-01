---
name: applying-bamboo-icon-action-organization
description: Applies the Bamboo pattern for icon action organization. Use it when designing, reviewing, or implementing grouped utility and application-specific actions with tooltips, dividers, or an overflow menu on web or mobile.
---

# Applying the Bamboo Pattern for Icon Action Organization

## Source of truth

Consult the official pattern before making decisions:
https://bamboo.tec.mx/latest/patterns/organizacion-de-acciones-con-iconos/descripcion-general-OliVLVS4

If this skill and the official page differ, follow the official page.

## Scope

Use this pattern to organize different types of icon actions within the same interface context, distinguishing general utilities from application-specific actions and grouping additional actions when needed.

Do not use it for:
- A single action that needs no grouping.
- Actions belonging in separate interface areas or components.
- Actions without a meaningful category distinction that justifies a Divider.
- Action sets whose quantity or complexity requires a broader interaction or navigation solution.
- Actions that require a visible text label because an icon alone is insufficient.

## Procedure

1. Classify actions by function. Utilities include searching, copying, and downloading; application-specific actions include viewing details, seeing more information, and accessing resources.
2. Present utility actions first, then a Divider, then application-specific actions. Do not alternate actions from both categories.
3. Use Divider only between meaningful groups, never between every individual action.
4. Choose widely recognized icons that clearly convey each action, such as a magnifying glass for search. Avoid ambiguous icons when a more recognizable representation exists.
5. Always provide a Tooltip when an action is represented only by an icon without a visible explanatory text label. Do not use a Tooltip to justify an unclear icon.
6. Keep the recommended maximum of five action icons visible in one set. When the number of actions or available space prevents clear presentation, use a three-dot overflow menu for additional or lower-priority actions.
7. Keep the most relevant actions visible. Do not hide actions that need to be immediately available or identifiable inside the overflow menu.
8. On web, preserve the utility actions, Divider, and application-specific actions sequence, keeping principal actions visible when space allows. Maintain consistent positions and order for equivalent actions across interfaces.
9. On mobile, preserve the same grouping and priority logic while accounting for less horizontal space. Keep the most relevant actions visible, group secondary actions in the overflow menu when appropriate, and preserve the distinction between groups as presentation adapts.
10. Keep overflow-menu actions easy to identify and access. Maintain consistent iconography, order, and behavior across interfaces whenever the context permits.
11. Use Bamboo Icon, Divider, Tooltip, and Action menu according to their current documentation. Do not invent component properties or additional visual limits.

## Avoid

- Showing an excessive number of action icons together.
- Using unfamiliar or ambiguous icons when clearer alternatives exist.
- Treating a Tooltip as a substitute for recognizable iconography or a required visible label.
- Mixing utility and application-specific actions in the same sequence.
- Placing a Divider between every icon.
- Hiding immediately needed actions in the overflow menu.

## Final checklist

Verify that:
- Utilities precede application-specific actions, with a Divider between meaningful groups.
- Icons are recognizable and icon-only actions have Tooltips.
- Each set respects the recommended maximum of five visible action icons.
- Overflow contains additional or lower-priority actions rather than those needing immediate visibility.
- Mobile preserves grouping, priority, and access to overflow actions.
- Equivalent actions retain consistent order, iconography, placement, and behavior when context permits.

At the end of an implementation or review, briefly summarize the action groups, visible priorities, and any actions placed in the overflow menu.
