---
name: applying-bamboo-cta-pattern
description: Applies the Bamboo buttons and CTAs pattern when designing, reviewing, or implementing conversion actions on landing pages. Use it when defining CTA variants, hierarchy, quantity, width, responsive layout, or button copy.
---

# Applying the Bamboo Buttons and CTAs Pattern

## Source of truth

Consult the official pattern before making decisions:
https://bamboo.tec.mx/latest/patterns/botones-y-ct-as/descripcion-general-uzGHYD3Z

If this skill and the official page differ, follow the official page.

## Scope

This pattern applies to action or conversion buttons on landing pages. It does not apply to structural navigation such as menus, breadcrumbs, or pagination.

## Procedure

1. Identify how many actions are in each section and which action has priority.
2. If the primary action is unclear, ask before assigning a hierarchy.
3. Apply these rules based on the number of options:
   - **1 CTA:** Use the Primary variant. On desktop, use content width; on mobile, it may fill 100% of the container.
   - **2 CTAs:** Use one Primary and one Secondary. Place the Primary first in the reading order, and make it at least as wide as the Secondary. They may stack vertically on mobile, with the Primary on top.
   - **3 CTAs:** Use one Primary and two Secondary buttons. The Primary should dominate; the Secondary buttons may share a smaller width.
   - **More than 3 CTAs:** Do not stack conventional buttons in a long series. Ask which action has priority and consider reducing the options, grouping secondary actions in a dropdown, reorganizing the landing page, or using CTA Cards.
4. Use CTA Cards when the options are equally important alternative paths or need additional context. Stacked cards share the same width; do not use them to conceal a hierarchy that should be expressed visually.
5. Choose the layout based on the device:
   - On desktop, side-by-side buttons should have the same height and at least 12–16 px of spacing.
   - By default, use content width. As a guideline, the pattern recommends a minimum of approximately 120 px and avoiding widths over 320–360 px on desktop.
   - Keep widths consistent within a vertical stack. On mobile, multiple CTAs may fill 100% of the container; if they have the same width, distinguish their hierarchy through variant and visual treatment.
6. Write button copy with an action verb and a clear outcome. Prefer 1–4 words, avoid repeating the same verb across actions, and state the consequence of destructive actions explicitly.

## Avoid

- Giving all buttons the same variant when their actions have different priorities.
- Making the Primary narrower than an adjacent Secondary.
- Stacking four or more conventional buttons with the same width and variant.
- Using ambiguous labels such as “Accept,” “Continue,” or “Delete” when they do not clearly describe the action.
- Treating structural navigation as a group of CTAs.

## Final checklist

Verify that:
- Each section has one clearly identifiable Primary action.
- Secondary actions have less visual weight where appropriate.
- Width and layout are consistent across desktop and mobile.
- The copy clearly distinguishes the outcome of each action.
- The structure was reconsidered before implementing more than three options.

At the end of an implementation or review, briefly summarize the number of CTAs, their hierarchy, and any exceptions applied.
