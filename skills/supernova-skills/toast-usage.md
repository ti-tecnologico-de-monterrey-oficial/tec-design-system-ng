---
name: applying-bamboo-toast-usage
description: Applies the Bamboo pattern for Toast usage. Use it when designing, reviewing, or implementing temporary, non-blocking feedback for actions, system states, warnings, or recoverable errors on web or mobile.
---

# Applying the Bamboo Pattern for Toast Usage

## Source of truth

Consult the official pattern before making decisions:
https://bamboo.tec.mx/latest/patterns/uso-de-toast/descripcion-general-Iz6LFeQB

If this skill and the official page differ, follow the official page.

## Scope

Use this pattern for brief, temporary feedback that lets people continue working: completed actions, short state changes, low-priority events, non-blocking warnings, and recoverable errors.

Do not use it for:
- Decisions required before continuing or confirmation before a destructive action.
- Critical information, blocking errors, or warnings requiring immediate action to prevent a significant consequence.
- Detailed instructions or information that must remain visible until someone acts.
- Validation associated directly with a form field.
- Preventive information that cannot be communicated briefly.

## Procedure

1. Confirm that people can continue using the interface while the Toast is visible and that its information is temporary.
2. Match the message to its purpose: Success confirms a completed action; Information communicates a temporary state or event without warning of a consequence; Warning communicates a non-blocking condition and, when relevant, its possible consequence; Error describes a recoverable, non-blocking failure. The page also identifies Event Toast for preventive messages about document upload or download conditions.
3. Use a brief problem description for recoverable errors. When necessary, provide an alternative recovery mechanism through another interface pattern.
4. Select another feedback mechanism when appropriate: Banner for persistent information, Progress Indicator for long-running progress, Status icon for confirmation at the end of an important process, and inline validation for a specific field.
5. Keep each Toast short, clear, direct, and focused on one concept relevant to the action or state. Describe preventive conditions objectively and include their possible consequence when relevant. Avoid alarmist wording and unnecessary technical terms.
6. Keep the Toast visible for the duration defined by its component. Preventive messages containing both a condition and consequence may require longer exposure than short informational messages. Do not invent a fixed duration or depend on a disappearing message for information needed to complete a task.
7. Place Toasts consistently, preserve clear visual separation, and avoid redundant messages from one action. Consolidate messages about the same event when appropriate instead of showing competing simultaneous or consecutive Toasts.
8. Prioritize messages relevant to the current action. Give a directly related preventive warning priority over secondary information, but do not use priority to justify multiple simultaneous Toasts or replace persistent feedback.
9. On web, avoid blocking important navigation or primary actions. Respect Bamboo's width limits and component duration, and allow interactive dismissal when applicable.
10. On mobile, place the Toast at the bottom-center of the screen. Keep sufficient separation from floating buttons, navigation bars, and other interactive elements; adapt its width with comfortable side margins. Use brief messages and preserve the current screen context without unnecessary redirects.
11. Use Bamboo Toast and its supporting Icon according to the current component documentation. Do not invent properties, dimensions, or timing values.

## Avoid

- Using a Toast for critical errors, required decisions, destructive-action confirmation, or persistent instructions.
- Replacing field-level validation with a Toast.
- Using an informational message to warn of a possible consequence without choosing the appropriate message type.
- Showing several preventive messages at once or chaining competing notifications.
- Using lengthy, technical, or alarmist copy.
- Blocking primary controls or changing screens unnecessarily after displaying feedback.

## Final checklist

Verify that:
- The message is temporary, non-blocking, and appropriate for a Toast.
- Its type matches the action result, state, condition, or recoverable error.
- The copy communicates one clear concept and explains preventive consequences when relevant.
- Duration and width follow Bamboo, with persistent alternatives used when needed.
- Placement is consistent and does not obstruct important controls.
- Mobile Toasts appear bottom-center with side margins and separation from interactive elements.
- Messages are prioritized and consolidated without notification overload.

At the end of an implementation or review, briefly summarize the Toast types, placement, and any feedback moved to a persistent or field-level mechanism.
