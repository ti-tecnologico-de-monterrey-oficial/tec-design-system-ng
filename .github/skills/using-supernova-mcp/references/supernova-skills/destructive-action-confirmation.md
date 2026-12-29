---
name: applying-bamboo-destructive-action-confirmation
description: Applies the Bamboo pattern for confirming destructive actions. Use it when designing, reviewing, or implementing irreversible changes, permanent deletion, or exits with unsaved changes and the feedback that follows on web or mobile.
---

# Applying the Bamboo Pattern for Destructive Action Confirmation

## Source of truth

Consult the official pattern before making decisions:
https://bamboo.tec.mx/latest/patterns/confirmacion-de-acciones-destructivas/descripcion-general-J9o11XVl

If this skill and the official page differ, follow the official page.

## Scope

Use this pattern before actions that are irreversible, may lose relevant information, affect important system data, or abandon a flow with unsaved changes. Communicate the processed action's result afterward.

Do not use it for:
- Reversible actions with Undo when prior confirmation is unnecessary.
- Low-impact actions, such as closing a tooltip or canceling a search.
- Compensating for poor visual hierarchy or earlier design problems.
- Using a Modal only to report a completed state that a Toast can communicate.

## Procedure

1. Request explicit confirmation before executing an irreversible action or one that risks data loss. Never execute the destructive action before confirmation.
2. Explain the consequence clearly in a confirmation Modal. For example, state that deleting an account cannot be undone.
3. Provide a clearly labeled destructive primary action and a secondary cancellation action. Prefer a specific label such as "Delete account" rather than "Accept."
4. When leaving with unsaved changes, provide explicit "Save" and "Discard" options as well as cancellation.
5. Once the confirmed action has been processed, communicate its actual result through a Toast using the appropriate success, warning, or error state.
6. Do not open an additional Modal merely to communicate success, warning, or error when a Toast can convey that result.
7. On web, center the confirmation Modal over the content and keep the affected resource visible behind it. Maintain a clear primary and secondary action hierarchy, emphasizing the destructive action for the decision to continue.
8. Keep the web Modal open until the person confirms or cancels. Avoid unexpected dismissal during the process.
9. On mobile, use a Modal or bottom sheet adapted to the screen width, with the entire message and all actions visible. Keep the message brief and focused on consequences.
10. Place mobile confirmation and cancellation actions within thumb reach, preserving the order defined by the Design System.
11. After confirmation or cancellation on mobile, return to the same initiating context and communicate the outcome through a Toast. If a subsequent decision or immediate attention cannot be handled through a Toast, evaluate the corresponding pattern.
12. Use the relevant Bamboo components and follow their current APIs: Modal, Button, and Toast. Do not invent component properties or visual specifications; consult the component documentation.

## Avoid

- Deleting or discarding information immediately after the initial trigger.
- Vague confirmation labels such as "Accept."
- Omitting an explanation of the consequences.
- Omitting explicit save and discard choices for unsaved changes.
- Unexpectedly closing the confirmation while the decision is in progress.
- Using another Modal solely to report a result that a Toast can communicate.

## Final checklist

Verify that:
- Destructive actions require explicit confirmation before execution.
- The confirmation clearly identifies the action and its consequences.
- Cancellation is available and primary action labels are specific.
- Unsaved changes offer save, discard, and cancel choices.
- The actual processed result uses the appropriate Toast state.
- Web and mobile presentations preserve the affected resource's context.
- Mobile messages and actions remain visible and reachable.

At the end of an implementation or review, briefly summarize how destructive actions are confirmed and how their outcomes are communicated.
