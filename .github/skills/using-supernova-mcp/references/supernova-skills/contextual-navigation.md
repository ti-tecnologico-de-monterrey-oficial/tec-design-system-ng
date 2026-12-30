---
name: applying-bamboo-contextual-navigation
description: Applies the Bamboo pattern for contextual navigation. Use it when designing, reviewing, or implementing hierarchical navigation, back navigation, quick view cards, or column navigation with multi dot paginator on web or mobile.
---

# Applying the Bamboo Pattern for Contextual Navigation

## Source of truth

Consult the official pattern before making decisions:
https://bamboo.tec.mx/latest/patterns/navegacion-contextual/descripcion-general-qyzArQAw

If this skill and the official page differ, follow the official page.

## Scope

Use this pattern when:
- There is navigation between hierarchical levels (home → list → detail).
- The person needs to go back within a flow without restarting the experience.
- There are cards with expandable content or detail views (quick view).
- Context must be kept within a flow without redirecting to the start.

Do not use it for:
- Linear navigation that does not require returning to previous views.
- Flows that depend on mandatory steps (for example wizard-type forms).
- Content with no hierarchy between views (flat content).

## Procedure

1. Use chevrons and contextual access points so people can go deeper into specific content and return to the previous level predictably, keeping the relationship between home, lists, and details visible.
2. Navigation to detail (Quick View): when the person wants more information from a card, show an expanded state inside the card with more detail. Components: Home Card and Full Expand icon. On mobile, keep the same scheme with simplified Headers.
3. Back navigation: when the person wants to go back a step after entering a flow or detail, show a chevron at the top left that returns to the previous state. Components: Home Card and Chevron (back navigation).
4. Cross-column navigation: when the person interacts with the multidot paginator dots or with Home Cards in Quick View mode, navigate directly to the corresponding column in the layout. Components: Multi dot paginator, Home Cards in Quick View, column layout, Chevron, and "Expandir"/"Contraer" icons. On mobile, column navigation changes to a vertical scroll paradigm.
5. Always place the back chevron in the top-left corner of the active container.
6. Always keep the navigation space (chevron + multidot) within a single column that fills the viewport ("Fill").
7. Never use the chevron to redirect outside the current flow.
8. Activating Expand on a quick view card expands it to its Fullscreen version instead of redirecting to another screen.
9. Use Buttons "Continuar" and "Regresar" where applicable.
10. Web: keep contextual navigation visible while the user stays in the same product section; place it near the content it refers to without competing visually with global navigation; clearly highlight the active option; when context changes, update the navigation to show only options relevant to the new section.
11. Mobile: present contextual navigation in a space-efficient format such as a horizontally scrollable list, accordion, or dropdown menu depending on the number of options; keep only options related to the current view; preserve the selected option's state during navigation; avoid permanent space for it when it affects the main content, and show it only when needed.

## Avoid

- Redirecting to a new screen without a clear way back.
- Placing the back button in an inconsistent position.
- Using the chevron to leave the current flow.
- Redirecting to another screen when expanding a quick view card.
- Using this pattern for linear, wizard, or flat content.

## Final checklist

Verify that:
- The back chevron is at the top left of the active container and stays within the flow.
- Chevron + multidot live in a single column that fills the viewport.
- Multidot interaction navigates directly to the matching column.
- Expand on quick view cards opens the Fullscreen version without redirecting.
- Web highlights the active option and updates options on context change.
- Mobile uses a space-efficient format and preserves the selected state.

At the end of an implementation or review, briefly summarize how users enter details and return, and which components were used.
