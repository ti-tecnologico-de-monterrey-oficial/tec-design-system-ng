---
name: applying-bamboo-empty-states
description: Applies the Bamboo pattern for empty states. Use it when designing, reviewing, or implementing sections without content or informational data summaries without available information on web or mobile.
---

# Applying the Bamboo Pattern for Empty States

## Source of truth

Consult the official pattern before making decisions:
https://bamboo.tec.mx/latest/patterns/empty-states/descripcion-general-UsAXFh3E

If this skill and the official page differ, follow the official page.

## Scope

Use this pattern for first-use sections without data, flows that require people to add content, and informational summaries or calculated-data components that have nothing to display.

Do not use it for:
- Content that is still loading; use loading states.
- Failed data retrieval; use error states.

## Procedure

1. Show an empty state that explains why content is absent or describes the current state. Never leave a blank section without context.
2. Always include an icon that semantically represents the missing content or data, together with descriptive text such as a heading and explanation.
3. For first-use or actionable empty states, use an encouraging tone and provide one clear, visible Button CTA that creates content or performs the relevant action.
4. For informational or calculated-data components without an action of their own at that point in the flow, use neutral language and omit the button. Do not introduce an unrelated action merely to fill the empty state.
5. Choose icons according to meaning rather than decoration. All icons are available to this pattern when they follow the official empty-state iconography guidance; generic alert icons are reserved for errors.
6. For first-use states with a CTA, consider the suggested Material Symbols: `receipt_long` for invoices or documents, `folder_open` for files or folders, `task_alt` for tasks, `group_add` for contacts, `school` for courses, `notifications_none` for notifications, `search_off` for no search results, `inventory_2` for products, `event_busy` for events, and `bookmark` for saved items.
7. For informational states without a CTA, consider `pending_actions` for balances, `receipt` for transactions, `history` for recent activity, `bar_chart` for empty statistics, `summarize` for reports, `trending_up` for academic progress, and `inbox` for an empty inbox.
8. On web, show the empty state where the content would normally appear. Preserve the screen structure, navigation, headings, and global actions.
9. When an action can resolve the empty state, place it next to the main message. Replace the empty state with content as soon as information becomes available, without unnecessary structural changes.
10. On mobile, use a single column adapted to the available width. Prioritize brief text and the main action so they can be seen without unnecessary scrolling.
11. When mobile content becomes available, replace the empty state without changing navigation or the person's position in the flow.
12. Use the relevant Bamboo elements and follow their current APIs: Icon, heading and descriptive text, and Button when an action applies. Do not invent component properties or visual specifications; consult the component documentation.

## Avoid

- Leaving a screen or section blank without explanation.
- Using an empty state for loading or retrieval errors.
- Using generic alert icons or unrelated decorative icons.
- Offering several competing primary CTAs.
- Adding a button to an informational component that has no relevant action.
- Changing navigation or flow position when content replaces the empty state.

## Final checklist

Verify that:
- The absence of content is explained clearly.
- A meaningful icon represents the missing content or data.
- Actionable states use encouraging text and one relevant CTA.
- Informational states use neutral text and omit an inappropriate CTA.
- The state occupies the normal content area and preserves context.
- Mobile uses concise, single-column content without unnecessary scrolling.
- Available content replaces the empty state without disrupting navigation or position.

At the end of an implementation or review, briefly summarize why the section is empty and whether a relevant CTA is provided or intentionally omitted.
