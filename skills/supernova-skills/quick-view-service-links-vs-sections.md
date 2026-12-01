---
name: applying-bamboo-quick-view-service-links-vs-sections
description: Applies the Bamboo pattern for Quick View service links versus section links. Use it when designing, reviewing, or implementing dashboard cards that distinguish external service access from internal section expansion on web or mobile.
---

# Applying the Bamboo Pattern for Quick View Service Links versus Section Links

## Source of truth

Consult the official pattern before making decisions:
https://bamboo.tec.mx/latest/patterns/quick-views-ligas-a-servicios-vs-secciones/descripcion-general-6ijyWW6D

If this skill and the official page differ, follow the official page.

## Scope

Use this pattern for dashboard Quick View cards grouping institutional services, self-service tools, or section summaries, especially when external service shortcuts and internal detail access coexist.

Do not use it for:
- Executing actions such as approving, rejecting, or editing.
- Persistent global navigation such as Topbar or Sidebar.
- Long rich-text blocks or informational articles.

## Procedure

1. Group related services in a Home card with a unified theme or purpose. Do not combine unrelated shortcuts in one card.
2. Use an Interactive icon inside the container for a service shortcut. Open the external application in a new browser tab, preserving the active dashboard session and starting point.
3. Use the expansion Action icon exclusively in the Home card title to open the section's Home card full view within the same web environment. Do not open an external window or place expansion icons inside service tiles.
4. Give each service a concise, natural-language name, such as My payslip, Digital ID, or Room booking. Avoid internal jargon, unnecessary prefixes, full sentences, and long descriptions beneath icons.
5. Select an icon from Bamboo's official icon family whose metaphor directly matches the service, such as a calendar for dates or an ID card for identification.
6. Provide clear hover and focus states for both link types so their interactivity is apparent and consistent.
7. On web, present the Quick View as a panel or expanded view that preserves the originating screen context. Use distinct blocks with the most relevant information at the top. Where the platform guidance provides actions, relate them directly to the displayed information without turning navigation links into approve, reject, or edit actions.
8. On mobile, use a Bottom Sheet or screen-width detail view in one column. Prioritize essential information, allow vertical scrolling when it exceeds the available height, and keep main actions visible when possible.
9. On closing the mobile Quick View, restore the same originating screen location and navigation position.
10. Use Home card, Interactive icon, Action icon, and Container button according to their documented roles and current APIs. Do not invent component properties.

## Avoid

- Opening an external service in the dashboard's current tab.
- Placing section-expansion icons inside service tiles.
- Mixing unrelated services or ambiguous icon metaphors.
- Using lengthy service labels or hiding interactive states.
- Treating internal section expansion and external service access as interchangeable behaviors.

## Final checklist

Verify that:
- External services open in new tabs through service shortcuts.
- Section expansion appears only in the card header and remains in the same environment.
- Names are concise and icons match their service functions.
- Related services are grouped and hover or focus communicates interactivity.
- Web and mobile expanded views preserve context, with mobile returning to the original navigation position.

At the end of an implementation or review, briefly summarize which links open external services and which expand internal sections, including their behavior on web and mobile.
