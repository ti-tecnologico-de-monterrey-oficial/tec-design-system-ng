---
name: applying-bamboo-button-icon-placement-in-headers
description: Applies the Bamboo pattern for Button icon placement in headers. Use it when designing, reviewing, or implementing global and component-specific header actions, overflow menus, and tooltips on web or mobile.
---

# Applying the Bamboo Pattern for Button Icon Placement in Headers

## Source of truth

Consult the official pattern before making decisions:
https://bamboo.tec.mx/latest/patterns/ubicacion-de-button-icons-en-headers/descripcion-general-bSV3nogf

If this skill and the official page differ, follow the official page.

## Scope

Use this pattern for views with multiple hierarchy levels where global module actions must be distinguished from controls affecting a specific table, list, card container, or dataset.

Do not use it for:
- A single main component whose page and component headers effectively merge.
- Modals or Popovers with only one possible action level.
- Settings pages where every control is global.
- Independent dashboard widgets that already have their own overflow menus and no component header.

## Procedure

1. Classify each action by scope before placing it. Keep global module actions in the page's Home card header, aligned at the upper-right edge and separated from module content.
2. Put content actions, such as refreshing a table, exporting filtered results, editing, deleting, or changing view modes, in the affected component's header to the right of its title, never in the page header.
3. Give component-header controls reduced size and spacing relative to page-header controls, using the documented small size. Keep sizes consistent within a header.
4. Use the documented header treatment without a visible default background. The page describes a ghost variant in its component list and enabled controls in its scenarios; consult the current Button icon documentation rather than assuming these labels are interchangeable API properties.
5. Give every icon button a Tooltip so the action does not depend on icon recognition alone. Use a Badge on the notifications icon when indicating pending alerts.
6. When a component has more than 3 actions, show at most the 3 most frequent actions directly and place the remainder in an Action menu opened by a vertical three-dot More options control. Respect the page's overall limit of 4 visible icon controls per context.
7. Put destructive actions, such as delete, clear, or reset, in the overflow menu rather than making them visible by default.
8. Use the same icon for the same action throughout the application. Preserve each icon's position across screens and keep primary actions most visible.
9. On web, prioritize essential actions and group secondary actions when space is limited. Do not mix different icon sizes in the same header.
10. On mobile, limit visible icons to preserve title space, place frequent actions within easy reach, and move excess actions into a contextual or overflow menu. Keep icon placement and behavior consistent with web so navigation remains predictable.
11. Consult current documentation for Button icon, Tooltip, Action menu, Dropdown Menu, and Badge. Do not invent component properties.

## Avoid

- Mixing notifications, help, table export, and table refresh indiscriminately in the page header.
- Showing a row of 6 actions instead of prioritizing 3 and grouping the rest.
- Exposing destructive actions as default visible header controls.
- Changing an action's icon or position between modules.
- Overcrowding mobile headers or mixing icon sizes within one header.

## Final checklist

Verify that:
- Global and content-specific actions occupy the correct header levels.
- Each icon button has a Tooltip.
- Frequent actions are prioritized, with overflow preserving the visible-control limits.
- Destructive actions are inside overflow.
- Icon meaning, placement, and header sizing remain consistent.
- Mobile preserves the title and uses reachable actions without losing predictable behavior.

At the end of an implementation or review, briefly summarize each header's action scope, visible controls, and overflow contents.
