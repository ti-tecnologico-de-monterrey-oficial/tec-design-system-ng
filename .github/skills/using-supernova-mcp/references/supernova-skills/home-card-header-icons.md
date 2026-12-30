---
name: applying-bamboo-home-card-header-icons
description: Applies the Bamboo pattern for icons in Home Card headers. Use it when designing, reviewing, or implementing summary cards that open a full-screen experience with advanced tools.
---

# Applying the Bamboo Pattern for Home Card Header Icons

## Source of truth

Consult the official pattern before making decisions:
https://bamboo.tec.mx/latest/patterns/uso-de-iconos-en-los-headers-de-las-home-cards/descripcion-general-Mvgn4UJe

If this skill and the official page differ, follow the official page.

## Scope

Use this pattern when a Home Card summarizes a flow and provides access to a full-screen experience, especially when searching, filtering, or managing large amounts of data requires more space.

Do not use it for:
- Flows where every action must run directly from the card.
- A single simple action that does not require an expanded view.
- Experiences without a full-screen view that can accommodate advanced tools.

## Procedure

1. Keep the Home Card focused on summarized information and essential actions so people can quickly scan its content and understand the flow.
2. Place one Full Expand Icon in the upper-right corner of the Home Card header. Use it as the card's only entry point to the complete flow.
3. Do not place multiple operational actions in small or medium Home Card headers. Move Search, Filter Card, and administration tools into the full-screen view.
4. Place full-screen header action icons in the upper-right corner. Show no more than three visible icons; group additional actions in an Action Menu accessed through a vertical three-dot icon.
5. Use the Collapse Icon to return from the full-screen experience to Home.
6. On web, use identifying header icons only when they help identify or distinguish the section. Align them with the title, use the icon size appropriate to the Home Card, and preserve Bamboo's spacing between icon and text.
7. On mobile, keep identifying icons beside the title and adapt their placement to the available header space. Reduce visual clutter, preserve the card's defined icon proportions, and prioritize title readability rather than enlarging or emphasizing the icon.
8. Keep the relationship between icon, title, and content consistent across web and mobile. Use Home Card, Search, Filter Card, and Action Menu according to their current documentation; do not invent component properties or spacing values.

## Avoid

- Adding search, editing, filtering, downloading, or bulk-action icons directly to a small Home Card header.
- Showing more than three icons in the full-screen header.
- Adding decorative identifying icons that do not communicate additional information.
- Manually shrinking icons or changing their proportions to fit a mobile header.
- Letting header tools compete with the card's summary or title.

## Final checklist

Verify that:
- The Home Card contains summarized information and one upper-right Full Expand Icon.
- Full Expand is the only entry point from the card to the complete flow.
- Search, filtering, and administration tools live in the full-screen experience.
- The full-screen header shows no more than three icons and groups additional actions in an Action Menu.
- Identifying icons respect Bamboo's alignment, sizing, and spacing.
- Mobile headers preserve title readability and the same icon-title-content relationship as web.

At the end of an implementation or review, briefly summarize which actions remain on the Home Card and which are available in the full-screen experience.
