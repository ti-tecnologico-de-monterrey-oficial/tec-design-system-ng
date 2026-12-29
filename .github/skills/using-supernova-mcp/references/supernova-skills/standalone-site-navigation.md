---
name: applying-bamboo-standalone-site-navigation
description: Applies the Bamboo pattern for navigation in stand alone sites. Use it when designing, reviewing, or implementing the Header, Subheader, Sidebar, and content Slot structure of Mitec stand alone sites on web or mobile.
---

# Applying the Bamboo Pattern for Navigation in Stand Alone Sites

## Source of truth

Consult the official pattern before making decisions:
https://bamboo.tec.mx/latest/patterns/navegacion-en-sitios-stand-alone/descripcion-general-4OlnVkI1

If this skill and the official page differ, follow the official page.

## Scope

Use this pattern for the unified navigation structure of Mitec stand alone sites, so people always find a clear, consistent, and predictable navigation. Apply it when a stand alone site needs navigation between multiple sections or categories, or has hierarchical or grouped content to explore.

Do not use it for:
- Sites that are a single view or landing page without internal navigation.
- Immersive or step-by-step guided experiences that remove persistent navigation elements.
- Content that must fill the whole screen without visual interruptions, such as critical monitoring dashboards or fullscreen media players.

## Procedure

1. Main navigation between sections: show a persistent, consistent navigation structure that allows moving between sections without losing context. Components: Header, Sidebar, Slot, and white space.
2. Understanding the current context: communicate it with titles, visual hierarchy, and active navigation states. Components: Subheader, Sidebar, Slot, and white space.
3. Always keep the Header visible in all main views of the site.
4. Always use a Sidebar when there are more than 5 secondary navigation options.
5. Never mix global navigation and contextual navigation within the same component.
6. When a section is active, use clear and persistent visual states in the navigation.
7. Always keep the same position and behavior of navigation elements across views.
8. Use the components as defined: Header (global navigation, branding, persistent accesses), Subheader (current section or module context), Sidebar (secondary navigation, groupings, contextual accesses), Slot (main content for the selected navigation), and white space (separates navigation, context, and content for comprehension and scannability).
9. Web: keep the main navigation always visible; keep a consistent structure across all pages; present navigation on the side or top area according to the template selected for the Stand Alone site; persistently highlight the active section.
10. Mobile: adapt navigation to the available space with a collapsible menu or another pattern defined by the Design System; keep the main sections reachable with the fewest interactions; keep the same information architecture as the web version even if the presentation changes; keep the navigation context visible through the active state or corresponding hierarchy.

## Avoid

- Moving the main navigation between positions depending on the section.
- Hiding important options inside the main content without a clear hierarchy.
- Mixing global and contextual navigation in one component.
- Hiding the Header in main views.
- Using this pattern for single-view sites, immersive flows, or fullscreen content.

## Final checklist

Verify that:
- The Header is visible in all main views.
- A Sidebar is used when there are more than 5 secondary options.
- Global and contextual navigation are separate.
- The active section has a clear, persistent state, and the Subheader communicates context.
- Navigation position and behavior are consistent across views.
- Main content sits in the Slot with enough white space.
- Mobile uses a collapsible menu or Design System pattern and keeps the same information architecture.

At the end of an implementation or review, briefly summarize the navigation structure used (Header, Subheader, Sidebar, Slot) and how the active context is shown.
