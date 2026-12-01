---
name: applying-bamboo-tooltip-positioning
description: Applies the Bamboo pattern for tooltip positioning. Use it when designing, reviewing, or implementing brief contextual help attached to interface elements on web or mobile.
---

# Applying the Bamboo Pattern for Tooltip Positioning

## Source of truth

Consult the official pattern before making decisions:
https://bamboo.tec.mx/latest/patterns/posicionamiento-de-tooltips/descripcion-general-JNhftwJ4

If this skill and the official page differ, follow the official page.

## Scope

Use this pattern for brief supplementary information that explains an icon, action, or element without occupying permanent space or interrupting the main task, when it can appear without hiding critical information.

Do not use it for:
- Interactive content, actions, or links; use a Popover or Modal instead.
- Information essential to completing a task; display it permanently.
- Messages longer than one or two lines.
- Content that must appear automatically without user interaction.

## Procedure

1. Place the Tooltip as close as possible to its activating icon, button, text, or other element, preserving a clear visual relationship.
2. Prefer Top whenever there is enough space. If it would be clipped, automatically use a fully visible Bottom, Right, or Left position without moving the trigger.
3. Keep the entire Tooltip within the visible window or container, including when the trigger is near an edge. Never sacrifice message visibility to preserve the preferred placement.
4. On web, show the Tooltip on hover or keyboard focus. Hide it when the pointer leaves the element or it loses focus.
5. On mobile, use a tap on the trigger rather than hover. Position the Tooltip where neither the user's finger nor operating-system elements hide it.
6. If mobile help must remain visible or support interaction, use a Popover, Bottom Sheet, or Modal instead.
7. Use Bamboo's Tooltip and its current documented behavior. Do not invent component properties or positioning specifications.

## Avoid

- Always forcing Top when the message would leave the visible area.
- Separating contextual help from its activating element.
- Including buttons, links, or long paragraphs in a Tooltip.
- Requiring hover on mobile.
- Hiding essential task information inside contextual help.

## Final checklist

Verify that:
- The message is brief, supplementary, and non-interactive.
- Top is preferred only when enough space exists.
- Automatic repositioning keeps the entire message visible.
- Web supports hover and keyboard focus, with dismissal on exit or blur.
- Mobile uses tap and avoids finger or system occlusion.

At the end of an implementation or review, briefly summarize how tooltips are triggered, positioned, and kept fully visible.
