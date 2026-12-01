---
name: applying-bamboo-dot-paginator-order-and-placement
description: Applies the Bamboo pattern for Dot Paginator order and placement. Use it when designing, reviewing, or implementing short linear onboarding or guided tours with progress dots and backward and forward controls on web or mobile.
---

# Applying the Bamboo Pattern for Dot Paginator Order and Placement

## Source of truth

Consult the official pattern before making decisions:
https://bamboo.tec.mx/latest/patterns/dot-paginator-orden-y-ubicacion/descripcion-general-B08K2yZY

If this skill and the official page differ, follow the official page.

## Scope

Use this pattern for welcome, onboarding, or Guided Tour flows embedded in Home Card Full Screen, and for short, predictable sequences of informational or initial-configuration screens.

Do not use it for:
- Tables or long lists with dozens of pages.
- Nonlinear flows where people must jump freely between stages.
- Steps with complex form validation that require a labeled status indicator for each stage.

## Procedure

1. Use Dot Paginator to show the current step in a short linear sequence, together with backward and forward navigation buttons.
2. On web, place the dots and action buttons on exactly the same horizontal axis in the card footer. Do not float dots over media or overlap informational paragraphs.
3. Place the forward action at the far right using the Primary variant. Place the secondary "Back" action immediately to its left.
4. Label the primary action "Next" while more screens remain. At the final dot, replace it with a resolving action such as "Start now" or "Finish" so the end of the tour is clear.
5. Disable or omit "Back" on the first step.
6. When the person advances or goes back, smoothly update the active dot to match the current step. Use Bamboo's primary blue treatment for the active dot and its neutral treatment for inactive dots.
7. On touch devices, support horizontal swiping in addition to the corresponding buttons: swipe left to advance and swipe right to go back. Synchronize the visual transition and active dot with the step change.
8. On mobile, restructure the overall composition into a continuous vertical layout rather than trying to fit text, visual content, dots, and buttons into a single row.
9. Use the relevant Bamboo components and follow their current APIs: Dot Paginator, Button, Home Card, and Guided Tour as applicable. Do not invent component properties or visual specifications; consult the component documentation.

## Avoid

- Placing the forward action to the left of the backward action.
- Leaving "Next" on the last screen when no further screen exists.
- Floating progress dots over media or informational text.
- Separating web footer dots and buttons onto different horizontal axes.
- Forcing the entire mobile composition into one row.
- Letting swipe navigation and the active dot become unsynchronized.

## Final checklist

Verify that:
- The sequence is short, linear, and appropriate for progress dots.
- Web dots and controls share the card footer's horizontal axis.
- The Primary forward action is at the far right, with secondary Back immediately to its left.
- Back is disabled or absent on the first step.
- The last step has a clear completion action.
- Active-dot styling and transitions match the current step.
- Mobile supports synchronized swipe navigation and a continuous vertical composition.

At the end of an implementation or review, briefly summarize the navigation order, final-step action, and mobile arrangement.
