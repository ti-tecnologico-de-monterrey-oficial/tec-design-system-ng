---
name: applying-bamboo-content-loading
description: Applies the Bamboo pattern for content loading. Use it when designing, reviewing, or implementing loading feedback for data retrieval or time-consuming actions on web or mobile.
---

# Applying the Bamboo Pattern for Content Loading

## Source of truth

Consult the official pattern before making decisions:
https://bamboo.tec.mx/latest/patterns/carga-de-contenido/descripcion-general-SnNx0uSa

If this skill and the official page differ, follow the official page.

## Scope

Use this pattern when the system must load data before presenting content, when an action takes time to process, or when visual context must be maintained while waiting.

Do not use it for:
- Immediate responses taking less than 1 second.
- Instantaneous changes or situations with no content to load.
- Hiding performance problems that require a technical solution.

## Procedure

1. Match the loading treatment to the response time. For responses taking less than 1 second, show no loading indicator.
2. For loading between 1 and 3 seconds, show a simple loading indicator using Loading screen with Overlay and a loading icon.
3. For loading longer than 3 seconds, show Skeleton representing the expected content structure together with the loading symbol.
4. Apply the Home Cards exception: show Skeleton in advance while Home Cards load so the screen does not remain blank and people can anticipate the structure.
5. Preserve the expected content structure with Skeleton whenever possible. Do not leave people without visual feedback during waits longer than 1 second.
6. On web, preserve the final content's structure to reduce abrupt layout changes. Keep navigation and contextual elements visible while only the affected content loads.
7. When loading affects a specific section, show the loading state only within that region rather than across the entire screen. Replace it with the final content in the same location without unexpected interface movement.
8. On mobile, prioritize loading the content visible on screen. Adapt indicators to the available width and preserve a single-column structure.
9. For extensive mobile content, allow people to consult sections that are already available while the remainder continues loading. Preserve their position during loading and after completion.
10. Use the relevant Bamboo components and follow their current APIs: Loading screen with Overlay and Loading screen - Skeleton. Do not invent component properties or visual specifications; consult the component documentation.

## Avoid

- Showing loading indicators for responses shorter than 1 second.
- Leaving a blank screen without feedback during a noticeable wait.
- Using loading states to conceal unresolved performance problems.
- Blocking the entire screen when only one section is loading.
- Moving content unexpectedly when loading finishes.
- Automatically repositioning the person during or after loading.

## Final checklist

Verify that:
- Responses under 1 second have no loading indicator.
- Loading between 1 and 3 seconds uses Loading screen with Overlay and a loading icon.
- Loading over 3 seconds uses Skeleton with a loading symbol.
- Home Cards show Skeleton while loading.
- Loading preserves content structure, navigation context, and position.
- Mobile content and indicators fit the available width.
- Available sections remain usable while other sections load.

At the end of an implementation or review, briefly summarize which loading treatments are used and how they preserve content structure and the person's context.
