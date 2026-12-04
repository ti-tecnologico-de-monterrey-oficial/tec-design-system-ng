---
name: applying-bamboo-pagination-guidelines
description: Applies the Bamboo pattern for pagination guidelines. Use it when deciding between scroll and pagination, or when placing the Paginator in bento grids, data tables, and containers with a primary action button on web or mobile.
---

# Applying the Bamboo Pattern for Pagination Guidelines

## Source of truth

Consult the official pattern before making decisions:
https://bamboo.tec.mx/latest/patterns/lineamientos-paginacion/descripcion-general-VZAv5pdx

If this skill and the official page differ, follow the official page.

## Scope

Use this pattern to decide when to use scroll versus pagination, and how to position the Paginator in Bento Grids, data tables, and list/grid containers that also have a primary action button.

Do not use it for:
- Content that has no volume problem and fits comfortably without navigation controls.
- Behavior already defined by the Paginator component documentation itself.

## Procedure

1. There is no single number of scrolls; weigh information density against the purpose of the task.
2. Use only scroll (exploration, quick discovery) when: there are 1 to 24 items (in grids of 3 to 4 columns), the content does not exceed 3 times the viewport height, and the context is a monitoring dashboard, news feed, or asset gallery.
3. Use pagination (location, control, precision, performance) when: there are more than 24 items or the dataset is dynamic (search/filters), the user would need to scroll more than 3 full screens to reach the end, and the context is inventories, data tables converted to bento, or complex search results. Pagination is mandatory in these cases.
4. Adapt navigation to screen resolution; the resolution dictates the breakpoint for navigation.
5. Data tables: always place the pagination at the bottom right of the table container. Enable it from 15 records (N > 15) and never load more than 50 records per page to avoid browser latency.
6. When a list/grid container needs both the Paginator and a primary action button (for example "Agregar proyecto"): place the global action button at the bottom-left, aligned with the container's content edge; keep the Paginator at its standard bottom-right position; keep both in the same horizontal strip (container footer) with the central space completely free. At lower resolutions, convert them into a vertical stack with 8px separation.
7. Web: place pagination at the end of the list or table; keep it visible whenever there are multiple pages and keep its position in similar views; highlight the current page clearly; disable (do not hide) Previous and Next when unavailable; when volume justifies it, allow choosing the number of items per page without altering the list structure.
8. Mobile: adapt pagination to the available width prioritizing Previous and Next; reduce the number of visible page numbers; keep the controls within the visible area at the end of the content; preserve the user's context when changing pages, avoiding unexpected scrolling or structure changes.

## Avoid

- Paginating small sets (1–24 items in bento grids) that work better with scroll.
- Forcing long scrolls beyond 3 viewport heights without pagination.
- Loading more than 50 records per page in tables.
- Placing the Paginator anywhere other than the bottom right of the container.
- Putting the primary action button in the center or colliding with the Paginator.
- Hiding Previous/Next instead of disabling them.
- Unexpected scroll jumps or layout changes when changing pages.

## Final checklist

Verify that:
- The scroll-versus-pagination decision follows the volume and height thresholds.
- Tables paginate from 15 records with at most 50 per page.
- The Paginator is at the bottom right and the primary action at the bottom left, with the center free.
- On smaller resolutions the footer becomes a vertical stack with 8px separation.
- Current page is highlighted and unavailable Previous/Next are disabled.
- Mobile shows fewer page numbers and keeps the user's context.

At the end of an implementation or review, briefly summarize the scroll or pagination decision and the footer layout used.
