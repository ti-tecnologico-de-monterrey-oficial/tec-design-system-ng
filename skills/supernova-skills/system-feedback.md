---
name: applying-bamboo-system-feedback
description: Applies the Bamboo pattern for system feedback. Use it when designing, reviewing, or implementing immediate results, nonblocking warnings, errors, or relevant next steps after an action on web or mobile.
---

# Applying the Bamboo Pattern for System Feedback

## Source of truth

Consult the official pattern before making decisions:
https://bamboo.tec.mx/latest/patterns/feedback-del-sistema/descripcion-del-sistema-1lgXqATe

If this skill and the official page differ, follow the official page.

## Scope

Use this pattern to communicate the result of an action immediately, confirm a brief successful operation, show a nonblocking warning or error, or offer a relevant next step after completion.

Do not use it for:
- Replacing explicit confirmation before a critical action.
- Treating blocking errors requiring a decision as ordinary nonblocking notifications.
- Information that must remain persistently visible on screen.

## Procedure

1. Provide immediate, visible feedback after an action. Keep messages clear and brief, and choose the treatment according to the result and its impact.
2. Use Toast for short, nonblocking feedback. Successful-action messages must disappear automatically after a reasonable interval; the page does not specify an exact duration.
3. For nonblocking warnings and messages needing more reading time, provide manual dismissal through a close control.
4. When an error prevents successful completion and requires attention or action, use a Modal that specifically explains the error and its cause and offers an actionable response such as "Understood" or "Retry."
5. Never use Toast for a critical error that blocks the flow.
6. If a completed action has an optional next step that does not interrupt the current flow, offer it as an integrated link in a Toast.
7. If the next step requires explicit attention or a decision, use a Modal with relevant choices, such as "View my course" and "Keep exploring."
8. Never show more than one Toast simultaneously. If feedback accumulates from multiple actions, present the Toasts sequentially.
9. On web, show feedback in the view where the action originated. Avoid multiple simultaneous messages for the same event, and keep actionable feedback visible until the person can address it.
10. Allow purely informational feedback that requires no interaction to disappear automatically without interrupting work.
11. On mobile, fit the message to the available width in a readable single column. Do not obscure critical information or block interaction unnecessarily.
12. Keep required error-resolution or confirmation actions visible on mobile, and preserve navigation context without unnecessary screen changes or automatic redirects.
13. Use the relevant Bamboo components and follow their current APIs: Toast, Toast with a close control, Modal, and Button as needed. Do not invent component properties, dismissal durations, or visual specifications; consult the component documentation.

## Avoid

- Giving no feedback after saving or submitting information.
- Blocking ordinary success feedback with an unnecessary Modal.
- Using Toast for critical errors that require a decision.
- Showing several Toasts at once.
- Dismissing actionable messages before the person can address them.
- Hiding critical mobile content or redirecting automatically after feedback.

## Final checklist

Verify that:
- Each action receives clear feedback matching its actual result.
- Short, nonblocking feedback uses Toast.
- Success messages disappear automatically.
- Messages needing more reading time allow manual dismissal.
- Critical errors and explicit decisions receive an actionable Modal.
- Optional next-step links do not interrupt the current flow.
- Toasts appear sequentially rather than simultaneously.
- Web and mobile feedback preserve visibility, readability, and navigation context.

At the end of an implementation or review, briefly summarize which feedback treatments are used and how they preserve the person's workflow.
