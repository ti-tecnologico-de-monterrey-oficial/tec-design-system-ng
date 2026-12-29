---
name: using-supernova-mcp
description: Use the Supernova MCP to retrieve context-scoped design system documentation, tokens, components, assets, and feedback tools.
---

# Using Supernova MCP

Use this skill whenever you need design-system context from Supernova. The workspace has preconfigured `supernova` and `bamboo` MCP servers scoped to their respective contexts.

Do not expect tokens, documentation pages, components, or assets to be present as files in this plugin. They are served live through MCP tools.

## Documentation and workspace knowledge

Start with `sn_search` for almost every documentation or knowledge question. It searches both documentation pages and workspace knowledge selected by the context.

Recommended flow:

1. Call `sn_search` with the user's terms.
2. Keep `mode` as `hybrid` unless you have a reason to use `full-text` or `vector`.
3. Use `limit` between 5 and 10 for focused answers.
4. If a result has a `pageId`, call `sn_get_documentation_page_content` with that id before making detailed claims.
5. Use `sn_get_documentation_page_list` only when you need to enumerate available pages or the search terms are unclear.

## Tokens

- Use `sn_get_token_list` to discover context-scoped tokens.
- Use `sn_get_token_detail` for exact resolved token values.
- Use `sn_get_token_theme_list` to discover theme IDs and code names.

## Components

- Use `sn_get_component_list` then `sn_get_component_detail` for Supernova design-system components.
- Use `sn_get_figma_component_list` then `sn_get_figma_component_detail` for linked Figma components.
- Use `sn_get_code_component_list` then `sn_get_code_component_detail` when implementation/API details are needed.

## Assets and Storybook

- Use `sn_get_asset_list` then `sn_get_asset_detail` for context-scoped assets.
- Use `sn_get_storybook_story_list` then `sn_get_storybook_story_detail` for Storybook references.

## Project and account context

- Use `sn_get_me` to confirm the authenticated Supernova user when needed.
- Use `sn_collect_agent_feedback` to submit relevant feedback about missing, incorrect, or incomplete design-system context.

## Bamboo pattern references

For design and implementation decisions covered by a Bamboo pattern, read the relevant guide before proceeding. These guides are bundled under `references/supernova-skills/`:

- [Breadcrumb usage and behavior](./references/supernova-skills/breadcrumb-usage-and-behavior.md)
- [Button icon placement in headers](./references/supernova-skills/button-icon-placement-in-headers.md)
- [Buttons, text links, and tabs](./references/supernova-skills/buttons-textlinks-and-tabs.md)
- [Chart.js numerical data visualization](./references/supernova-skills/chart-js-numerical-data-visualization.md)
- [Content loading](./references/supernova-skills/content-loading.md)
- [Contextual navigation](./references/supernova-skills/contextual-navigation.md)
- [Date and time format](./references/supernova-skills/date-and-time-format.md)
- [Destructive action confirmation](./references/supernova-skills/destructive-action-confirmation.md)
- [Dot paginator order and placement](./references/supernova-skills/dot-paginator-order-and-placement.md)
- [Empty states](./references/supernova-skills/empty-states.md)
- [External YouTube videos](./references/supernova-skills/external-youtube-videos.md)
- [Forms](./references/supernova-skills/forms.md)
- [Grade display](./references/supernova-skills/grade-display.md)
- [Heading elements and levels](./references/supernova-skills/heading-elements-and-levels.md)
- [Home card header icons](./references/supernova-skills/home-card-header-icons.md)
- [Icon action organization](./references/supernova-skills/icon-action-organization.md)
- [Image shape](./references/supernova-skills/image-shape.md)
- [Knowledge sharing](./references/supernova-skills/knowledge-share.md)
- [List and detail display](./references/supernova-skills/list-detail-display.md)
- [List/grid view toggle](./references/supernova-skills/list-grid-view-toggle.md)
- [Modal vs. standalone page](./references/supernova-skills/modal-vs-standalone-page.md)
- [Multiple selection, edit, and delete](./references/supernova-skills/multiple-selection-edit-delete.md)
- [Pagination guidelines](./references/supernova-skills/pagination-guidelines.md)
- [Quick view Bento](./references/supernova-skills/quick-view-bento.md)
- [Quick view service links vs. sections](./references/supernova-skills/quick-view-service-links-vs-sections.md)
- [Standalone site navigation](./references/supernova-skills/standalone-site-navigation.md)
- [Step-by-step processes](./references/supernova-skills/step-by-step-processes.md)
- [System feedback](./references/supernova-skills/system-feedback.md)
- [Table content alignment](./references/supernova-skills/table-content-alignment.md)
- [Table secondary actions](./references/supernova-skills/table-secondary-actions.md)
- [Text length in components](./references/supernova-skills/text-length-in-components.md)
- [Toast usage](./references/supernova-skills/toast-usage.md)
- [Tooltip positioning](./references/supernova-skills/tooltip-positioning.md)

## Pagination

Many list tools return a `nextCursor:` footer. When present, call the same tool again with that `cursor` value to continue.

## Scope

The MCP URL is context-scoped. List and search tools should only surface items selected by the Supernova Context. Detail tools may still be able to resolve explicit IDs, so prefer ids found from context-scoped search/list calls.
