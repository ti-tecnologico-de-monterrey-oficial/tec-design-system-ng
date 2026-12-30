---
name: applying-bamboo-breadcrumb-usage-and-behavior
description: Applies the Bamboo pattern for breadcrumb usage and behavior. Use it when designing, reviewing, or implementing secondary navigation that represents a real page hierarchy on web or mobile.
---

# Applying the Bamboo Pattern for Breadcrumb Usage and Behavior

## Source of truth

Consult the official pattern before making decisions:
https://bamboo.tec.mx/latest/patterns/uso-y-comportamiento-de-breadcrumbs/descripcion-general-O7pIWT5o

If this skill and the official page differ, follow the official page.

## Scope

Use this pattern when pages have a real parent-child hierarchy with two or more related content levels and showing location or returning directly to an ancestor helps people understand their context.

Do not use it for:
- Pages without a hierarchical relationship.
- Replacing primary navigation, menus, or local navigation.
- Representing process steps or personal browsing history.
- Routes whose displayed levels do not correspond to the real page hierarchy.

## Procedure

1. Represent real hierarchical levels in order from left to right, ending with the current page: upper level, section, subsection, current page. Do not add levels merely to fill the route or reflect unnecessary technical architecture.
2. Use the established names of the pages and sections so people can understand their location without interpreting the entire site structure.
3. Use Page Links for earlier levels and make them interactive when the selected variant supports navigation. Selecting one must go directly to its represented level without changing primary-navigation behavior.
4. Make the current page the last element, visually distinguish it from previous levels, and do not link it to itself.
5. Use separators only to communicate hierarchy. Keep the separator defined by Bamboo for the chosen variant; do not make separators interactive or replace them with custom icons or symbols.
6. On web, choose Top Bar when the breadcrumb belongs in the Top Bar; this variant uses chevrons and links for previous levels. Choose Local Navigation / Active for local hierarchical navigation, using vertical bars and interactive earlier levels where applicable.
7. Choose Local Navigation / Inactive when the route only communicates location and navigation to previous levels is unnecessary. Keep all its elements non-interactive.
8. On mobile, use the Mobile variant. Prioritize the levels needed to preserve context rather than showing as many levels as possible, and avoid long routes that wrap across several lines or hinder interaction.
9. Preserve the component's defined navigation behavior and Bamboo's visual specifications on both platforms. Do not replace the breadcrumb with a custom route or invent additional variants.

## Avoid

- Treating breadcrumbs as primary navigation or a progress indicator.
- Showing browsing history rather than a real hierarchy.
- Adding unnecessary or nonexistent levels.
- Making the current page link to itself.
- Customizing separators or creating unsupported visual variants.
- Showing long mobile routes that reduce readability or usability.

## Final checklist

Verify that:
- Every displayed level belongs to the real hierarchy and uses its established name.
- The route runs from the upper level to the current page, left to right.
- Earlier levels navigate directly to their represented destinations when the variant permits it.
- The current page is last, visually distinct, and non-interactive.
- Separators and interaction match the chosen Bamboo variant.
- Mobile uses the Mobile variant and retains enough hierarchy for context without an excessive route.

At the end of an implementation or review, briefly summarize the breadcrumb variant, represented hierarchy, and mobile presentation.
